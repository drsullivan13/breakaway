import assert from "node:assert/strict";
import { facade, paneMask } from "../../src/render/scenery/facade.js";

const near = (a, b) => assert(Math.abs(a - b) < 1e-8, a + " vs " + b);
const point = (x, y, z = 0) => [x, y, z];
let faces = 0,
  openings = 0;
for (let id = 0; id < 9; id++) {
  for (const [v, V] of [
    [0.012, 0.485],
    [0.012, 0.988],
    [0.012 + (0.976 * 1.075) / 2, 0.988],
  ]) {
    let normal;
    for (const u of [0.013, 0.987]) {
      const U = 1 - u;
      const rects = [];
      let area = 0,
        sides = 0;
      function panel(points, [tile, a, b, A, B], shade) {
        faces++;
        assert.equal(tile, id);
        if (shade) assert(shade.every((t) => t > 0 && t <= 1));
        for (const [i, [x, y, z]] of points.entries()) {
          assert(z >= -0.18 && z <= 0.085);
          near((x + 5) / 10, ((i === 1 || i === 2 ? A : a) - u) / (U - u));
          near(y / 6, ((i < 2 ? b : B) - v) / (V - v));
        }
        const [x, y, depth] = points[0];
        const [X, Y] = points[2];
        if (points.some((p) => p[2] !== depth)) {
          sides++;
          assert.notEqual(X > x, Y > y);
          return;
        }
        assert(X > x && Y > y);
        for (const [l, r, low, high] of rects)
          assert(X <= l || x >= r || Y <= low || y >= high);
        rects.push([x, X, y, Y, depth]);
        area += (X - x) * (Y - y);
      }
      facade(panel, point, -5, 5, 0, 6, [id, u, v, U, V], [0.63, 0.63, 1, 1]);
      near(area, 60);
      const detail = rects.filter((r) => r[4]);
      assert.equal(sides, 4 * detail.length);
      openings += detail.length;
      if (!normal) normal = detail;
      else {
        assert.equal(detail.length, normal.length);
        for (const [x, X, y, Y, depth] of normal)
          assert(
            detail.some(
              ([l, r, b, t, z]) =>
                Math.abs(l + X) < 1e-8 &&
                Math.abs(r + x) < 1e-8 &&
                b === y &&
                t === Y &&
                z === depth,
            ),
          );
      }
    }
  }
}
assert(openings > 100);
console.log({ faces, openings });

for (const size of [64, 128]) {
  const pixels = paneMask(size);
  assert.equal(pixels.length, 9 * size * size);
  function mask(tile, x, y) {
    const u = (tile % 3) * size + Math.floor(x * size / 418);
    const v = (3 - Math.floor(tile / 3)) * size - 1 - Math.floor(y * size / 418);
    return pixels[v * size * 3 + u];
  }
  assert.equal(mask(0, 70, 95), 255);
  assert.equal(mask(1, 237, 81), 0); // projecting shutter
  assert.equal(mask(3, 159, 265), 0); // ground-floor arch
  assert.equal(mask(0, 12, 16), 0);
}
