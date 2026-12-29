import { skyline } from "../../src/render/terrain/skyline.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { coarse, contour } from "../../src/render/terrain/alpine.js";
const terrain = new Int16Array(readFileSync("dist/terrain.bin").buffer);
const light = readFileSync("dist/relief.bin");
assert.equal(light.length, 2048 * 1024);
assert(new Set(light).size > 140);
// Sample the simplified surface back onto the original survey grid.
function measure(index, dem, n) {
  const out = new Float32Array(n * n).fill(NaN),
    edges = new Set();
  let area = 0;
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i],
      b = index[i + 1],
      c = index[i + 2];
    const ax = a % n,
      ay = Math.floor(a / n),
      bx = b % n,
      by = Math.floor(b / n),
      cx = c % n,
      cy = Math.floor(c / n);
    const twice = (by - ay) * (cx - ax) - (bx - ax) * (cy - ay);
    assert(twice > 0);
    area += twice;
    for (const v of [a, b, c])
      if (v % n === 0 || v % n === n - 1 || v < n || v >= n * (n - 1))
        edges.add(v);
    for (let y = Math.min(ay, by, cy); y <= Math.max(ay, by, cy); y++)
      for (let x = Math.min(ax, bx, cx); x <= Math.max(ax, bx, cx); x++) {
        const u = (y - ay) * (cx - ax) - (x - ax) * (cy - ay);
        const v = (by - ay) * (x - ax) - (bx - ax) * (y - ay);
        if (u >= 0 && v >= 0 && u + v <= twice)
          out[y * n + x] =
            dem[a] + (u * (dem[b] - dem[a]) + v * (dem[c] - dem[a])) / twice;
      }
  }
  assert.equal(edges.size, 4 * (n - 1));
  assert.equal(area, 2 * (n - 1) ** 2);
  assert(out.every(Number.isFinite));
  return out.reduce((sum, h, i) => sum + (h - dem[i]) ** 2, 0);
}
function checkTiles(step, spacing, mesh) {
  const n = 64 / step + 1;
  const old = coarse(n, spacing).array;
  let before = 0,
    after = 0,
    count = 0,
    total = 0;
  for (let z = 64; z <= 448; z += 64)
    for (let x = 192; x <= 1088; x += 64) {
      const dem = Float32Array.from(
        { length: n * n },
        (_, i) =>
          terrain[(z + step * Math.floor(i / n)) * 1280 + x + step * (i % n)],
      );
      const idx = mesh(dem, n);
      before += measure(old, dem, n);
      after += measure(idx, dem, n);
      total += idx.length / 3;
      count++;
    }
  const rms = (e) => Math.sqrt(e / (count * n * n)).toFixed(2);
  console.log({
    spacing,
    step,
    count,
    priorMetres: rms(before),
    currentMetres: rms(after),
    priorTriangles: old.length / 3,
    currentTriangles: Math.round(total / count),
  });
  return { error: after / before, triangles: total / count };
}

for (const step of [1, 2]) {
  const horizon = checkTiles(step, 8, skyline);
  assert(horizon.error < 0.75);
  assert(horizon.triangles < (step === 1 ? 520 : 250));
  const detail = checkTiles(step, 4, (dem, n) =>
    contour(dem, n)(step === 1 ? 12 : 28),
  );
  assert(detail.error < 1);
}
