import { crown } from "../treeline.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const tex = readFileSync("branches.ktx2");
assert.equal(tex.readUInt32LE(20), 1024);
assert.equal(tex.readUInt32LE(24), 1024);
assert.equal(tex.readUInt32LE(40), 11);
for (const low of [true, false]) {
  for (let kind = 0; kind < 4; kind++) {
    const g = crown(kind, low),
      { position, normal, uv, color } = g.attributes;
    for (const attr of [position, normal, uv, color]) {
      assert.equal(attr.count, position.count);
      assert(attr.array.every(Number.isFinite));
    }
    assert(uv.array.every((x) => x > 0 && x < 1));
    assert(g.index.array.every((i) => i < position.count));
    assert(g.index.count / 3 <= (low ? 180 : 400));
    for (let i = 0; i < normal.count; i++)
      assert(
        Math.abs(
          Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) - 1,
        ) < 1e-5,
      );
    g.computeBoundingBox();
    const { min, max } = g.boundingBox;
    assert(min.y < 0 && max.y > 0.88);
    assert(max.x - min.x > 0.65 && max.z - min.z > 0.65);
    assert.deepEqual(
      position.array,
      crown(kind, low).attributes.position.array,
    );
    console.log(low ? "performance" : "high", kind, g.index.count / 3);
  }
}
