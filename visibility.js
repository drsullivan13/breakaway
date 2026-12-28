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

// Most frames arrive in camera order. Maintain only the drawable prefix
// on overtakes and on the first frame of a checkpoint in bib order.
const riderLimit = 64;
export function nearest(list, player, sense, helper) {
  const first = helper ? 1 : 0;
  for (let i = first + 1; i < list.length; i++) {
    const q = list[i];
    const distance = q === player ? -Infinity : sense * (q.s - player.s);
    let j = Math.min(i, riderLimit);
    while (
      j > first &&
      list[j - 1] !== player &&
      sense * (list[j - 1].s - player.s) > distance
    ) {
      if (j < riderLimit) list[j] = list[j - 1];
      j--;
    }
    if (j < riderLimit && j !== i) list[j] = q;
  }
  if (list.length > riderLimit) list.length = riderLimit;
}

// A culled mesh can go several frames without Three consuming its updates.
// Extend its pending span so earlier changes still reach the GPU.
function uploadSpan(attribute, first, end) {
  const start = first * attribute.itemSize;
  const stop = end * attribute.itemSize;
  const pending = attribute.updateRanges[0];
  if (pending) {
    const last = Math.max(stop, pending.start + pending.count);
    pending.start = Math.min(start, pending.start);
    pending.count = last - pending.start;
  } else attribute.addUpdateRange(start, stop - start);
  attribute.needsUpdate = true;
}

// Roadside scans are static and their instance transforms are already in
// world space. Keep the original data so looking back can restore any subset.
export function rockSelection(mesh) {
  const n = mesh.count,
    transforms = mesh.instanceMatrix.array,
    tints = mesh.instanceColor.array,
    original = transforms.slice(0, n * 16),
    colours = tints.slice(0, n * 3);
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
    const visible = count + n - end;
    let first = visible,
      last = -1;
    for (let j = 0; j < visible; j++) {
      const i = j < count ? selected[j] : selected[n - 1 - (j - count)];
      if (order[j] === i) continue;
      order[j] = i;
      if (j < first) first = j;
      last = j;
      // Fixed-size copies avoid allocating typed-array views per instance.
      for (let k = 0; k < 16; k++)
        transforms[j * 16 + k] = original[i * 16 + k];
      for (let k = 0; k < 3; k++) tints[j * 3 + k] = colours[i * 3 + k];
    }
    mesh.count = visible;
    if (last >= first) {
      uploadSpan(mesh.instanceMatrix, first, last + 1);
      uploadSpan(mesh.instanceColor, first, last + 1);
    }
  };
}
