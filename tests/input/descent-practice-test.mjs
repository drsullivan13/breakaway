import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { raceInputs } from "../../src/input/race-controls.js";
import { hairpinBrake, hairpinKeys } from "../helpers/descent-scenario.mjs";
import { descentPractice, descentResult } from "../../src/practice/descent-practice.js";
const { race, at, direction, roadDistance } = await import("../../src/race.js");
const { turnGuide } = await import("../../src/ui/turn-guide.js");
for (const control of ["steer", "brake", "lineTarget"]) {
  const r = descentPractice(race());
  r.action("KeyW");
  assert.equal(r.followId, 13);
  r[control] = 1;
  r.tick(0.05);
  assert.equal(r.followId, null);
}
// Save the hand position mid-correction. Selecting Wheel must switch
// the fork back to the assisted line even if the prior load was nonzero.
const correction = descentPractice(race());
correction.steer = -1;
correction.tick(1 / 48);
assert(correction.p.steerLoad > 0);
const restored = race(JSON.parse(correction.checkpoint()));
assert.equal(restored.p.steerLoad, correction.p.steerLoad);
restored.action("KeyW");
restored.tick(1 / 48);
assert.equal(restored.followId, 13);
assert.equal(restored.p.steerLoad, undefined);

for (const hz of [10, 30]) {
  let last = 0;
  for (const weather of [0, 1, 2]) {
    const r = race();
    r.weather = weather;
    descentPractice(r);
    assert.equal(r.followId, null);
    r.action("KeyW");
    const entry = r.p.v;
    assert.equal(r.group[6], r.p);
    assert.equal(r.group.length, 176);
    assert.equal(r.followId, 13);
    assert.equal(r.group[5].id, r.followId);
    assert.equal(turnGuide(r).bend.hairpin, true);
    for (const a of r.group)
      for (const b of r.group)
        if (a.id < b.id)
          assert(Math.abs(a.s - b.s) > 2.05 || Math.abs(a.x - b.x) > 0.65);
    let driving = 0,
      apex = Infinity,
      exitSpeed = 0;
    while (!r.p.finish && r.time < 60) {
      r.tick(1 / hz);
      if (r.p.s >= 16720 && r.p.s <= 16745) apex = Math.min(apex, r.p.v);
      if (r.p.s > 16745 && r.p.watts > 10) driving += 1 / hz;
      if (r.p.s <= 16860) exitSpeed = r.p.v;
      assert(r.p.watts <= r.power);
    }
    assert.equal(r.followId, 13);
    assert(apex < entry && exitSpeed > apex);
    assert(driving > 3, "Pedal to follow the accelerating wheel");
    if (!weather) {
      assert(entry * 3.6 > 58 && r.practicePeak * 3.6 > 60);
      assert(exitSpeed * 3.6 > 46);
    }
    assert.equal(r.p.s, r.practiceEnd);
    assert.equal(r.time, r.p.finish);
    assert(r.time > last);
    last = r.time;
    assert(r.practicePeak >= r.p.v);
    assert.match(descentResult(r), /Exit speed.*km\/h/);
    const result = descentResult(r);
    r.tick(0.1);
    assert.equal(result, descentResult(r));
    console.log({ hz, weather, time: last, rank: r.rank });
  }
}

// Default controls leave the turning decision to the rider. The same
// no-input run used to follow #14 through the whole hairpin.
for (const hz of [10, 30, 60]) {
  const r = descentPractice(race());
  const p = r.p;
  for (let i = 0; i < 8 * hz; i++) r.tick(1 / hz);
  assert.equal(r.vergeSide, 1);
  assert(p.s < 16720 && p.v < 1);
  const edge = p.x;
  r.steer = -1;
  for (let i = 0; i < hz; i++) r.tick(1 / hz);
  assert(p.x < edge - 0.1 && r.vergeSide === 0);
  assert(p.v > 1);
}

