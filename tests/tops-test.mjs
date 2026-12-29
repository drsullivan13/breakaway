import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { balance, brakeHand, grip, topGrip, climbingGrip } from "../cycling-motion.js";
import { bendElbow, feedPose } from "../render/riders/rider-motion.js";
const old = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = old;
let cases = 0,
  maxReach = 0;
for (let id = 0; id < 24; id++) {
  for (let i = 0; i <= 100; i++) {
    const tops = i / 100;
    const r = { id, tops, phase: i * 0.28 + id, watts: 310, v: 6 };
    const size = id ? 0.955 + ((id * 11) % 10) * 0.01 : 1;
    const breadth = id ? 0.925 + ((id * 37) % 15) * 0.01 : 1;
    const b = balance(r, 0, 0, size, i * 0.025);
    let anchored = 0;
    for (const side of [-1, 1]) {
      const h = grip(new Vector3(), side, -tops);
      const v = topGrip(side, tops);
      if (v === 0 || v === 1) anchored++;
      if (v === 1)
        assert(h.distanceTo(new Vector3(0.117 * side, 0.93, -0.528)) < 0.018);
      const w = 0.175 * side * breadth;
      const shoulder = new Vector3(
        b.sx + w * b.rightX,
        b.sy + w * b.rightY,
        b.sz + w * b.rightZ,
      );
      const elbow = new Vector3();
      bendElbow(shoulder, h, side, elbow);
      maxReach = Math.max(maxReach, h.distanceTo(shoulder));
      assert(Math.abs(elbow.distanceTo(h) - 0.315) < 1e-7);
      assert(Math.abs(elbow.distanceTo(shoulder) - 0.304) < 1e-7);
      cases++;
    }
    assert(anchored >= 1);
  }
}
console.log({ cases, maxReach });
const sim = race();
for (const q of sim.group) {
  q.s = 61300 - q.id * 5;
  q.v = 5.5;
}
sim.p.x = 0;
sim.time = 2800;
sim.power = 315;
for (let i = 0; i < 56; i++) sim.tick(0.05);
assert(sim.p.tops > 0 && sim.p.tops < 0.5);
const saved = JSON.parse(sim.checkpoint());
const resume = () => race(JSON.parse(JSON.stringify(saved)));
const resumed = resume();
for (let i = 0; i < 25; i++) {
  sim.tick(0.05);
  resumed.tick(0.05);
  assert.equal(sim.p.tops, resumed.p.tops);
}
assert.equal(sim.p.tops, 1);
// From the tops, get one hand to a lever in 100 ms, then the other.
// A full squeeze must remain visible at rest, even with an unloaded torso.
for (const hz of [8, 30, 60, 144]) {
  const r = race(JSON.parse(sim.checkpoint()));
  r.brake = 1;
  for (let i = 1; i <= 4 * hz; i++) {
    r.tick(1 / hz);
    const elapsed = i / hz;
    assert(Math.abs(r.p.tops - Math.max(0, 1 - 5 * elapsed)) < 1e-10);
    assert.equal(brakeHand(r.p, r), r.p.lever);
    assert(r.p.lever > 0);
    if (elapsed >= 0.1) assert(topGrip(1, r.p.tops) < 1e-12);
  }
  assert.equal(r.p.v, 0);
  assert.equal(r.p.brakeLoad, 0);
  assert(brakeHand(r.p, r) > 0.999);
  r.brake = 0;
  for (let i = 0; i < hz / 2; i++) r.tick(1 / hz);
  assert.equal(brakeHand(r.p, r), 0);
}
for (const key of ["KeyF", "KeyD"])
  for (const full of [true, false]) {
    const r = full ? race(JSON.parse(sim.checkpoint())) : resume();
    r.food = r.water = 0.4;
    r.action(key);
    assert(r.p.feed);
    while (r.p.feed) {
      const pose = feedPose(r.p);
      if (pose.reach > 0) assert.equal(topGrip(-1, r.p.tops), full ? 1 : 0);
      r.tick(0.025);
    }
  }
for (const change of [{ brake: true }, { tuck: true }, { power: 570 }]) {
  const r = race(JSON.parse(sim.checkpoint()));
  Object.assign(r, change);
  if (change.power) {
    // Crank torque builds before the rider reaches the surge threshold.
    r.tick(0.05);
    assert(r.p.watts > sim.p.watts && r.p.watts < 435);
    assert.equal(r.p.stand, 0);
    assert.equal(r.p.tops, 1);
  }
  for (let i = 0; i < 12; i++) {
    r.tick(0.05);
    if (change.power && i === 0) assert(r.p.watts > 435 && r.p.tops < 1);
    if (r.p.tops > 0.5) assert.equal(r.p.stand, 0);
  }
  assert.equal(r.p.tops, 0);
  if (change.power) assert.equal(r.p.stand, 1);
}
for (const dt of [1 / 60, 0.05, 0.125]) {
  const r = { id: 2, v: 6, watts: 290 };
  for (let i = 0; i < 10 / dt; i++) climbingGrip(r, 0.1, false, dt);
  assert.equal(r.tops, 1);
  for (let i = 0; i < 0.4 / dt; i++) climbingGrip(r, 0.1, true, dt);
  assert.equal(r.tops, 0);
}
console.log(
  "Grip transitions, saves, feeding, braking, tuck and standing passed",
);
