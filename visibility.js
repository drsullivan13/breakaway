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

// Straight sections normally arrive in camera order. Restore that order
// after loading a checkpoint in bib order without sorting the simulation.
export function nearest(list, player, sense, helper) {
  const first = helper ? 1 : 0;
  for (let i = first + 1; i < list.length; i++) {
    const q = list[i];
    const distance = q === player ? -Infinity : sense * (q.s - player.s);
    let j = i;
    while (
      j > first &&
      list[j - 1] !== player &&
      sense * (list[j - 1].s - player.s) > distance
    ) {
      list[j] = list[j - 1];
      j--;
    }
    list[j] = q;
  }
  if (list.length > 64) list.length = 64;
}

// Roadside scans are static and their instance transforms are already in
// world space. Keep the original data so looking back can restore any subset.
export function rockSelection(mesh) {
  const n = mesh.count,
    original = mesh.instanceMatrix.array.slice(0, n * 16),
    colours = mesh.instanceColor.array.slice(0, n * 3);
  const geometry = mesh.geometry;
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  const matrix = new T.Matrix4();
  const bounds = Array.from({ length: n }, (_, i) =>
    geometry.boundingSphere
      .clone()
      .applyMatrix4(matrix.fromArray(original, i * 16)),
  );
  const order = Int16Array.from({ length: n }, (_, i) => i);
  const selected = new Int16Array(n);
  shadowRange(mesh);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  return (camera, light) => {
    let count = 0,
      end = n;
    for (let i = 0; i < n; i++) {
      if (light && light.intersectsSphere(bounds[i])) selected[count++] = i;
      else if (camera.intersectsSphere(bounds[i])) selected[--end] = i;
    }
    mesh.sunCount = count;
    mesh.castShadow = count > 0;
    let dirty = false;
    for (let j = 0; j < count + n - end; j++) {
      const i = j < count ? selected[j] : selected[n - 1 - (j - count)];
      if (order[j] === i) continue;
      order[j] = i;
      dirty = true;
      mesh.instanceMatrix.array.set(
        original.subarray(i * 16, i * 16 + 16),
        j * 16,
      );
      mesh.instanceColor.array.set(colours.subarray(i * 3, i * 3 + 3), j * 3);
    }
    mesh.count = count + n - end;
    if (dirty)
      for (const attr of [mesh.instanceMatrix, mesh.instanceColor]) {
        attr.clearUpdateRanges();
        attr.addUpdateRange(0, mesh.count * attr.itemSize);
        attr.needsUpdate = true;
      }
  };
}