// Both keyboard and thumb steering leave the braking point to the rider.
for (const practice of [false, true]) {
  for (const pointerSteer of [null, 0]) {
    const r = practice ? descentPractice(race()) : race();
    r.direct = true;
    r.pointerSteer = pointerSteer;
    r.group.splice(0, r.group.length, r.p);
    Object.assign(r.p, { s: 16695, x: 0, v: 16 });
    assert.equal(turnGuide(r).phase, "Brake");
    r.tick(1 / 48);
    assert.equal(r.braking, 0);
    r.brake = 1;
    for (let i = 0; i < 12; i++) r.tick(1 / 48);
    assert(r.braking > 3 && r.p.v < 16);
  }
}

// Check the actual starting pack too. Traffic must leave the approach clear.
const open = descentPractice(race());
for (let frame = 0; frame < 120; frame++) {
  open.steer = hairpinKeys[frame] ?? open.steer;
  open.tick(1 / 48);
  open.tick(1 / 48);
  assert.equal(open.braking, 0);
}
assert(open.p.v > 17);

// Reproduce a series of actual digital key holds at 48 physics steps/s.
const manual = descentPractice(race());
assert(
  Math.abs(roadDistance(manual.practiceEnd) - roadDistance(manual.p.s) - 300) <
    1e-6,
);
function world({ s, x }) {
  const yaw = direction(s);
  return [at(s, 0) + x * Math.cos(yaw), at(s), at(s, 1) - x * Math.sin(yaw)];
}
let previous = world(manual.p),
  travelled = 0,
  indicated = 0;
for (let frame = 0; frame < 246; frame++) {
  manual.brake = hairpinBrake[frame] ?? manual.brake;
  manual.steer = hairpinKeys[frame] ?? manual.steer;
  for (let i = 0; i < 2; i++) {
    const before = manual.p.v;
    manual.tick(1 / 48);
    const current = world(manual.p);
    travelled += Math.hypot(...current.map((x, k) => x - previous[k]));
    indicated += (before + manual.p.v) / 96;
    previous = current;
  }
  if (frame % 24 === 23) {
    assert(
      Math.abs(travelled - indicated) < 0.05,
      "Speedometer must match 3D travel",
    );
    travelled = indicated = 0;
  }
  assert.equal(manual.vergeSide, 0);
  assert.equal(manual.followId, null);
  if (frame === 119) assert(manual.p.v < 8);
  if (frame === 240) assert(manual.p.bank < -0.25);
}
assert(manual.p.s > 16760);

// A held drag uses the same bars as the keyboard. Centring the thumb
// cannot lock the bike to the bend, and excess speed sends it wide.
for (const braking of [false, true]) {
  const touch = descentPractice(race());
  const inputs = raceInputs();
  let pressure = 0;
  touch.pointerSteer = 0;
  for (let frame = 0; frame < 246 && !touch.vergeSide; frame++) {
    touch.pointerSteer = hairpinKeys[frame] ?? touch.pointerSteer;
    if (braking) pressure = hairpinBrake[frame] ?? pressure;
    for (let i = 0; i < 2; i++) inputs.firstStep(touch, 1 / 48, pressure);
  }
  if (braking) {
    assert.equal(touch.vergeSide, 0);
    assert.equal(touch.p.s, manual.p.s);
    assert.equal(touch.p.x, manual.p.x);
  } else {
    assert.equal(touch.vergeSide, -1);
    assert(touch.p.s < 16745);
  }
}

// Effort releases both the tuck and any chosen wheel.
const faster = descentPractice(race()),
  steady = descentPractice(race());
faster.action("KeyW");
faster.tuck = true;
faster.action("ArrowUp");
assert.equal(faster.followId, null);
assert(!faster.tuck);
for (let i = 0; i < 60; i++) {
  faster.power = Math.min(720, faster.power + 360 / 60);
  faster.tick(1 / 60);
  steady.tick(1 / 60);
}
assert(faster.p.v > steady.p.v && faster.p.s > steady.p.s);
console.log(
  "Unassisted steering, verge recovery, hairpin lean and acceleration passed",
);

