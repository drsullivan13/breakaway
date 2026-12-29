import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { gears, autoGear, spunOut, wheelRadius } from "../../src/sim/gearing.js";
import { advanceCranks } from "../../src/render/riders/cycling-motion.js";
import { layouts, chainPath, cogX, ringX } from "../../src/render/bikes/drivetrain.js";
import { buildBike } from "../../src/render/bikes/player-bike.js";

const tau = 2 * Math.PI;
const near = (a, b, eps = 1e-6) =>
  assert(Math.abs(a - b) < eps, a + " vs " + b);
assert.equal(gears.length, 15);
for (const low of [false, true]) {
  const g = {},
    m = {};
  buildBike(g, m, low);
  const original = g.carbonFrame.attributes.position.array.slice();
  for (const [i, gear] of gears.entries()) {
    const set = layouts[i],
      path = chainPath(low, set);
    near(path.at(-1).distance, 0.0127 * 120);
    near(set[0].x, ringX(gear.front));
    near(set[1].x, cogX(gear.rear));
    near(set[0].r / set[1].r, gear.ratio);
    near(Math.hypot(set[2].y - set[3].y, set[2].z - set[3].z), 0.095);
    const chain = g.driveChain.userData.select(i);
    assert(chain.index.count / 3 < (low ? 400 : 730));
    assert(chain.attributes.position.array.every(Number.isFinite));
    g.carbonFrame.userData.setGear(i);
    const { position, normal } = g.carbonFrame.attributes;
    assert(
      position.array.every(Number.isFinite) &&
        normal.array.every(Number.isFinite),
    );
    assert.notDeepEqual(position.array, original);
    assert.equal(position.updateRanges.length, 1);
    const range = position.updateRanges[0];
    assert.equal(range.start + range.count, position.array.length);
  }
  g.carbonFrame.userData.setGear(undefined);
  assert.deepEqual(g.carbonFrame.attributes.position.array, original);
}
for (const dt of [1 / 120, 1 / 30, 0.125]) {
  const q = { id: 0, phase: 0, watts: 310, v: 0, s: 0 };
  const visited = new Set();
  for (let j = 0; j < 4000; j++) {
    q.v = 2 + 17 * (1 - Math.abs(j / 2000 - 1));
    const before = q.phase,
      links = q.links ?? 0,
      cog = q.cassetteAngle ?? 0;
    advanceCranks(q, dt, 0, 0);
    const gear = gears[q.gear];
    visited.add(q.gear);
    const delta = q.phase - before;
    near(delta * gear.ratio * wheelRadius, q.v * dt);
    near(Math.sin((q.links - links - (delta * gear.front) / tau) * Math.PI), 0);
    near(Math.sin((q.cassetteAngle - cog - delta * gear.ratio) / 2), 0);
    near(q.rpm, (delta * 60) / (tau * dt));
  }
  assert.equal(visited.size, 15);
}
for (let i = 0; i < 14; i++) {
  const r = { id: 0, gear: i };
  for (let j = 0; j < 100; j++) {
    r.v =
      wheelRadius *
      9 *
      Math.sqrt(gears[i].ratio * gears[i + 1].ratio) *
      (1 + 0.02 * Math.sin(j));
    autoGear(r, 9);
    assert.equal(r.gear, i);
  }
}
const hill = { v: 21 };
assert(!spunOut(hill));
hill.v = 23;
assert(spunOut(hill));
hill.v = 21;
assert(spunOut(hill));
hill.v = 19;
assert(!spunOut(hill));
const { race } = await import("../../src/race.js");
// Freewheel after a shift, then resume at cruise or sprint effort.
// Select the intended gear on engagement without extra loaded shifts.
for (const hz of [8, 30, 60, 144]) {
  for (const power of [320, 720]) {
    const sim = race();
    sim.group.splice(1);
    const p = sim.p;
    Object.assign(p, {
      s: 28205, x: 0, v: 9, gear: 10, shiftWait: 0.65,
      rpm: 0, watts: 0, pedalPower: 0, drive: 0,
    });
    sim.power = 0;
    for (let i = 0; i < hz; i++) sim.tick(1 / hz);
    assert.equal(p.shiftWait, 0);
    assert.equal(p.gear, 10);
    assert.equal(p.rpm, 0);
    sim.power = power;
    for (let i = 0; i < hz; i++) {
      sim.tick(1 / hz);
      assert.equal(p.shifts, 1);
      assert(!p.shiftRemaining);
      assert.equal(p.gear, power === 720 ? 6 : 9);
      if (!i) assert(p.watts > 0 && p.watts < power);
    }
  }
}
const a = race();
a.group.splice(1);
for (let i = 0; i < 25; i++) a.tick(0.05);
const save = JSON.parse(a.checkpoint());
const b = race(save);
b.group.splice(1);
const keys = [
  "gear",
  "rpm",
  "links",
  "cassetteAngle",
  "wheelAngle",
  "phase",
  "shiftWait",
  "shifts",
];
for (let i = 0; i < 100; i++) {
  for (const key of keys) assert.equal(a.p[key], b.p[key], key);
  a.tick(0.05);
  b.tick(0.05);
}
for (const k of keys) if (k !== "phase") delete save.riders[0][k];
const old = race(save);
old.group.splice(1);
old.tick(0.05);
assert(Number.isFinite(old.p.links) && gears[old.p.gear]);
old.p.v = 24;
const food = old.food;
old.tick(0.05);
assert.equal(old.p.watts, 0);
assert.equal(old.p.rpm, 0);
assert.equal(old.food, food);
console.log(
  "15 gears, chain length, cage alignment, cadence, shift stability, coasting and checkpoint tests passed",
);
