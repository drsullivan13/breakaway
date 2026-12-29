import assert from "node:assert/strict";
import "../../tools/node-stage.mjs";
import { balance, stopStance } from "../../src/render/riders/cycling-motion.js";
import { pedalStroke, legBuffer } from "../../src/render/riders/rider-leg.js";
import { cyclingShoe } from "../../src/render/riders/cycling-shoe.js";

const pose = (r) => balance(r, 0, 0, 1, 0);
const leg = legBuffer();
const shoe = cyclingShoe(false, false).attributes.position;
let min = Infinity,
  max = -Infinity;
for (let angle = 0; angle < 360; angle++) {
  const r = { id: 0, v: 0, drive: 0, phase: (angle * Math.PI) / 180 };
  for (let i = 0; i < 41; i++) {
    stopStance(r, 0, 1 / 120);
    const b = pose(r);
    for (const side of [-1, 1]) {
      pedalStroke(r.phase, side, b.lift, b.shift, b.sway, b.kneeOpen, b, leg);
      assert(Math.abs(leg.hip.distanceTo(leg.knee) - 0.449) < 1e-7);
      assert(Math.abs(leg.ankle.distanceTo(leg.knee) - 0.439) < 1e-7);
      if (side !== b.support) {
        assert.equal(leg.shoe, leg.pedal);
        continue;
      }
      assert.equal(leg.shoe, leg.detached);
      if (i < 40) continue;
      assert.equal(b.free, 1);
      // Transform every shoe vertex by the ankle pitch and bike roll.
      let bottom = Infinity;
      for (let j = 0; j < shoe.count; j++) {
        const y =
          leg.shoe.y +
          shoe.getY(j) * Math.cos(leg.pitch) -
          shoe.getZ(j) * Math.sin(leg.pitch);
        const x = leg.shoe.x + shoe.getX(j);
        bottom = Math.min(bottom, x * Math.sin(b.rock) + y * Math.cos(b.rock));
      }
      min = Math.min(min, bottom);
      max = Math.max(max, bottom);
    }
  }
}
console.log("Planted toe clearance on the local road plane", { min, max });
assert(min > -0.004 && max < 0.004);

// Interrupt the start while the grid foot is still travelling back.
// A sideways shuffle in traffic can include a little forward roll.
const starter = { id: 1, s: 0.3, gridOrigin: 0, support: -1, phase: 0, v: 0 };
const released = pose(starter).free;
stopStance(starter, 0, 1 / 60);
assert(pose(starter).free > released && starter.stopFoot < 0);
starter.v = 0.05;
for (let i = 0; i < 60; i++) stopStance(starter, 0.05 / 60, 1 / 60, true);
assert.equal(starter.stopFoot, -1);
stopStance(starter, 0.8, 1);
assert.equal(pose(starter).free, 0);

const { race } = await import("../../src/race.js");
for (const hz of [8, 30, 60, 144]) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim.p, { s: 16660, v: 8, x: 0 });
  sim.brake = 1;
  sim.power = 320;
  for (let i = 0; i < 4 * hz && !sim.p.stopFoot; i++) sim.tick(1 / hz);
  assert.equal(sim.p.v, 0);
  const progress = sim.p.stopFoot;
  assert(Math.abs(progress) > 0 && Math.abs(progress) < 1);
  const saved = JSON.parse(sim.checkpoint());
  const copy = race(saved);
  assert.equal(copy.p.stopFoot, progress);
  delete saved.riders[0].stopFoot;
  assert.equal(race(saved).p.stopFoot, 0);
  const at = sim.p.s;
  for (let i = 0; i < hz; i++) sim.tick(1 / hz);
  assert.equal(sim.p.s, at);
  assert.equal(pose(sim.p).free, 1);
  const side = pose(sim.p).support;
  for (const distance of [0.16, 1]) {
    sim.brake = 0;
    const start = sim.p.s;
    let last = 1;
    for (let i = 0; i < hz * 3 && sim.p.s - start < distance; i++) {
      sim.tick(1 / hz);
      const b = pose(sim.p);
      assert(b.free <= last);
      if (b.free > 0) assert.equal(b.support, side);
      last = b.free;
    }
    if (distance === 1) assert.equal(last, 0);
    else {
      assert(last > 0 && last < 1);
      sim.brake = 1;
      for (let i = 0; i < hz * 2; i++) sim.tick(1 / hz);
      assert.equal(sim.p.stopFoot, side);
    }
  }
}
console.log("Stop, checkpoint, interrupted restart and clip-in passed");
