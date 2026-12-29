// A plant card is a parallelogram, including when its roots follow a
// sloping bank. Project its centre and half-edges onto the rock's axes.
// The scan fits in [-1,1] on each axis. Include blade movement in world X.
function overlaps(m, p, i, gust) {
  for (let j = 0; j < 3; j++) {
    const a = m[j], b = m[j + 4], c = m[j + 8];
    const centre = a * (p[i] + p[i + 9]) +
      b * (p[i + 1] + p[i + 10]) + c * (p[i + 2] + p[i + 11]) + 2 * m[j + 12];
    const width = a * (p[i + 3] - p[i]) +
      b * (p[i + 4] - p[i + 1]) + c * (p[i + 5] - p[i + 2]);
    const height = a * (p[i + 6] - p[i]) +
      b * (p[i + 7] - p[i + 1]) + c * (p[i + 8] - p[i + 2]);
    if (Math.abs(centre) > 2 + Math.abs(width) + Math.abs(height) + 2 * gust * Math.abs(a))
      return false;
  }
  return true;
}

// Four-metre cells, keyed in stage coordinates. Expand each rock by
// the largest card half-width so a single lookup at the root suffices.
export function plantRocks(halfWidth, gust) {
  const cells = new Map();
  function add(world) {
    const m = world.elements;
    const rx = Math.abs(m[0]) + Math.abs(m[4]) + Math.abs(m[8]) + halfWidth + gust;
    const rz = Math.abs(m[2]) + Math.abs(m[6]) + Math.abs(m[10]) + halfWidth;
    const inverse = world.clone().invert().elements;
    const right = Math.floor((m[12] + rx) / 4);
    const end = Math.floor((m[14] + rz) / 4);
    for (let x = Math.floor((m[12] - rx) / 4); x <= right; x++)
      for (let z = Math.floor((m[14] - rz) / 4); z <= end; z++) {
        const key = x * 65536 + z;
        const bin = cells.get(key);
        if (bin) bin.push(inverse);
        else cells.set(key, [inverse]);
      }
  }
  function blocked(p, i) {
    const x = Math.floor((p[i] + p[i + 3]) / 8);
    const z = Math.floor((p[i + 2] + p[i + 5]) / 8);
    const bin = cells.get(x * 65536 + z);
    if (bin)
      for (const inverse of bin)
        if (overlaps(inverse, p, i, gust)) return true;
    return false;
  }
  return { add, blocked };
}
