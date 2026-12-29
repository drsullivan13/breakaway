// Periodic maintenance and drainage fields at 32 samples per metre.
import { gzipSync } from "node:zlib";
import { writeFileSync } from "node:fs";
const w = 256,
  h = 2048;
const data = new Uint8Array(w * h * 2);
let seed = 1729;
const rand = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
function noise(step) {
  const n = w / step,
    m = h / step;
  const grid = Float32Array.from({ length: n * m }, () => 2 * rand() - 1);
  function at(x, y) {
    return grid[(y % m) * n + (x % n)];
  }
  const smooth = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const i = Math.floor(x / step),
      j = Math.floor(y / step),
      a = smooth(x / step - i),
      b = smooth(y / step - j);
    return (
      (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) +
      (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
    );
  };
}
const basin = noise(32),
  grit = noise(4),
  cracks = noise(16),
  chips = noise(2);
const repairs = [];
for (let i = 0; i < 15; i++) {
  const cx = (i % 2 ? 1 : -1) * (0.55 + rand() * 2.32);
  const cy = 2 + i * 4.2 + rand() * 0.8;
  const dx = 0.23 + 0.58 * rand(),
    dy = 0.36 + 1.5 * rand();
  repairs.push({
    cx,
    cy,
    dx,
    dy,
    skew: (rand() - 0.5) * 0.22,
    age: 0.35 + rand() * 0.45,
  });
}
for (let j = 0; j < h; j++)
  for (let i = 0; i < w; i++) {
    const x = (i - 128) / 32,
      y = j / 32,
      k = 2 * (j * w + i);
    const c = cracks(i, j),
      g = grit(i, j),
      f = chips(i, j);
    let patch = 0;
    for (const p of repairs) {
      const d = y - p.cy;
      if (Math.abs(d) > p.dy + 0.2) continue;
      const edge =
        Math.max(Math.abs(x - p.cx + d * p.skew) - p.dx, Math.abs(d) - p.dy) +
        0.045 * c +
        0.026 * g +
        0.012 * f;
      if (edge < 0.018)
        patch = Math.max(patch, edge > -0.038 ? 0.96 : p.age + 0.035 * g);
    }
    const seam = Math.abs(
      x - 0.14 - 0.21 * Math.sin(y * 0.55) - 0.12 * c - 0.036 * g,
    );
    if (seam < 0.036 && Math.cos(y * 0.63) + c > 0.24 && y > 1 && y < 63)
      patch = 0.9;
    data[k] = Math.round(15 * patch) * 17;
    const low = 0.5 + 0.27 * basin(i, j) + 0.14 * c + 0.058 * g + 0.029 * f;
    data[k + 1] = Math.max(0, Math.min(15, Math.round(15 * low))) * 17;
  }
const bytes = gzipSync(data, { level: 9 });
writeFileSync("dist/pavement.pack", bytes);
console.log(bytes.length);
