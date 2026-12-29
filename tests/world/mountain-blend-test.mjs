import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { skyline } from "../../src/render/terrain/skyline.js";
import { contour } from "../../src/render/terrain/alpine.js";
import { alignFaces, routeCells, offsets } from "../../src/render/terrain/mountain-blend.js";
const terrain = new Int16Array(readFileSync("dist/terrain.bin").buffer);
const road = new Float32Array(readFileSync("dist/road.bin").buffer);
// Independent half-grid rasterization catches diagonals that cross between
// grid vertices when the renderer changes the triangle index.
function raster(index, heights, n) {
  const size = 2 * n - 1;
  const field = new Float32Array(size * size).fill(NaN);
  for (let j = 0; j < index.length; j += 3) {
    const a = index[j],
      b = index[j + 1],
      c = index[j + 2];
    const x = 2 * (a % n),
      y = 2 * Math.floor(a / n);
    const u = 2 * (b % n),
      v = 2 * Math.floor(b / n);
    const p = 2 * (c % n),
      q = 2 * Math.floor(c / n);
    const area = (v - y) * (p - x) - (u - x) * (q - y);
    assert(area > 0);
    for (let row = Math.min(y, v, q); row <= Math.max(y, v, q); row++)
      for (let col = Math.min(x, u, p); col <= Math.max(x, u, p); col++) {
        const w1 = ((row - y) * (p - x) - (col - x) * (q - y)) / area;
        const w2 = ((v - y) * (col - x) - (u - x) * (row - y)) / area;
        if (w1 >= 0 && w2 >= 0 && w1 + w2 <= 1 + 1e-10)
          field[row * size + col] =
            (1 - w1 - w2) * heights[a] + w1 * heights[b] + w2 * heights[c];
      }
  }
  assert(field.every(Number.isFinite));
  return field;
}
for (const step of [1, 2]) {
  const n = 64 / step + 1,
    full = [];
  for (let y = 1; y < n; y++)
    for (let x = 1; x < n; x++) {
      const i = y * n + x;
      full.push(i - n - 1, i - 1, i, i - n - 1, i, i - n);
    }
  const roadCells = routeCells(road, step * 56.12);
  const stats = [0, 1].map(() => ({ before: 0, after: 0, count: 0, peak: 0 }));
  let tiles = 0;
  for (let z = 64; z <= 448; z += 64)
    for (let x = 192; x <= 1088; x += 64) {
      let distance = Infinity;
      for (let s = 0; s < road.length; s += 300)
        distance = Math.min(
          distance,
          Math.max(
            Math.abs((x + 32) * 56.12 - road[s]),
            Math.abs((z + 32) * 56.12 - road[s + 1]),
          ),
        );
      if (distance > 5900) continue;
      const h = Float32Array.from(
        { length: n * n },
        (_, i) =>
          terrain[(z + Math.floor(i / n) * step) * 1280 + x + (i % n) * step],
      );
      const mid = contour(h, n)(step === 1 ? 12 : 28),
        far = skyline(h, n);
      const fine = full.slice();
      alignFaces(fine, mid, n, x / step, z / step, roadCells);
      const delta = offsets(h, n, mid, far);
      for (let i = 0; i < h.length; i++)
        if (i < n || i >= n * (n - 1) || i % n === 0 || i % n === n - 1)
          assert(delta[i * 2] === 0 && delta[i * 2 + 1] === 0);
      tiles++;
      for (const k of [0, 1]) {
        if (!k && distance > 2710) continue;
        const old = k ? mid : fine;
        const base = raster(old, h, n),
          target = raster(k ? far : mid, h, n);
        const moved = raster(
          old,
          h.map((y, i) => y + delta[i * 2 + k] / 16),
          n,
        );
        const m = stats[k];
        for (let i = 0; i < base.length; i++) {
          const error = target[i] - moved[i];
          m.before += (target[i] - base[i]) ** 2;
          m.after += error ** 2;
          m.peak = Math.max(m.peak, Math.abs(error));
          m.count++;
        }
      }
    }
  for (const [k, m] of stats.entries()) {
    console.log({
      step,
      tiles,
      k,
      oldRMS: Math.sqrt(m.before / m.count),
      newRMS: Math.sqrt(m.after / m.count),
      max: m.peak,
    });
    assert(m.after < m.before * 0.25);
  }
}
