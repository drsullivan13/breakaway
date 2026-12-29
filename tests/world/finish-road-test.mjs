import "../../tools/node-stage.mjs";
import { bankGround } from "../../src/render/road/road-bank.js";
import { Object3D, Vector3 } from "three";
import fs from "node:fs";
import assert from "node:assert/strict";
const { at, direction, roadSlope, shoulder } = await import("../../src/race.js");
const { terrainHeight } = await import("../../src/render/scenery/woodland.js");
const { finishRoad, joinTrack, roadEnd } = await import("../../src/stage/finish-road.js");
const data = new Uint16Array(fs.readFileSync("dist/near.bin").buffer),
  index = new Map();
terrainHeight(data, index);
const base = new Object3D();
finishRoad(base, 0);
assert.equal(base.position.y, at(65000));
assert.equal(base.position.x, at(65000, 0));
assert.equal(base.position.z, at(65000, 1));
assert.equal(base.rotation.y, direction(65000));
assert.equal(base.rotation.x, Math.atan(roadSlope(65000)));
for (const low of [true, false]) {
  const ground = bankGround(data, index, low);
  let last,
    clearance = Infinity,
    endGap = -Infinity,
    highest = -Infinity;
  for (let s = 65000; s <= roadEnd; s += 2) {
    finishRoad(base, s - 65000);
    const sides = [-1, 1].map((side) => {
      const pt = new Vector3(side * shoulder(s), 0, 0).applyMatrix4(
        base.matrix,
      );
      joinTrack(pt, s, ground(pt.x, pt.z));
      return pt;
    });
    if (last)
      for (const i of [0, 1]) {
        const d = last[i].distanceTo(sides[i]);
        assert(d > 1.5 && d < 2.6);
      }
    for (let i = 0; i <= 40; i++) {
      const pt = sides[0].clone().lerp(sides[1], i / 40);
      const gap = pt.y - ground(pt.x, pt.z);
      if (s === roadEnd) endGap = Math.max(endGap, gap);
      if (s <= roadEnd - 8) clearance = Math.min(clearance, gap);
      highest = Math.max(highest, gap);
    }
    last = sides;
  }
  console.log({ low, clearance, endGap, highest });
  assert(clearance > 0 && endGap < 0 && highest < 1.6);
}