// Isolate steering from traffic on a straight and in the Peyragudes bend.
function solo(s, steer, power) {
  const sim = race();
  sim.group.splice(0, sim.group.length, sim.p);
  Object.assign(sim, { direct: true, steer, power, followId: null });
  Object.assign(sim.p, { s, v: 10, x: 0 });
  return sim;
}
for (const hz of [12, 30, 60, 120]) {
  for (const steer of [-1, 1]) {
    const sim = solo(10000, steer, 300);
    let bank = 0;
    for (let i = 0; i < hz; i++) {
      sim.tick(1 / hz);
      bank = Math.max(bank, -steer * sim.p.bank);
      assert(sim.p.watts > 299 && sim.p.rpm > 0);
    }
    assert(bank > 0.21 && bank < 0.28);
    const coast = solo(10000, steer, 0);
    // A short correction turns the fork but leaves both feet braced.
    // Hold the same input longer to load the outside foot.
    const phase = steer * Math.PI / 2;
    Object.assign(coast.p, { phase, rpm: 0, v: 16 });
    coast.tick(1 / 12);
    assert(Math.abs(coast.p.bank) < 0.15);
    assert.equal(coast.p.coastSide, 0);
    assert.equal(coast.p.phase, phase);
    const tap = race(JSON.parse(coast.checkpoint()));
    tap.steer = 0;
    for (let i = 0; i < hz / 2; i++) {
      tap.tick(1 / hz);
      assert.equal(tap.p.phase, phase);
      coast.tick(1 / hz);
    }
    assert.equal(coast.p.coastSide, -steer);
    assert(Math.cos(coast.p.phase) * steer < -0.99);
  }
  const upright = solo(16723, 0, 0);
  const turning = solo(16723, 1, 300);
  for (let i = 0; i < hz * 0.75; i++) {
    upright.tick(1 / hz);
    turning.tick(1 / hz);
    assert.equal(upright.p.coastSide, 0);
  }
  assert(Math.abs(Math.cos(upright.p.phase)) < 1e-6);
  assert(turning.p.bank < -0.45 && turning.p.watts === 0);
  assert(Math.cos(turning.p.phase) < -0.99);
}
console.log("Direct power, coasting corrections and level coasting passed");

// A steering reversal turns the bars first. Do not swap the loaded foot
// until the previous lean has relaxed.
for (const steer of [-1, 1]) {
  const sim = solo(10000, steer, 0);
  for (let i = 0; i < 20; i++) sim.tick(1 / 60);
  sim.steer = -steer;
  const p = sim.p;
  for (let i = 0; i < 2; i++) sim.tick(1 / 60);
  assert(p.steerLoad * steer > 1.55 && p.bank * steer < -0.16);
  assert.equal(p.coastSide, -steer);
  for (let i = 0; i < 6; i++) sim.tick(1 / 60);
  assert.equal(p.coastSide, steer);
}

// All changes in this replay land on quarter seconds. Keep other riders
// out of the comparison so wheel contact cannot alter the chosen line.
function soloLine(hz) {
  const r = descentPractice(race());
  r.group.splice(0, r.group.length, r.p);
  const line = [];
  for (let i = 0; i < 246; i += 6) {
    r.steer = hairpinKeys[i] ?? r.steer;
    r.brake = hairpinBrake[i] ?? r.brake;
    for (let j = 0; j < hz / 4; j++) r.tick(1 / hz);
    line.push(r.p.x);
    assert.equal(r.vergeSide, 0);
  }
  return line;
}
const referenceLine = soloLine(480);
for (const hz of [24, 48, 60, 72, 120, 144]) {
  const line = soloLine(hz);
  const error = Math.max(...line.map((x, i) => Math.abs(x - referenceLine[i])));
  assert(error < (hz < 48 ? 0.026 : hz < 120 ? 0.019 : 0.007), hz + " Hz drift " + error);
}
