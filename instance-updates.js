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
