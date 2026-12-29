import { descentPractice } from "../descent-practice.js";
import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
const old = global.fetch;
global.fetch = fetchAsset;
const { race, ridingBend, roadBend, bendLimit, roadGrip, roadDistance, stationAfter } =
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

// A previous bend used to trigger a second, premature warning 146 m
// from Peyragudes. At constant speed each manual approach counts down
// only once, even with a different surface or line through the corner.
r.direct = true;
function warningDistance(v, weather, x = 0) {
  const phases = new Set();
  let first = 0, remaining = 4;
  for (let d = 149; d > 4; d--) {
    const c = cue(stationAfter(16730, -d), v, x, weather);
    const count = c.phase === "Brake" ? 0 : c.countdown || 4;
    assert(count <= remaining);
    remaining = count;
    phases.add(count);
    if (!count && !first) first = d;
  }
  assert.equal(phases.size, 5);
  return first;
}
const dry = warningDistance(15, 0);
const wet = warningDistance(15, 1);
const snow = warningDistance(15, 2);
assert(dry > 35 && dry < 55 && dry < wet && wet < snow);
assert(warningDistance(12, 0) < dry && warningDistance(20, 0) > dry);
assert(warningDistance(15, 0, -2) < warningDistance(15, 0, 2));
r.countdown = 2;
assert.equal(cue(16615, 16.5).countdown, 0);
r.countdown = 0;
assert.equal(cue(16615, 16.5).countdown, 3);
assert(cue(16700, 6).atTarget);
assert(!cue(16700, 25.2 / 3.6).atTarget);
assert(!cue(16700, 12).atTarget);
assert.equal(cue(16700, 6).phase, "Hairpin");
r.braking = 2;
assert.equal(cue(16700, 12).phase, "Braking");
assert.equal(cue(16700, 12).countdown, 0);
// Only advise a stronger squeeze if a held partial input is insufficient.
r.brake = 0.25;
assert.equal(cue(16700, 15).phase, "Brake harder");
assert.equal(cue(16700, 6).phase, "Braking");
assert.equal(cue(16615, 15).phase, "Braking");
assert.equal(cue(stationAfter(16730, -7), 15).phase, "Braking");
assert.equal(cue(16730, 15).phase, "Apex");
r.followId = 9;
assert.equal(cue(16700, 15).phase, "Braking");
r.followId = null;
r.brake = 1;
assert.equal(cue(16700, 15).phase, "Braking");
console.log("Manual warning distance at 54 km/h", { dry, wet, snow });

// Replay with a 650 ms reaction and 160 ms between screen updates. A
// test-only steering input holds the lane to isolate braking distance.
for (const feather of [false, true]) for (const weather of [0, 1, 2]) {
  const sim = race();
  sim.weather = weather;
  descentPractice(sim);
  const bike = sim.p;
  sim.group.splice(0, sim.group.length, bike);
  const force = 4.5 * roadGrip(weather) ** 2;
  let react = Infinity, target = 0, entry = 0, refresh = 0;
  for (let i = 0; i < 900; i++) {
    if (sim.time >= refresh) {
      refresh += 0.16;
      const guide = turnGuide(sim);
      if (feather && guide.countdown === 1) sim.brake = 0.25;
      if (guide.phase === (feather ? "Brake harder" : "Brake") && react === Infinity) {
        react = sim.time + 0.65;
        target = guide.speed / 3.6;
        entry = guide.bend.start;
      }
    }
    if (sim.time >= react) sim.brake = 1;
    else if (!sim.brake) assert.equal(sim.braking, 0);
    else assert.equal(sim.brake, 0.25);
    const turn = ridingBend(bike.s, bike.x) * bike.v ** 2;
    sim.pointerSteer = sim.steer = Math.max(
      -1, Math.min(1, (-turn - 2 * bike.x - 2 * bike.crossSpeed) / force),
    );
    sim.tick(1 / 60);
    assert.equal(sim.vergeSide, 0);
    if (bike.v <= target) break;
  }
  assert(bike.v <= target && bike.s < entry, "Reach target before turn-in");
  assert(roadDistance(entry) - roadDistance(bike.s) < 10);
}
