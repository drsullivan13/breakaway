// A culled mesh can go several frames without Three consuming its updates.
// Extend its pending span so earlier changes still reach the GPU.
export function uploadSpan(attribute, first, end) {
  const start = first * attribute.itemSize;
  const stop = end * attribute.itemSize;
  const pending = attribute.updateRanges[0];
  if (pending) {
    const last = Math.max(stop, pending.start + pending.count);
    pending.start = Math.min(start, pending.start);
    pending.count = last - pending.start;
  } else {
    // Three empties updateRanges after a transfer. Keep one range per
    // buffer so even continuously moving bikes create no frame garbage.
    const span = (attribute.instanceSpan ??= { start: 0, count: 0 });
    span.start = start;
    span.count = stop - start;
    attribute.updateRanges.push(span);
  }
  attribute.needsUpdate = true;
}

// Only for road sections under construction. Three allocates the whole
// attribute on first draw and requires its byte length to stay fixed after.
export function resizeSectionInstances(mesh, capacity) {
  if (mesh.instanceMatrix.count === capacity) return;
  resize(mesh.instanceMatrix, capacity);
  resize(mesh.instanceColor, capacity);
}

function resize(attribute, capacity) {
  const length = capacity * attribute.itemSize;
  const data = new Float32Array(length);
  data.set(attribute.array.subarray(0, length));
  attribute.array = data;
  attribute.count = capacity;
}
