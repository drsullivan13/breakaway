// The awning starts above the shop's painted cornice. Keep it within
// the exposed façade and check both ends against the sloping pavement.
export const canvasPatch = [2, 0.024, 0.512, 0.091, 0.571];
export function shopfront(
  panel,
  point,
  l,
  r,
  sill,
  height,
  soft,
  style,
  check,
) {
  const width = (r - l) * 0.864;
  if (width < 3 || height < 2.75 || height > 4.5) return false;
  const centre = (l + r) / 2;
  const depth = Math.min(1.45, width * 0.22);
  const top = sill + height * 1.075;
  const rim = top - depth * 0.31;
  const bottom = rim - 0.17;
  for (const t of [-0.5, 0, 0.5]) {
    const u = centre + t * width;
    if (!check(point(u, bottom), point(u, bottom, depth))) return false;
  }
  const bands = 2 * Math.round(width / 0.88) + 1;
  const ink = [0x234f4b, 0x8e302b, 0x314e70][style];
  const cream = 0xfff8de;
  for (let i = 0; i < bands; i++) {
    const a = centre + width * (i / bands - 0.5),
      b = centre + width * ((i + 1) / bands - 0.5);
    const tint = i % 2 ? cream : ink;
    const left = point(a, rim, depth),
      right = point(b, rim, depth);
    panel(
      [left, right, point(b, top, 0.025), point(a, top, 0.025)],
      canvasPatch,
      [0.92, 1, 0.67, 0.61],
      tint,
    );
    const dropL = point(a, bottom + 0.032, depth),
      dropR = point(b, bottom + 0.032, depth);
    panel(
      [dropL, dropR, right, left],
      canvasPatch,
      [0.77, 0.74, 0.62, 0.64],
      tint,
    );
    if (!soft)
      panel(
        [dropR, dropL, point((a + b) / 2, bottom, depth)],
        canvasPatch,
        [0.74, 0.77, 0.82],
        tint,
      );
  }
  for (const u of [centre - width / 2, centre + width / 2]) {
    panel(
      [point(u, rim, 0.02), point(u, rim, depth), point(u, top, 0.02)],
      canvasPatch,
      [0.34, 0.58, 0.68],
      ink,
    );
  }
  return true;
}
