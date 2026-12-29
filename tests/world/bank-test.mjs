import "../../tools/node-stage.mjs";
import { vergeHeight } from "../../src/stage/verge-height.js";
import { bankGeometry, bankGround, rockHeight } from "../../src/render/road/road-bank.js";
import * as T from "three";
import fs from "node:fs";
import assert from "node:assert/strict";
const { at, direction, shoulder } = await import("../../src/race.js");
const { terrainHeight } = await import("../../src/render/scenery/woodland.js");
const data = new Uint16Array(fs.readFileSync("dist/near.bin").buffer),
  index = new Map();
terrainHeight(data, index);
// The shoulder falls away from the road and ends before the outer rocks.
const verge = vergeHeight([0, 5, 0, 2, 3, 0, 0, 6, 2, 2, 4, 2], 2, 160);
const missing = () => null;
const rising = (x, z) => x + z + 2;
assert.equal(rockHeight(160, 1, 1, 1, verge, rising), 4.5 - 0.24);
assert.equal(rockHeight(160, 2, 1, 1, verge, rising), 5 - 0.24);
assert.equal(rockHeight(160, 3, 1, 2, verge, rising), 6 - 0.48);
assert.equal(rockHeight(160, 1, 1, 1, verge, missing), 4.5 - 0.24);
assert.equal(rockHeight(160, 3, 1, 1, verge, missing), null);

const material = new T.MeshLambertMaterial({ side: T.DoubleSide });
for (const soft of [true, false]) {
  const sample = bankGround(data, index, soft);
  let joins = 0,
    panels = 0;
  const ends = new Map();
  for (let start = 0; start < 65000; start += 160) {
    const bank = bankGeometry();
    const matrix = new T.Matrix4(),
      point = new T.Vector3();
    const end = Math.min(start + 160, 65000);
    for (const side of [-1, 1]) {
      for (let s = start; s <= end; s += 2) {
        matrix.makeRotationY(direction(s));
        matrix.setPosition(at(s, 0), at(s), at(s, 1));
        point.set(side * (shoulder(s) + 2.87), -0.25, 0).applyMatrix4(matrix);
        const h = sample(point.x, point.z);
        assert(Number.isFinite(h));
        const y = rockHeight(s, point.x, point.z, 0.5, missing, sample);
        assert.equal(y, h - 0.12);
        bank.add(point, s === start, h, matrix.elements);
      }
    }
    bank.finish(
      {
        add(mesh) {
          panels++;
          assert.equal(mesh.material, material);
          const g = mesh.geometry,
            { position, normal, uv } = g.attributes;
          const length = position.count / 2;
          for (let i = 0; i < position.count; i += 2) {
            const x = position.getX(i),
              z = position.getZ(i);
            assert.equal(x, position.getX(i + 1));
            assert.equal(z, position.getZ(i + 1));
            assert(position.getY(i) > position.getY(i + 1));
            assert(Math.abs(uv.getX(i) * 9 - x) < 0.006);
            assert(Math.abs(uv.getY(i) * 9 - z) < 0.006);
            assert.equal(uv.getX(i), uv.getX(i + 1));
            assert.equal(uv.getY(i), uv.getY(i + 1));
            assert(
              Math.abs(Math.hypot(normal.getX(i), normal.getZ(i)) - 1) < 1e-6,
            );
            if (i % length === 0 || i % length === length - 2) {
              const side = i >= length ? 1 : -1;
              const key = side * (1 + (i % length === 0 ? start : end));
              const record = [
                x,
                z,
                normal.getX(i),
                normal.getZ(i),
                uv.getX(i),
                uv.getY(i),
              ];
              if (ends.has(key)) {
                assert.deepEqual(ends.get(key), record);
                joins++;
              }
              ends.set(key, record);
            }
          }
          assert(g.index.array.every((k) => k < position.count));
          g.dispose();
        },
      },
      material,
    );
  }
  assert(joins > 100);
  console.log({ soft, joins, panels });
}

// At km 41.2 adjacent road levels previously formed alternating shelves.
// Check the largest jump on the southward axis and across the cut.
const high = bankGround(data, index, false);
let along = 0,
  across = 0;
for (let z = 13748; z <= 13808; z += 4) {
  for (let x = 35960; x <= 36004; x += 4) {
    const y = high(x, z);
    if (z < 13808) along = Math.max(along, Math.abs(high(x, z + 4) - y));
    if (x < 36004) across = Math.max(across, Math.abs(high(x + 4, z) - y));
  }
}
assert(along < 4 && across < 8);
console.log({ along, across });
