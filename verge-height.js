// Find the rendered verge directly below a plant. Each strip row spans
// two metres along the course. Search adjacent rows on sharp bends too.
export function vergeHeight(pos, columns, begin) {
  const rowStep = columns * 3;
  function triangle(a, b, c, x, z) {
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
    if (r >= -1e-6 && t >= -1e-6 && r + t <= 1.000001)
      return (
        pos[a + 1] +
        r * (pos[b + 1] - pos[a + 1]) +
        t * (pos[c + 1] - pos[a + 1])
      );
  }
  return (s, x, z) => {
    const row = (s - begin) / 2;
    for (
      let k = Math.max(0, row - 2);
      k <= row + 1 && (k + 1) * rowStep < pos.length;
      k++
    ) {
      for (let j = 0; j < columns - 1; j++) {
        const a = k * rowStep + 3 * j,
          b = a + rowStep;
        const y =
          triangle(a, b, b + 3, x, z) ?? triangle(a, b + 3, a + 3, x, z);
        if (y !== undefined) return y;
      }
    }
  };
}
