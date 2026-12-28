import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { at, length, race } = await import("../race.js");
const { gradeAhead, stageOverview, practiceOverview } =
  await import("../stage-profile.js");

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

for (const start of [14490, 16615, 64700]) {
  const { gain, svg } = practiceOverview(start);
  assert.equal(gain, at(start + 300) - at(start));
  const line = svg
    .match(/<polyline points="([^"]+)"/)[1]
    .trim()
    .split(" ");
  assert.equal(line.length, 61);
  const marks = Array.from(svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g));
  assert.equal(marks.length, 4);
  for (const [, x, y] of marks) assert.equal(line[Number(x) / 10], x + "," + y);
  assert(!/NaN|Infinity/.test(svg));
}
// The same report runs on pause, after a saved ride and at the sprint line.
const { report } = await import("../telemetry.js");
const ride = race();
for (const [km, name] of [
  [15, "Peyragudes"],
  [37, "Val Louron-Azet"],
  [65, "Col du Portet"],
]) {
  ride.p.s = km * 1000;
  ride.time = km * 150;
  ride.timing[km * 20] = ride.time - 12;
  ride.stats.splits.push({ km, time: ride.time });
  if (km === 65) ride.p.finish = ride.time;
  const html = report(race(JSON.parse(ride.checkpoint())), String);
  assert(html.includes(name));
  assert(html.includes(ride.time + "  ·  +0:12"));
}
console.log("Grade preview, practice profiles and saved summit times passed.");
