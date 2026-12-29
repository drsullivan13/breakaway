import { uploadSpan } from "./instance-updates.js";
import * as T from "three";

// A depth pass only needs the leading instances which can reach the light.
// Restore both counts before Three renders the colour pass.
export function shadowRange(mesh) {
  let count, start, length;
  const indices = mesh.geometry.userData.shadowIndices;
  mesh.sunCount = 0;
  mesh.onBeforeShadow = () => {
    count = mesh.count;
    mesh.count = mesh.sunCount;
    if (indices) {
      start = mesh.geometry.drawRange.start;
      length = mesh.geometry.drawRange.count;
      mesh.geometry.setDrawRange(
        mesh.geometry.userData.shadowStart ?? 0,
        indices,
      );
    }
  };
  mesh.onAfterShadow = () => {
    mesh.count = count;
    if (indices) mesh.geometry.setDrawRange(start, length);
  };
}

// Keep a stable nearest-first list as riders pass the frustum test. An
// exchange helper already holds slot zero. The player always gets a slot.
// Once full, ties at the far end lose before sampling the road pose.
export const riderLimit = 64;
export function riderInRange(list, q, player, sense) {
  return (
    list.length < riderLimit ||
    q === player ||
    sense * (q.s - player.s) < sense * (list[riderLimit - 1].s - player.s)
  );
}

export function insertRider(list, q, player, sense, helper) {
  const first = helper ? 1 : 0;
  const distance = q === player ? -Infinity : sense * (q.s - player.s);
  let j = list.length;
  while (
    j > first &&
    list[j - 1] !== player &&
    sense * (list[j - 1].s - player.s) > distance
  ) {
    if (j < riderLimit) list[j] = list[j - 1];
    j--;
  }
  if (j < riderLimit) list[j] = q;
}

// Roadside scans are static and their instance transforms are already in
// world space. Keep the original data so looking back can restore any subset.
export function rockSource(mesh) {
  const n = mesh.count,
    transforms = mesh.instanceMatrix.array,
    tints = mesh.instanceColor.array,
    original = transforms.slice(0, n * 16),
    colours = tints.slice(0, n * 3);
  const geometry = mesh.geometry;
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  const matrix = new T.Matrix4();
  return Array.from({ length: n }, (_, index) => ({
    sphere: geometry.boundingSphere
      .clone()
      .applyMatrix4(matrix.fromArray(original, index * 16)),
    original,
    colours,
    index,
  }));
}

// Share one draw across the active sections. Keep only references to the
// prepared rocks here. Only visible instances reach the output buffers.
export function screeLayer(geometry, material, capacity) {
  const mesh = new T.InstancedMesh(geometry, material, capacity);
  mesh.instanceColor = new T.InstancedBufferAttribute(
    new Float32Array(capacity * 3), 3,
  );
  mesh.receiveShadow = true;
  mesh.frustumCulled = false; // selection tests each individual sphere
  const rocks = [];
  mesh.selectRocks = rockSelection(mesh, rocks);
  mesh.setSections = (sections) => {
    rocks.length = 0;
    for (const { scree } of sections) if (scree) rocks.push(...scree);
    mesh.visible = rocks.length > 0;
    if (!mesh.visible) mesh.selectRocks(null, null);
  };
  return mesh;
}

export function rockSelection(mesh, source) {
  const rocks = source ?? rockSource(mesh);
  const transforms = mesh.instanceMatrix.array,
    tints = mesh.instanceColor.array;
  // Identify slots by rock, since a section change can replace index zero
  // without changing the number or order of the visible instances.
  const order = source ? new Array(mesh.instanceMatrix.count) : rocks.slice();
  const selected = new Int16Array(mesh.instanceMatrix.count);
  shadowRange(mesh);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  return (camera, light) => {
    const n = rocks.length;
    let count = 0,
      end = n;
    for (let i = 0; i < n; i++) {
      if (light && light.intersectsSphere(rocks[i].sphere)) selected[count++] = i;
      else if (camera.intersectsSphere(rocks[i].sphere)) selected[--end] = i;
    }
    mesh.sunCount = count;
    mesh.castShadow = count > 0;
    const visible = count + n - end;
    let first = visible,
      last = -1;
    for (let j = 0; j < visible; j++) {
      const i = j < count ? selected[j] : selected[n - 1 - (j - count)];
      const rock = rocks[i];
      if (order[j] === rock) continue;
      order[j] = rock;
      const { original, colours, index } = rock;
      if (j < first) first = j;
      last = j;
      // Fixed-size copies avoid allocating typed-array views per instance.
      for (let k = 0; k < 16; k++)
        transforms[j * 16 + k] = original[index * 16 + k];
      for (let k = 0; k < 3; k++) tints[j * 3 + k] = colours[index * 3 + k];
    }
    // Release references to sections that have left the road window.
    if (source && visible < mesh.count) order.fill(null, visible, mesh.count);
    mesh.count = visible;
    if (last >= first) {
      uploadSpan(mesh.instanceMatrix, first, last + 1);
      uploadSpan(mesh.instanceColor, first, last + 1);
    }
  };
}
