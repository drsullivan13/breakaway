import assert from "node:assert/strict";
import * as T from "three";
import "../../tools/node-stage.mjs";
import { plantRocks } from "../../src/render/terrain/plant-rocks.js";

const { understory } = await import("../../src/render/road/roadside.js");

// A card across a cell boundary can touch the rock during a gust.
// Moving the same rock transform later must not change that decision.
const matrix = new T.Matrix4().makeScale(0.4, 1, 1).setPosition(4.43, 0, -4);
const card = [3, 0, -4, 3.98, 0, -4, 3, 1, -4, 3.98, 1, -4];
const still = plantRocks(0.5, 0), windy = plantRocks(0.5, 0.081);
still.add(matrix);
windy.add(matrix);
matrix.setPosition(0, 0, 0);
assert(!still.blocked(card, 0));
assert(windy.blocked(card, 0));
const tilted = plantRocks(0.5, 0);
tilted.add(matrix.makeRotationY(Math.PI / 4).scale(new T.Vector3(0.2, 1, 2)));
assert(tilted.blocked(card.map((v, i) => v + [-2.5, 0, 5][i % 3]), 0));
assert(!tilted.blocked(card.map((v, i) => v + [-2.5, 0, 3][i % 3]), 0));

for (const soft of [true, false]) {
  const batch = new T.Group(), plants = understory(0, soft);
  const rows = [];
  for (let i = 0; i < 80; i++) {
    plants.mark();
    if (i % 11 < 2) continue;
    plants.add(matrix.makeTranslation(0, 0, i * 8), 2 * i, 1, 3.7, 0, 0);
    if (i % 3) rows.push(i);
  }
  for (let i = 0; i < 80; i += 3)
    plants.excludeRock(matrix.makeScale(6, 3, 3).setPosition(5, 0, i * 8));
  // On a switchback the next road can be directly overhead.
  plants.excludeRock(matrix.makeScale(10, 1, 700).setPosition(0, 9, 0));
  plants.finish(batch, new T.MeshBasicMaterial());
  const [mesh] = batch.children;
  const g = mesh.geometry;
  const count = soft ? 5 : 10;
  assert.equal(g.index.count, rows.length * count * 6);
  for (const attr of Object.values(g.attributes))
    assert.equal(attr.count, rows.length * count * 4);
  for (const rear of [false, true]) {
    const reach = soft ? 40 : 66;
    for (let s = -70; s < 230; s++) {
      batch.updatePlants(s, rear);
      const first = s - (rear ? reach : 7), last = s + (rear ? 7 : reach);
      const visible = rows.filter(i => i * 2 + 2 > first && i * 2 < last);
      assert.equal(mesh.visible, visible.length > 0);
      if (!mesh.visible) continue;
      const { start, count: size } = g.drawRange;
      assert.equal(size, visible.length * count * 6);
      for (let i = 0; i < visible.length; i++) {
        const vertex = g.index.getX(start + i * count * 6);
        assert.equal(Math.round(g.attributes.position.getZ(vertex) / 8), visible[i]);
      }
    }
  }
}
console.log("Rock clearance, wind, switchbacks and compacted visibility ranges passed");
