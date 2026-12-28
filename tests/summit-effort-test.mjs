import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { summitEffort } from "../summit-effort.js";
import { pursuitTracker } from "../pursuit.js";
const old = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = old;
const { finishPower } = (
  await WebAssembly.instantiate(fs.readFileSync("physics.wasm"))
).instance.exports;
function setup(power, reserve = 0.33, lead = -3.4) {
  const r = race();
  for (const q of r.group) Object.assign(q, { s: 64000 - q.id * 4, v: 5 });
  const c = r.group[8];
  Object.assign(r.p, { s: 64820, x: 0 });
  Object.assign(c, { s: 64820 + lead, x: 0.3, reserve });
  r.power = power;
  r.time = 9500;
  return { r, c };
}
for (const hz of [8, 20, 60, 120]) {
  const result = [];
  for (const power of [340, 610]) {
    const { r, c } = setup(power);
    let reacted = false,
      previous = 0;
    for (let i = 0; i < hz * 14 && c.kickAt === null; i++) {
      previous = c.watts ?? 0;
      r.tick(1 / hz);
      if (c.chasing && c.markId === 0) reacted = true;
      if (Math.abs(c.s - r.p.s) < 1.8) assert(Math.abs(c.x - r.p.x) > 0.6);
    }
    assert(c.kickAt > 9500);
    assert(c.watts >= previous - 5);
    assert.equal(reacted, power === 610);
    result.push(c.kickAt - 9500);
    const restored = race(JSON.parse(r.checkpoint()));
    const resumed = restored.group.find((q) => q.id === 8);
    for (let i = 0; i < hz * 2; i++) {
      r.tick(1 / hz);
      restored.tick(1 / hz);
      for (const k of ["kickAt", "s", "watts", "reserve"])
        assert.equal(c[k], resumed[k]);
    }
    assert(c.reserve < 0.33 && c.watts > 580 && c.watts <= 668);
    assert.equal(r.power, power);
  }
  assert(result[0] > result[1] + 3);
  console.log(hz, result);
}
for (const [blocked, unsafe] of [
  [true, false],
  [false, true],
]) {
  const q = setup(390).c;
  q.s = 64921;
  assert.equal(
    summitEffort(q, 100, 355, 0.25, blocked, unsafe, finishPower),
    355,
  );
  assert.equal(q.kickAt, null);
}
const spent = setup(340, 0.01).c;
spent.s = 64980;
assert(summitEffort(spent, 100, 355, 0, false, false, finishPower) < 400);
assert.equal(spent.kickAt, null);
const { r, c } = setup(365, 0.5, 8);
c.s = 64882;
r.p.s = 64874;
for (let i = 0; i < 24; i++) r.tick(0.05);
assert(c.attacking);
assert.equal(pursuitTracker()(r, r.bridgeTarget()).label, "Sprint");
r.action("KeyA", 8);
assert.equal(r.bridgeId, 8);
const saved = JSON.parse(r.checkpoint());
for (const q of saved.riders) {
  delete q.kickAt;
  delete q.kickFrom;
}
const legacy = race(saved);
legacy.tick(0.05);
assert(
  legacy.group.every((q) => Number.isFinite(q.s) && Number.isFinite(q.watts)),
);
console.log(
  "Traffic, bend safety, low reserve, Cover, marker and old saves passed",
);
