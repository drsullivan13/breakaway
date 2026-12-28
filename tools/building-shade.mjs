// Project the mapped building envelopes along the same sun vector used for trees.
// The two roof planes clip the ray interval left by the vertical walls.
export function shadeVillage({
  homes,
  at,
  direction,
  heights,
  cols,
  rows,
  span,
  sections,
  sunVector,
  bits,
  occlusion,
}) {
  const [sx, sy, sz] = sunVector;
  let shadeCount = 0;
  for (const [n, list] of Object.entries(homes)) {
    let seed = +n + 814;
    for (const [s, x, z, h, w, d, yaw, church] of list) {
      const a =
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const W = w / 2,
        D = d / 2,
        cs = Math.cos(yaw),
        sn = Math.sin(yaw);
      const pitch = church ? 0.86 : Math.min(0.53 + 0.34 * a, 5.5 / D);
      const floor = heights(x, z) ?? at(s);
      const top = floor - 0.14 + h + D * pitch;
      const du = sx * cs - sz * sn,
        dv = sx * sn + sz * cs;
      function hit(X, Y, Z) {
        const u = (X - x) * cs - (Z - z) * sn,
          v = (X - x) * sn + (Z - z) * cs;
        const p = (-W - u) / du,
          q = (W - u) / du,
          m = (-D - v) / dv,
          l = (D - v) / dv;
        let start = Math.max(0, Math.min(p, q), Math.min(m, l));
        let end = Math.min(Math.max(p, q), Math.max(m, l));
        if (start > end) return false;
        const r = (top - Y - pitch * v) / (sy + pitch * dv),
          t = (top - Y + pitch * v) / (sy - pitch * dv);
        if (sy + pitch * dv > 0) end = Math.min(end, r);
        else start = Math.max(start, r);
        if (sy - pitch * dv > 0) end = Math.min(end, t);
        else start = Math.max(start, t);
        return end >= start;
      }
      const radius = Math.ceil(Math.hypot(W, D) + (top - floor) * 1.7 + 6);
      for (let i = Math.floor((x - radius) / 4); i <= (x + radius) / 4; i++)
        for (let j = Math.floor((z - radius) / 4); j <= (z + radius) / 4; j++) {
          const X = i * 4,
            Z = j * 4;
          const u = Math.abs((X - x) * cs - (Z - z) * sn) - W,
            v = Math.abs((X - x) * sn + (Z - z) * cs) - D;
          const shade = hit(X, heights(X, Z) ?? floor, Z)
            ? 0.89
            : Math.max(0, 1 - Math.hypot(Math.max(0, u), Math.max(0, v)) / 5) *
              0.71;
          const key = i * 10000 + j;
          if (shade)
            occlusion.set(key, Math.max(shade, occlusion.get(key) || 0));
        }
      for (
        let row = Math.max(0, Math.floor(((s - radius * 1.6) * rows) / 160));
        row < Math.min(rows * sections, ((s + radius * 1.6) * rows) / 160);
        row++
      ) {
        const station = ((row + 0.5) * 160) / rows;
        const X = at(station, 0),
          Z = at(station, 1);
        if (Math.abs(X - x) > radius || Math.abs(Z - z) > radius) continue;
        const angle = direction(station),
          cx = Math.cos(angle),
          cz = -Math.sin(angle),
          Y = at(station);
        for (let col = 0; col < cols; col++) {
          const shift = ((col + 0.5) / cols - 0.5) * span;
          if (hit(X + cx * shift, Y, Z + cz * shift)) {
            const bit = row * cols + col;
            bits[bit >> 3] |= 1 << (bit & 7);
            shadeCount++;
          }
        }
      }
    }
  }
  console.log(shadeCount, "road samples in building shadows");
}
