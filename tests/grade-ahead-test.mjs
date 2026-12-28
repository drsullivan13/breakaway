import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { at, length } = await import("../race.js");
const { gradeAhead, stageOverview } = await import("../stage-profile.js");

for (let s = 0; s < length; s += 5) {
  const end = Math.min(s + 250, length);
  const average = (100 * (at(end) - at(s))) / (end - s);
  assert(Math.abs(gradeAhead(s, at(s)) - average) <= 0.05000001);
}
assert.equal(gradeAhead(length, at(length)), null);
const finish = 16915;
assert.equal(gradeAhead(finish, at(finish), finish), null);
assert.equal(
  gradeAhead(finish - 100, at(finish - 100), finish),
  Math.round(10 * (at(finish) - at(finish - 100))) / 10,
);
assert.equal(stageOverview().match(/<circle/g).length, 3);
console.log("Grade preview verified across 65 km and a practice finish.");
