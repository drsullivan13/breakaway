import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
const old = global.fetch;
global.fetch = fetchAsset;
const { race, roadBend, bendLimit, roadGrip, roadDistance, stationAfter } =
  await import("../race.js");
const { corners, turnGuide } = await import("../turn-guide.js");
global.fetch = old;
const r = race();
r.group.splice(1);
const cue = (s, v = 14, x = 0, weather = 0) => {
  Object.assign(r.p, { s, x, v });
  r.weather = weather;
  return turnGuide(r);
};
assert.equal(cue(0), null);
assert.equal(cue(65000), null);
assert.equal(cue(stationAfter(16730, -151)), null);
assert.equal(cue(stationAfter(16730, -149)).bend.side, "right");
assert.equal(cue(25665 - 50).phase, "Ease off");
assert.equal(cue(25665 - 50, 4).phase, "Hairpin");
assert.equal(cue(25665).phase, "Apex");
assert.equal(cue(stationAfter(25665, 5)), null);
assert.equal(cue(25600).speed, 18);
assert.equal(cue(25600, 15, 0, 1).speed, 15);
assert.equal(cue(25600, 15, 0, 2).speed, 11);
assert(cue(25600, 12, -1.8).speed < cue(25600, 12, 1.8).speed);
assert(cue(16700, 12, -1.8).speed > cue(16700, 12, 1.8).speed);
assert.deepEqual(
  [15955, 15992, 16020].map((s) => cue(s).bend.side),
  ["right", "left", "right"],
);
r.rear = true;
assert.equal(cue(25600), null);
r.rear = false;
for (const b of corners) {
  assert(b.start < b.apex && b.apex < b.end);
  assert.equal(b.side, roadBend(b.apex) > 0 ? "left" : "right");
  for (const weather of [0, 1, 2]) {
    const c = cue(b.apex, 8, 0.5, weather);
    assert.equal(c.bend, b);
    assert.equal(
      c.speed,
      Math.round(3.6 * roadGrip(weather) * bendLimit(b.apex, 0.5)),
    );
    assert(c.speed > 0);
  }
}
const stations = new Set();
for (let s = 0; s <= 65000; s += 2) {
  const c = cue(s);
  const expected = corners.find((bend) => roadDistance(bend.apex) + 4 >= roadDistance(s));
  assert.equal(
    c?.bend,
    expected && roadDistance(expected.apex) - roadDistance(s) <= 150
      ? expected
      : undefined,
  );
  if (!c) continue;
  assert(
    Math.abs(c.metres - (roadDistance(c.bend.apex) - roadDistance(s))) <= 4,
  );
  assert(c.metres >= 0 && c.metres <= 150);
  stations.add(c.bend.apex);
}
assert.equal(stations.size, corners.length);
for (const weather of [0, 1, 2]) {
  const rr = race();
  rr.group.splice(1);
  rr.weather = weather;
  Object.assign(rr.p, { s: 25515, x: 0, v: 14 });
  const phases = new Set();
  while (rr.p.s < 25680 && rr.time < 65) {
    rr.tick(0.05);
    const cue = turnGuide(rr);
    if (cue) phases.add(cue.phase);
    if (cue?.phase === "Braking") assert(rr.braking > 0.15);
  }
  assert(phases.has("Braking") && phases.has("Apex"));
  assert.equal(turnGuide(rr), null);
  console.log(weather, [...phases]);
}
console.log(stations.size, "bends checked");
