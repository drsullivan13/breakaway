// Split the asphalt at the paint centre. A single diagonal across both
// lanes pulls the midpoint off the surveyed line on tight bends.
export const roadStrip = [-3.7, 0, 3.7];
const nearRows = [0, -1, 1, -2];
const vergeRows = [-2, -1, 0, 1];

// Find the rendered verge directly below a plant. Each strip row spans
// two metres along the course. Search adjacent rows on sharp bends too.
export function vergeHeight(pos, columns, begin, uv) {
  const rowStep = columns * 3;
  function triangle(a, b, c, x, z, contact, row) {
    const dx = x - pos[a],
      dz = z - pos[a + 2],
      u = pos[b] - pos[a],
      v = pos[b + 2] - pos[a + 2],
      p = pos[c] - pos[a],
      q = pos[c + 2] - pos[a + 2],
      det = u * q - v * p;
    if (Math.abs(det) < 1e-8) return;
    const r = (dx * q - dz * p) / det,
      t = (u * dz - v * dx) / det;
    if (r >= -1e-6 && t >= -1e-6 && r + t <= 1.000001) {
      if (contact && uv) {
        // Reuse the tyre hit for the contact shadow's tangent plane.
        const dh = pos[b + 1] - pos[a + 1], dv = pos[c + 1] - pos[a + 1];
        contact.slopeX = (dh * q - dv * v) / det;
        contact.slopeZ = (dv * u - dh * p) / det;
        const i = a / 3 * 2, j = b / 3 * 2, k = c / 3 * 2;
        // The second vertex is on the next survey row. The third
        // joins it only on the first triangle of the quad.
        contact.station = begin + 2 * (row + r + (c > b ? t : 0));
        contact.x = 5 * ((1 - r - t) * uv[i] + r * uv[j] + t * uv[k]);
        contact.metres = 5 * ((1 - r - t) * uv[i + 1] + r * uv[j + 1] + t * uv[k + 1]);
      }
      return (
        pos[a + 1] +
        r * (pos[b + 1] - pos[a + 1]) +
        t * (pos[c + 1] - pos[a + 1])
      );
    }
  }
  // Most tyres are on the current row. Check it before neighbouring
  // segments, preserving the verge search order for overlapping banks.
  const rows = columns === roadStrip.length ? nearRows : vergeRows;
  return (s, x, z, contact) => {
    const row = (s - begin) / 2;
    for (let i = 0; i < rows.length; i++) {
      const k = row + rows[i];
      if (k < 0 || (k + 1) * rowStep >= pos.length) continue;
      for (let j = 0; j < columns - 1; j++) {
        const a = k * rowStep + 3 * j,
          b = a + rowStep;
        const y =
          triangle(a, b, b + 3, x, z, contact, k) ?? triangle(a, b + 3, a + 3, x, z, contact, k);
        if (y !== undefined) return y;
      }
    }
  };
}
