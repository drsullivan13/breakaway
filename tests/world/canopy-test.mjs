import "../../tools/node-stage.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const { canopyWindow, loadCanopy } = await import("../../src/render/terrain/canopy.js");
const { cols, rows, sections, terrainHeight, treeAt } =
  await import("../../src/render/scenery/woodland.js");
const { bits, ground } = await loadCanopy();
const data = new Uint16Array(fs.readFileSync("dist/near.bin").buffer);
assert.equal(ground.length, data.length);
const height = terrainHeight(data);
const shared = new Map();
let boundaries = 0;
for (let tile = 0; tile < data.length; tile += 2403) {
  for (let x = 0; x <= 48; x++) {
    for (const [u, v] of [
      [x, 0],
      [0, x],
      [48, x],
      [x, 48],
    ]) {
      const key = (data[tile] * 48 + u) * 10000 + data[tile + 1] * 48 + v;
      const shade = ground[tile + 2 + u + 49 * v];
      if (shared.has(key)) {
        assert.equal(shared.get(key), shade);
        boundaries++;
      }
      shared.set(key, shade);
    }
  }
}
assert(boundaries > 1000);
const { clearSlope } = await import("../../src/render/terrain/hillside.js");
let trees = 0, village = 0;
for (let s = 0; s < 65000; s += 4)
  for (let side of [-1, 1]) {
    const tree = treeAt(s, side, height);
    if (!tree) continue;
    assert(Number.isFinite(tree.y));
    assert(Math.abs(height(tree.x, tree.z) - tree.y - 0.9) < 1e-6);
    assert.deepEqual(treeAt(s, side, height), tree);
    if (s < 460) {
      assert(clearSlope(tree.x, tree.z, 5));
      village++;
    }
    trees++;
  }
assert(village > 0 && village <= 115);
assert(trees > 5000);
for (const limit of [2048, 4096]) {
  const w = canopyWindow(bits, limit);
  const step = (rows * 4) / limit;
  assert.equal(w.map.image.height, limit);
  let shaded = 0;
  for (const n of [...Array(sections).keys(), 25, 257, 23, 0, 404, 41]) {
    w.update(n);
    const version = w.map.version;
    w.update(n);
    assert.equal(version, w.map.version);
    for (let k = n - 1; k <= n + 2; k++) {
      for (const row of [0, 1, 135, rows / step - 1]) {
        const base = (k * rows + row * step) * cols;
        const dest = (((k & 3) * rows) / step + row) * cols;
        for (let x = 0; x < cols; x++) {
          const bit = base + x;
          const value = (bits[bit >> 3] >> (bit & 7)) & 1;
          assert.equal(w.map.image.data[dest + x], 255 * value);
          shaded += value;
        }
      }
    }
  }
  assert(shaded > 1000);
  assert.equal(w.verge(61000, 2), 0);
}
const fallback = canopyWindow(null, 4096);
fallback.update(10);
assert(!fallback.map.image.data.some(Boolean));
console.log(
  trees,
  "trees,",
  boundaries,
  "shared terrain samples, all road sections, jumps and fallback passed",
);
