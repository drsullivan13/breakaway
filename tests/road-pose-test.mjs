import assert from "node:assert/strict";
import { Object3D } from "three";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { at, direction, roadSlope, roadXZ } = await import("../race.js");
const { sampleRoadPose, alignRoadPose, sectionFrames } =
  await import("../road-pose.js");
// Map and visibility reads must agree with the individual channels
// across fractional survey positions and beyond both ends of the route.
const centre = {};
for (let i = -1; i <= 13000; i++) {
  const s = i * 5 + 1.25;
  assert.equal(roadXZ(s, centre), centre);
  assert.equal(centre.x, at(s, 0));
  assert.equal(centre.z, at(s, 1));
  const station = Math.max(0, Math.min(65000, s));
  assert.equal(
    direction(s),
    Math.atan2(
      at(station - 5, 0) - at(station + 5, 0),
      at(station - 5, 1) - at(station + 5, 1),
    ),
  );
}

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

// Reuse both sides of the grid and the final seam, even when the draw loop
// overwrites the matrix and another section is being built between calls.
for (const start of [0, 160, 64960]) {
  const matrix = actual.matrix;
  let frames = 0,
    widths = 0;
  const { frame, edge } = sectionFrames(
    start,
    matrix,
    (s) => {
      frames++;
      return matrix.makeTranslation(s, 0, 1);
    },
    (s) => {
      widths++;
      return 3 + s / 100000;
    },
  );
  const begin = start || -32;
  for (let pass = 0; pass < 4; pass++) {
    for (let s = begin; s <= start + 160; s += 2) {
      matrix.makeTranslation(-999, 0, 0);
      assert.equal(frame(s).elements[12], s);
      assert.equal(edge(s), 3 + s / 100000);
    }
  }
  assert.equal(frames, start ? 81 : 97);
  assert.equal(widths, frames);
  for (const s of [begin - 2, start + 1, start + 1.125, start + 162]) {
    assert.equal(frame(s).elements[12], s);
    assert.equal(edge(s), 3 + s / 100000);
  }
}
