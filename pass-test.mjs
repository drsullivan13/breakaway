import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
import { scenario } from "./pass-scenario.mjs";
const { race, shoulder } = await import("./race.js");
for (const [left, right] of [
  [false, false],
  [true, false],
  [false, true],
  [true, true],
]) {
  const r = scenario(race, left, right),
    a = r.group[8],
    b = r.group[9];
  r.tick(0.05);
  console.log(left, right, a.passId, a.passSide);
  assert.equal(a.passId, left && right ? -1 : 9);
  if (left && right) {
    assert.equal(a.crossSpeed, 0);
    continue;
  }
  if (left || right) assert.equal(a.passSide, left ? 1 : -1);
  const resumed = race(JSON.parse(r.checkpoint()));
  assert.equal(resumed.group[8].passId, b.id);
  assert.equal(resumed.group[8].passSide, a.passSide);
  let side = a.passSide;
  for (let i = 0; i < 100; i++) {
    r.tick(0.05);

    if (Math.abs(a.s - b.s) < 1.8) assert((a.x - b.x) * side > 0.6);
  }
  assert(a.s > b.s);
}
// Check outside-inside-outside through a descending right hairpin.
const solo = race(),
  rider = solo.group[8];
solo.group.splice(0, 176, rider);
Object.assign(rider, { s: 16617, v: 14, x: 0 });
const points = [16696, 16737, 16798],
  samples = [];
for (let i = 0; i < 500 && points.length; i++) {
  solo.tick(0.05);
  assert(Math.abs(rider.x) < shoulder(rider.s) - 0.6);
  if (rider.s >= points[0]) {
    samples.push([rider.x, rider.v]);
    points.shift();
  }
}
assert.equal(samples.length, 3);
const [entry, apex, exit] = samples;
assert(entry[0] < -0.7 && apex[0] > 0.9 && exit[0] < -0.6);
assert(entry[1] > apex[1] && exit[1] > apex[1]);
// The same bend must leave an unsteered player's line alone.
const player = race();
player.group.splice(1);
Object.assign(player.p, { s: 16617, v: 14, x: 0.23 });
for (let i = 0; i < 400; i++) player.tick(0.05);
assert.equal(player.p.x, 0.23);
console.log("Corner entry, apex, exit and manual steering passed");
for (const fps of [10, 30, 60, 90, 120, 144]) {
  const r = race();
  r.group.splice(1);
  r.p.x = 0;
  r.steer = 1;
  r.tick(1 / fps);
  r.steer = 0;
  for (let i = 0; i < fps; i++) r.tick(1 / fps);
  assert(r.p.x > 0.07 && r.p.x < 0.15, "unreliable steering tap at " + fps);
  assert.equal(r.p.crossSpeed, 0);
}
console.log("Single-frame steering tap passed at 10 to 144 Hz");
// Previously saved races did not persist line-change state.
const old = JSON.parse(race().checkpoint());
for (const q of old.riders) {
  for (const key of ["crossSpeed", "bank", "passId", "passUntil", "passSide"])
    delete q[key];
}
const restored = race(old);
restored.tick(1 / 60);
assert(
  restored.group.every((q) => Number.isFinite(q.x) && Number.isFinite(q.bank)),
);
console.log("Legacy saves acquire valid steering state");
