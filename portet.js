// IGN BD TOPO batiment.18649229 in the local frame of the last
// mapped building. Keep its irregular footprint and surveyed roof level.
// The walls, glazing, roof panels and colours are interpretations.
const outline = [
  [-14.9, 9.2],
  [-14.9, -9.2],
  [-6.9, -8.9],
  [-1.4, -9],
  [-1.3, -4.8],
  [13.9, -5.6],
  [14.9, 4.3],
  [-6.2, 6.1],
  [-6.3, 9.1],
];
const roofLine = 2226.6;
export function portetHall(panel, roof, foundation, soft) {
  const stone = [3, 0.012, 0.03, 0.165, 0.94],
    plain = [3, 0.012, 0.21, 0.158, 0.42];
  const sill = roofLine - 6.3;
  const floor = roofLine - 13.7;
  for (let j = 0; j < outline.length; j++) {
    const [x, z] = outline[j],
      [X, Z] = outline[(j + 1) % outline.length];
    const width = Math.hypot(X - x, Z - z);
    const count = Math.ceil(width / 2.5);
    const point = (u, y, off) => [
      x + (X - x) * u + ((Z - z) * off) / width,
      y,
      z + (Z - z) * u - ((X - x) * off) / width,
    ];
    // Counterclockwise in the plan, with outward normals in Three.js.
    function strip(
      a,
      b,
      lo,
      hi,
      tint,
      off = 0,
      material = plain,
      shade = null,
    ) {
      panel(
        [
          point(b, lo, off),
          point(a, lo, off),
          point(a, hi, off),
          point(b, hi, off),
        ],
        material,
        shade,
        tint,
      );
    }
    for (let k = 0; k < count; k++) {
      const a = k / count,
        b = (k + 1) / count;
      strip(
        a,
        b,
        foundation,
        sill,
        0xb0a79a,
        0,
        stone,
        [0.29, 0.29, 0.75, 0.75],
      );
      strip(a, b, sill, roofLine, 0x777d81, 0, plain, [0.82, 0.82, 0.55, 0.55]);
      strip(
        a,
        b,
        sill + 1.4,
        sill + 4.2,
        0x385368,
        0.075,
        plain,
        [0.36, 0.36, 1.6, 1.6],
      );
      strip(a, a + 0.135 / width, sill, roofLine, 0x363943, 0.12);
      if (!soft) {
        strip(a, b, sill + 2.8, sill + 2.92, 0x252d39, 0.1);
        strip(a, b, sill + 4.16, sill + 4.34, 0x292e36, 0.1);
        strip(a, b, sill + 0.2, sill + 0.48, 0x9e3231, 0.1);
      }
    }
    strip(0, 1, roofLine - 0.42, roofLine, 0x242635, 0.19);
    // Recessed loading entrances on the broad end of the building.
    if (j === 0 || j === 6) {
      for (const a of [0.12, 0.57]) {
        strip(a, a + 0.28, floor - 0.8, sill - 0.46, 0x353633, 0.08);
        strip(
          a + 0.015,
          a + 0.265,
          floor - 0.8,
          sill - 0.78,
          0x5b5147,
          0.12,
          [3, 0.29, 0.08, 0.72, 0.48],
        );
      }
    }
  }
  // Triangulate the concave outline in three non-overlapping sections.
  for (const [a, b, c, tint] of [
    [0, 8, 1, 0x66717c],
    [1, 8, 2, 0x66717c],
    [2, 8, 7, 0x66717c],
    [2, 7, 4, 0x899397],
    [2, 4, 3, 0x899397],
    [4, 7, 6, 0xa6adb0],
    [4, 6, 5, 0xa6adb0],
  ]) {
    roof.face(
      [a, b, c].map((i) => [outline[i][0], roofLine, outline[i][1]]),
      tint,
      [0, 0, 4, 3],
    );
  }
}
