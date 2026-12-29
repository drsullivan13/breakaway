import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fetchAsset } from "./assets.mjs";
import { roadProfiles, tracks, spacing } from "../road-profiles.js";

global.fetch = fetchAsset;
const { length, at, direction, angle, grade, roundabout, finishStage, bendLimit } =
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

// Compare the retained table with the original dense bilinear lookup,
// including every boundary between shared and lane-specific limits.
const { limits, limitRows } = finishStage.profiles;
const denseBytes = bendProfiles.length * bendProfiles[0].byteLength;
const storedBytes = limits.byteLength + limitRows.byteLength;
assert(!("bendProfiles" in finishStage.profiles));
assert(storedBytes < denseBytes * 0.3);
let shared = 0, samples = 0;
for (let j = 0; j < count; j++) {
  const same = bendProfiles.every((line) => line[j] === bendProfiles[0][j]);
  assert.equal(limitRows[j + 1] - limitRows[j], same ? 1 : bendProfiles.length);
  if (same) shared++;
  for (let k = 0; k <= 4 * tracks; k++) {
    const x = (k / 2 - tracks) * spacing;
    const lane = Math.max(0, Math.min(2 * tracks, x / spacing + tracks));
    const i = Math.min(2 * tracks - 1, Math.floor(lane));
    const a = bendProfiles[i], b = bendProfiles[i + 1];
    for (const delta of [0, 1.75]) {
      const s = j * 5 + delta;
      const f = Math.min(s * 0.2, 12999.99999);
      const row = Math.floor(f), fraction = f - row;
      const l = a[row] + (a[row + 1] - a[row]) * fraction;
      const r = b[row] + (b[row + 1] - b[row]) * fraction;
      assert.equal(bendLimit(s, x), l + (r - l) * (lane - i));
      samples++;
    }
  }
}
console.log({ shared, samples, denseBytes, storedBytes });
