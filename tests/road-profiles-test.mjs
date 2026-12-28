import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fetchAsset } from "./assets.mjs";
import { roadProfiles, tracks } from "../road-profiles.js";

global.fetch = fetchAsset;
const { length, at, direction, angle, grade, roundabout, finishStage } =
  await import("../race.js");
const { instance } = await WebAssembly.instantiate(
  readFileSync("physics.wasm"),
);
const count = length / 5 + 1;
const headings = new Set();
const grades = new Uint8Array(count);
const { pitches, bends, windHead, windSide, bendProfiles, descentLines } =
  roadProfiles({
    length,
    at,
    angle,
    roundabout,
    bendSpeedSquared: instance.exports.bendSpeedSquared,
    direction(s) {
      assert(!headings.has(s), "Duplicate heading at " + s);
      headings.add(s);
      return direction(s);
    },
    grade(s) {
      grades[s / 5]++;
      return grade(s);
    },
  });

// Compare with the direct three-arc calculation, including both ends
// where the viewing window extends beyond the survey.
function arc(s) {
  const turn = angle(direction(s + 12) - direction(s - 12));
  return Math.max(-1.25, Math.min(1.25, turn));
}
assert.deepEqual(finishStage.profiles.descentLines, descentLines);
assert.equal(bendProfiles.length, 2 * tracks + 1);
assert.equal(
  new Set(bendProfiles.map((p) => p.buffer)).size,
  bendProfiles.length,
);
for (let i = 0; i < count; i++) {
  const s = i * 5,
    a = Math.max(0, s - 5),
    b = Math.min(length, s + 5);
  const distance = Math.max(
    1,
    Math.hypot(at(b, 0) - at(a, 0), at(b, 1) - at(a, 1)),
  );
  const speed =
    5 * (0.55 + 0.45 * Math.min(1, Math.max(0, (at(s) - 600) / 1300)));
  assert(headings.has(s));
  const line = 0.75 * (arc(s - 36) + arc(s + 36)) - 1.1 * arc(s);
  assert.equal(descentLines[i], Math.fround(Math.max(-1, Math.min(1, line))));
  assert.equal(grades[i], Number(Math.abs(bends[i]) >= 0.017));
  assert.equal(pitches[i], Math.fround((at(b) - at(a)) / distance));
  assert.equal(
    bends[i],
    Math.fround(angle(direction(b) - direction(a)) / distance),
  );
  assert.equal(windHead[i], Math.fround(Math.sin(direction(s)) * speed));
  assert.equal(windSide[i], Math.fround(Math.cos(direction(s)) * speed));
  for (const lane of bendProfiles) {
    assert(lane[i] > 0 && Number.isFinite(lane[i]));
    if (i) assert(lane[i - 1] ** 2 <= lane[i] ** 2 + 27.001);
  }
}
console.log(
  count,
  "stations checked across",
  bendProfiles.length,
  "riding lines with",
  headings.size,
  "unique headings",
);
