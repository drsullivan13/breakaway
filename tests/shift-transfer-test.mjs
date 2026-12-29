import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { autoGear, gears, wheelRadius } from "../gearing.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const {
  instance: {
    exports: { shiftTransfer },
  },
} = await WebAssembly.instantiate(fs.readFileSync("physics.wasm"));

function select(from, to, watts = 400, rpm = 85) {
  const r = {
    id: 0,
    gear: from,
    v:
      wheelRadius *
      9 *
      gears[to].ratio *
      (from === undefined ? 1 : from < to ? 1.04 : 0.96),
    watts,
    rpm,
  };
  autoGear(r, 9);
  assert.equal(r.gear, to);
  return r;
}
function loss(r, hz) {
  const dt = 1 / hz;
  let missed = 0;
  for (let t = 0; t < 0.5; t += dt) {
    const factor = shiftTransfer(
      r.shiftDuration,
      r.shiftDuration - t,
      r.shiftDepth,
      dt,
    );
    assert(factor <= 1 && factor >= 1 - r.shiftDepth);
    missed += dt * r.watts * (1 - factor);
  }
  return missed;
}
assert.equal(select(undefined, 5).shiftRemaining, undefined);
assert.equal(select(3, 5, 400, 0).shiftRemaining, undefined);
assert.equal(select(5, 4, 0).shiftRemaining, undefined);
for (let i = 0; i < gears.length; i++) {
  for (let j = 0; j < gears.length; j++) {
    if (i === j) continue;
    const r = select(i, j);
    for (const hz of [8, 20, 30, 60, 120, 144]) {
      assert(
        Math.abs(
          loss(r, hz) - (2 / 3) * r.shiftDuration * r.shiftDepth * r.watts,
        ) < 1e-8,
      );
    }
  }
}
const rear = select(4, 5),
  ring = select(6, 7);
assert(loss(ring, 60) > loss(rear, 60));
assert(select(4, 5, 650).shiftDepth > rear.shiftDepth);
assert(select(4, 5, 400, 62).shiftDepth > rear.shiftDepth);
console.log({ rearJ: loss(rear, 60), ringJ: loss(ring, 60) });

// Begin an actual change under power. Compare two otherwise identical
// runs with and without the temporary reduction in transfer.
const run = race();
run.group.splice(1);
Object.assign(run.p, {
  s: 14400,
  v: 6,
  x: 0,
  gear: 1,
  phase: 2,
  rpm: 100,
  watts: 410,
  pedalPower: 410,
});
run.power = 410;
run.tick(1 / 60);
assert(run.p.shiftRemaining > 0);
run.tick(1 / 60);
function restore() {
  const r = race(JSON.parse(run.checkpoint()));
  r.group.splice(1);
  return r;
}
const control = restore(),
  saved = restore(),
  coast = restore(),
  brake = restore();
control.p.shiftRemaining = 0;
coast.power = 0;
brake.brake = true;
for (const r of [coast, brake]) {
  r.tick(1 / 60);
  assert.equal(r.p.shiftRemaining, 0);
  assert.equal(r.p.watts, 0);
}
for (let i = 0; i < 20; i++) {
  for (const r of [run, control, saved]) r.tick(1 / 60);
  for (const key of [
    "phase",
    "v",
    "s",
    "gear",
    "shiftRemaining",
    "shiftDepth",
    "shiftDuration",
  ])
    assert.equal(run.p[key], saved.p[key]);
  assert.equal(run.stats.work, control.stats.work);
  assert.equal(run.p.reserve, control.p.reserve);
}
assert.equal(run.p.shiftRemaining, 0);
assert(run.p.v < control.p.v);
console.log({ shifted: run.p.v, uninterrupted: control.p.v });

// The first stroke of a sprint must use the selected sprocket for both
// force and crank travel. Compare to the same dip on a preselected gear.
for (const hz of [8, 30, 60, 144]) {
  const dt = 1 / hz;
  for (const [from, to, speed] of [[5, 6, 9], [8, 7, 9], [9, 7, 9], [6, 8, 10.5]]) {
    function sprint(gear) {
      const sim = race();
      sim.group.splice(1);
      Object.assign(sim.p, {
        s: 28205, x: 0, v: speed, gear, phase: 1, drive: 1,
        watts: 320, pedalPower: 320,
        // Match entry cadence so the rider ramps torque identically.
        rpm: speed * 30 / (Math.PI * wheelRadius * gears[from].ratio),
      });
      sim.power = 720;
      return sim;
    }
    const shift = sprint(from);
    shift.tick(dt);
    const p = shift.p;
    assert.equal(p.gear, to);
    assert.equal(p.shifts, 1);
    assert.equal(p.shiftRemaining, Math.max(0, p.shiftDuration - dt));
    const reference = sprint(p.gear), clear = sprint(p.gear);
    Object.assign(reference.p, {
      shiftDuration: p.shiftDuration, shiftRemaining: p.shiftDuration,
      shiftDepth: p.shiftDepth,
    });
    reference.tick(dt);
    clear.tick(dt);
    for (const key of ["v", "phase", "rpm", "shiftRemaining"])
      assert.equal(p[key], reference.p[key], key);
    assert(p.v < clear.p.v);
    assert.equal(shift.stats.work, clear.stats.work);
  }
}
