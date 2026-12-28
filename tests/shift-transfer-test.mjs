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
  autoGear(r, 9, 1 / 60);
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
