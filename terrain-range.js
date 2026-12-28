// Terrain tiles share world coordinates with the camera frustum. Keep the
// existing index order and one draw call. Only trim consecutive blocks at
// the ends, so an invisible gap never discards a visible mountain behind it.
export function terrainRange(geometry, index, start = 0, count = index.count) {
  const positions = geometry.attributes.position.array;
  const delta = geometry.attributes.ridgeDelta?.array;
  const indices = index.array;
  const stride = 3 * (count > 3000 ? 128 : 48);
  const bounds = new Float32Array(6 * Math.ceil(count / stride));
  const end = start + count;
  for (let offset = start, i = 0; offset < end; offset += stride, i += 6) {
    let x0 = Infinity,
      y0 = Infinity,
      z0 = Infinity;
    let x1 = -Infinity,
      y1 = -Infinity,
      z1 = -Infinity;
    const stop = Math.min(end, offset + stride);
    for (let j = offset; j < stop; j++) {
      const k = indices[j],
        p = k * 3;
      const x = positions[p],
        y = positions[p + 1],
        z = positions[p + 2];
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
      // The ridge shader blends between three heights. Include all of them.
      const a = delta ? delta[k * 2] / 16 : 0;
      const b = delta ? delta[k * 2 + 1] / 16 : 0;
      y0 = Math.min(y0, y + Math.min(0, a, b));
      y1 = Math.max(y1, y + Math.max(0, a, b));
    }
    bounds[i] = x0;
    bounds[i + 1] = y0;
    bounds[i + 2] = z0;
    bounds[i + 3] = x1;
    bounds[i + 4] = y1;
    bounds[i + 5] = z1;
  }
  function outside(i, planes) {
    for (let j = 0; j < planes.length; j++) {
      const { normal: n, constant } = planes[j];
      // Furthest corner along the plane normal, plus 25 cm for float error.
      if (
        n.x * bounds[n.x < 0 ? i : i + 3] +
          n.y * bounds[n.y < 0 ? i + 1 : i + 4] +
          n.z * bounds[n.z < 0 ? i + 2 : i + 5] +
          constant <
        -0.25
      )
        return true;
    }
    return false;
  }
  return function select({ planes }) {
    let lo = 0,
      hi = bounds.length;
    while (lo < hi && outside(lo, planes)) lo += 6;
    while (hi > lo + 6 && outside(hi - 6, planes)) hi -= 6;
    const first = Math.min(count, (lo / 6) * stride);
    geometry.setIndex(index);
    geometry.setDrawRange(
      start + first,
      Math.min(count, (hi / 6) * stride) - first,
    );
  };
}
