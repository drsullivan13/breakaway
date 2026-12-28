import assert from "node:assert/strict";
import * as T from "three";
import { vergeHeight } from "./verge-height.js";
import { readFileSync } from "node:fs";
global.fetch = async (path) => new Response(readFileSync(path));
const { understory } = await import("./roadside.js");

// Non-planar quad checks both sides of the diagonal and the shared edge.
const sample = vergeHeight([0, 0, 0, 2, 0, 0, 0, 0, 2, 2, 2, 2], 2, 160);
assert.equal(sample(160, 0.5, 1.5), 0.5);
assert.equal(sample(160, 1.5, 0.5), 0.5);
assert.equal(sample(160, 1, 1), 1);
assert.equal(sample(160, 3, 1), undefined);
for (const soft of [false, true]) {
  const plants = understory(0, soft),
    batch = new T.Group();
  const height = (x, z) => 2 + 0.04 * z - 0.16 * Math.abs(x);
  const frame = new T.Matrix4();
  for (let s = 0; s < 160; s += 2) {
    plants.mark();
    for (const side of [-1, 1])
      plants.add(frame.makeTranslation(0, 0, -s), s, side, 3.7, 1, 0.15);
  }
  for (const side of [-1, 1]) {
    const strip = [];
    for (let s = -2; s <= 160; s += 2)
      for (let x = 3; x <= 8; x++) strip.push(side * x, height(x, -s), -s);
    const colors = new Float32Array(strip.length).fill(1);
    plants.groundRoots(side, vergeHeight(strip, 6, -2), {
      pos: strip,
      columns: 6,
      begin: -2,
      colors,
    });
    assert(colors.every((v) => v >= 0.4399 && v <= 1));
    assert(colors.some((v) => v < 0.84));
    // Preserve shared edge colours between independently built chunks.
    assert(colors.slice(0, 18).every((v) => v === 1));
    assert(colors.slice(-18).every((v) => v === 1));
    for (let i = 0; i < colors.length; i += 3)
      assert(colors[i] <= colors[i + 1] && colors[i + 1] <= colors[i + 2]);
  }
  plants.finish(batch, new T.MeshBasicMaterial());
  const p = batch.children[0].geometry.attributes.position;
  for (let i = 0; i < p.count; i += 4) {
    for (let j = i; j < i + 2; j++) {
      const root = p.getY(j) * 0.82 + p.getY(j + 2) * 0.18;
      assert(Math.abs(root - height(p.getX(j), p.getZ(j))) < 0.00001);
    }
  }
  console.log(p.count / 2, "verge contacts checked");
}
