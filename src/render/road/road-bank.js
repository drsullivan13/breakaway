import * as T from "three";
// The underside of a higher switchback can be visible from the lower lane.
// Terminate the shoulder on the actual triangle used by each quality level.
export function bankGround(data, indices, low) {
  const step = low ? 2 : 1;
  return (x, z) => {
    const a = Math.floor(x / 192),
      b = Math.floor(z / 192);
    const base = indices.get(a * 1000 + b);
    if (base === undefined) return null;
    const col = (x - 192 * a) / (4 * step),
      row = (z - 192 * b) / (4 * step);
    const k = base + step * (Math.floor(col) + 49 * Math.floor(row));
    const u = col % 1,
      v = row % 1;
    return (
      ((1 - Math.max(u, v)) * data[k] +
        Math.min(u, v) * data[k + 50 * step] +
        Math.max(0, u - v) * data[k + step] +
        Math.max(0, v - u) * data[k + 49 * step]) /
      20
    );
  };
}
export function bankGeometry() {
  const pos = [],
    uv = [],
    normals = [],
    idx = [],
    colors = [];
  let extent = 0;
  function add(point, first, ground, lateral) {
    const k = pos.length / 3;
    const bottom = Math.min(point.y - 0.18, ground - 1.5);
    extent = Math.max(extent, point.y - ground);
    pos.push(point.x, point.y, point.z, point.x, bottom, point.z);
    // Match the ground grid. The vertical projection uses position.y.
    const u = point.x / 9,
      v = point.z / 9;
    uv.push(u, v, u, v);
    // Use the same cross-road axis at both ends of adjoining sections.
    // Triangle normals depend on which half of the bend a section owns.
    normals.push(lateral[0], 0, lateral[2], lateral[0], 0, lateral[2]);
    colors.push(1, 1, 1, 0.57, 0.57, 0.57);
    if (!first) idx.push(k - 2, k - 1, k, k, k - 1, k + 1);
  }
  function finish(batch, material) {
    if (extent < 0.03) return;
    const g = new T.BufferGeometry();
    for (const [key, values, n] of [
      ["position", pos, 3],
      ["normal", normals, 3],
      ["uv", uv, 2],
      ["color", colors, 3],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(values, n));
    g.setIndex(idx);
    const wall = new T.Mesh(g, material);
    wall.receiveShadow = true;
    batch.add(wall);
  }
  return { add, finish };
}

// A raised shoulder can hide the hillside, or a cut can expose it above
// the shoulder. Embed the scan in whichever surface is visible at its centre.
export function rockHeight(s, x, z, height, shoulder, ground) {
  const verge = shoulder(s, x, z);
  const slope = ground(x, z);
  const top = verge == null ? slope : slope == null ? verge : Math.max(verge, slope);
  return top == null ? null : top - height * 0.24;
}
