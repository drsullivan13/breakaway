import assert from "node:assert/strict";
import { Object3D } from "three";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { at, direction, roadSlope } = await import("../race.js");
const { sampleRoadPose, alignRoadPose } = await import("../road-pose.js");
const poses = new Float64Array(176 * 4);
const actual = new Object3D();
const expected = new Object3D();

// Stage a full field in reverse drawing order. Read back by bib after
// the visibility pass, including the grid, a hairpin and the finish.
for (const start of [-29, 0, 15948, 16600, 52100, 64900]) {
  const field = Array.from({ length: 176 }, (_, id) => ({
    slot: id * 4,
    s: Math.min(65000, start + id * 0.79),
    x: (id % 7) * 0.69 - 2,
  }));
  for (const { slot, s, x } of field.toReversed()) {
    if (slot % 8) sampleRoadPose(poses, slot, s, x, at(s, 0), at(s, 1));
    else sampleRoadPose(poses, slot, s, x);
  }
  for (const { slot, s, x } of field) {
    const station = Math.max(0, s);
    const yaw = direction(station);
    assert.equal(poses[slot + 3], yaw);
    for (const heading of [-0.26, 0, 0.26]) {
      expected.position.set(
        at(station, 0) + x * Math.cos(yaw),
        at(station),
        at(station, 1) - x * Math.sin(yaw),
      );
      expected.rotation.set(
        Math.atan(roadSlope(station)),
        yaw + heading,
        0,
        "YXZ",
      );
      if (s < 0) expected.translateZ(-s);
      expected.updateMatrix();
      alignRoadPose(actual, poses, slot, s, heading);
      actual.updateMatrix();
      assert.deepEqual(actual.matrix.elements, expected.matrix.elements);
    }
  }
}
console.log("Road transforms matched for 3,168 bike placements");
