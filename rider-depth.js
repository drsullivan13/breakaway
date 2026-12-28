import { BufferAttribute } from "three";

// Reuse the animated vertices. Only the index stream changes for the sun,
// so a bent knee and its shadow always follow the same pedal stroke.
function appendDepth(g, rows, sides, rings, step, seam) {
  const stride = sides + Number(seam);
  const copies = g.attributes.position.count / (rows * stride);
  const full = g.index.array;
  const perCopy = (rings.length - 1) * (sides / step) * 6;
  const indices = new full.constructor(full.length + copies * perCopy);
  indices.set(full);
  let k = full.length;
  for (let copy = 0; copy < copies; copy++) {
    for (let j = 1; j < rings.length; j++) {
      const a = (copy * rows + rings[j - 1]) * stride;
      const b = (copy * rows + rings[j]) * stride;
      for (let i = 0; i < sides; i += step) {
        const n = seam ? i + step : (i + step) % sides;
        // Cloth UVs have a split seam and the opposite winding to limbs.
        indices.set(
          seam
            ? [a + i, a + n, b + i, b + i, a + n, b + n]
            : [a + i, b + i, b + n, b + n, a + n, a + i],
          k,
        );
        k += 6;
      }
    }
  }
  g.setIndex(new BufferAttribute(indices, 1));
  g.setDrawRange(0, full.length);
  g.userData.shadowStart = full.length;
  g.userData.shadowIndices = perCopy;
}

export function kitDepth(geo) {
  appendDepth(
    geo.jersey,
    15,
    40,
    [0, 1, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14],
    2,
    true,
  );
  appendDepth(geo.bibPanel, 9, 28, [0, 1, 2, 4, 6, 7, 8], 2, true);
}

export function limbDepth(mesh, rows, sides, rings) {
  const g = mesh.geometry;
  appendDepth(g, rows, sides, rings, 2, false);
  const full = (rows - 1) * sides * 6;
  const { shadowStart, shadowIndices } = g.userData;
  let count;
  mesh.onBeforeShadow = () => {
    count = g.drawRange.count;
    g.setDrawRange(shadowStart, Math.round(count / full) * shadowIndices);
  };
  mesh.onAfterShadow = () => g.setDrawRange(0, count);
}
