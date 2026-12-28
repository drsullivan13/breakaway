import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import {
  markingAt,
  markingProfile,
  strokeMetres,
  cycleMetres,
} from "../road-markings.js";

global.fetch = fetchAsset;
const { finishStage, length, roadDistance } = await import("../race.js");
const { roadEnd } = await import("../finish-road.js");
const marks = markingProfile(finishStage.profiles);
assert.equal(cycleMetres, 13);
assert.equal(strokeMetres, 3);
assert(marks.byteLength < 5000);
const at = (metres) => markingAt(marks, metres);
assert.equal(at(roadDistance(25570)), 0);
assert.equal(at(roadDistance(16660)), 1);
assert.equal(at(roadDistance(16728)), 2);

// The renderer interpolates style at 2 m intervals. Even on the most
// stretched triangle the switch must land inside the shared stroke.
let transitions = 0,
  largest = 0;
for (let s = -32; s < roadEnd; s += 2) {
  const distance = (t) =>
    t < 0 ? t : roadDistance(t) + Math.max(0, t - length);
  const a = distance(s),
    b = distance(s + 2);
  assert(b >= a && b - a < strokeMetres);
  if (at(a) === at(b)) continue;
  assert.equal(Math.abs(at(a) - at(b)), 1, String(s));
  const boundary = Math.floor(b / cycleMetres) * cycleMetres;
  const error = Math.abs(0.5 * (a + b) - boundary);
  assert(error < strokeMetres / 2);
  largest = Math.max(largest, error);
  transitions++;
}
assert(transitions > 0);
for (const sign of [-1, 1]) {
  const roadDistances = Array.from({ length: 17 }, (_, i) => i * 13);
  const bends = roadDistances.map((_, i) => (i === 8 ? sign / 24 : 0));
  const profile = markingProfile({ roadDistances, bends });
  assert.deepEqual(
    [...profile],
    [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 1, 0, 0, 0, 0],
  );
}
console.log({ transitions, largest, bytes: marks.byteLength });
