// Openings measured on the 418 px panels of hamlet.png. Each row gives
// top and bottom from the image top, then pairs of horizontal bounds.
// A negative left edge marks a projecting shutter. Keep balcony rails,
// flowers and the shop canopy on the original face.
const rows = [
  [
    [238, 334, 188, 249, 332, 372],
    [40, 148, 58, 104, 192, 250, 332, 371],
  ],
  [
    [249, 331, 323, 374],
    [42, 139, 54, 106, -217, 279, 324, 373],
  ],
  [
    [247, 345, 182, 233, 331, 378],
    [36, 140, 49, 98, 332, 379],
  ],
  [
    [193, 406, 109, 326],
    [37, 97, 58, 104, -181, 264, 339, 377],
  ],
  [
    [231, 319, 183, 244, 326, 359],
    [37, 112, 51, 101, 208, 265, 344, 375],
  ],
  [[237, 319, 198, 254, 330, 377]],
  [
    [236, 341, 200, 253, 331, 368],
    [34, 150, 57, 111, -187, 261, 330, 371],
  ],
  [
    [227, 341, -311, 373],
    [36, 153, -48, 108, -183, 249, -328, 380],
  ],
  [
    [
      41, 138, -19, 51, 59, 109, -117, 148, 199, 248, -292, 321, 329, 373, -380,
      410,
    ],
  ],
];

// Cut the original wall into non-overlapping strips. Each jamb samples
// its own edge texels so a mirrored façade keeps the same stonework.
export function facade(panel, point, l, r, y, Y, texture, shade) {
  const [id, u, v, U, V] = texture;
  const flip = u > U;
  const x = (px) => l + (r - l) * ((px / 418 - u) / (U - u));
  const h = (t) => y + (Y - y) * ((t - v) / (V - v));
  const light = (t) => shade[0] + (shade[2] - shade[0]) * ((t - v) / (V - v));
  function flat(a, b, low, high, depth = 0) {
    const A = x(a),
      B = x(b),
      bottom = h(low),
      top = h(high);
    const lo = light(low),
      hi = light(high);
    const p = point(A, bottom, depth),
      q = point(B, bottom, depth);
    const s = point(B, top, depth),
      t = point(A, top, depth);
    const left = a / 418,
      right = b / 418;
    panel(
      [p, q, s, t],
      [id, left, low, right, high],
      depth < 0
        ? [lo * 0.87, lo * 0.87, hi * 0.61, hi * 0.61]
        : [lo, lo, hi, hi],
    );
    if (!depth) return;
    const P = point(A, bottom),
      Q = point(B, bottom);
    const S = point(B, top),
      T = point(A, top);
    const edge = [0.68, 0.68, 0.48, 0.48];
    panel([P, p, t, T], [id, left, low, left, high], edge);
    panel([q, Q, S, s], [id, right, low, right, high], edge);
    panel([P, Q, q, p], [id, left, low, right, low], depth < 0 ? null : edge);
    panel([t, s, S, T], [id, left, high, right, high], depth < 0 ? edge : null);
  }
  let start = v;
  for (const row of rows[id]) {
    const low = 1 - row[1] / 418,
      high = 1 - row[0] / 418;
    if (low < v || high > V) continue;
    flat(u * 418, U * 418, start, low);
    let cursor = u * 418;
    for (let i = 2; i < row.length; i += 2) {
      const j = flip ? row.length - i : i;
      const left = Math.abs(row[j]),
        right = row[j + 1];
      const a = flip ? right : left,
        b = flip ? left : right;
      flat(cursor, a, low, high);
      flat(a, b, low, high, row[j] < 0 ? 0.085 : -0.18);
      cursor = b;
    }
    flat(cursor, U * 418, low, high);
    start = high;
  }
  flat(u * 418, U * 418, start, V);
}

// Rasterise only the measured glass openings. Keep shutters, shop
// awnings and exterior doors matte. Atlas coordinates increase upwards.
export function paneMask(size) {
  const width = 3 * size;
  const pixels = new Uint8Array(width * width);
  for (const [id, openings] of rows.entries()) {
    const x = (id % 3) * size;
    const y = (3 - Math.floor(id / 3)) * size;
    const scale = size / 418;
    for (const row of openings) {
      if (row[1] - row[0] > 160) continue;
      const top = y - Math.round((row[0] + 6) * scale);
      const bottom = y - Math.round((row[1] - 6) * scale);
      for (let j = 2; j < row.length; j += 2) {
        if (row[j] < 0) continue;
        const left = x + Math.round((row[j] + 4) * scale);
        const right = x + Math.round((row[j + 1] - 4) * scale);
        const mullion = (left + right) >> 1;
        for (let v = bottom; v < top; v++) {
          const offset = v * width;
          pixels.fill(255, offset + left, offset + right);
          pixels[offset + mullion] = 0;
        }
      }
    }
  }
  return pixels;
}
