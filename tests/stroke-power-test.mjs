import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { gears, wheelRadius } from "../gearing.js";
import fs from "node:fs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const {
  instance: {
    exports: { strokeRise },
  },
} = await WebAssembly.instantiate(fs.readFileSync("physics.wasm"));
const results = [];
for (const hz of [8, 20, 30, 60, 120, 144]) {
  const r = race(),
    dt = 1 / hz;
  r.group.splice(1);
  const p = r.p;
  Object.assign(p, { s: 14400, v: 7 });
  r.power = 0;
  for (let i = 0; i < hz; i++) r.tick(dt);
  assert.equal(p.watts, 0);
  r.power = 640;
  const work = r.stats.work;
  const entrySpeed = p.v;
  r.tick(dt);
  const rpm = entrySpeed * 30 / (Math.PI * wheelRadius * gears[p.gear].ratio);
  assert(rpm > 80);
  assert(Math.abs(p.watts - strokeRise(rpm, dt) * 0.5) < 1e-8);
  assert(p.pedalPower > p.watts && p.pedalPower < 640);
  const resumed = race(JSON.parse(r.checkpoint()));
  resumed.group.splice(1);
  for (let i = 1; i < hz; i++) {
    const prev = p.watts;
    r.tick(dt);
    resumed.tick(dt);
    assert(p.watts >= prev && p.watts <= 640);
    for (const k of ["watts", "v", "phase", "pedalPower", "reserve", "frameLoad", "barLoad"])
      assert.equal(resumed.p[k], p[k]);
  }
  assert.equal(p.watts, 640);
  results.push({ hz, joules: r.stats.work - work, speed: p.v });
  r.brake = true;
  r.tick(dt);
  assert.equal(p.watts, 0);
  assert.equal(p.pedalPower, 0);
  r.brake = false;
  for (let i = 0; i < hz; i++) {
    r.tick(dt);
    if (r.braking > 0.35) assert.equal(p.watts, 0);
  }
  assert.equal(p.watts, 640);
  const legacy = JSON.parse(r.checkpoint());
  delete legacy.riders[0].pedalPower;
  const copy = race(legacy);
  copy.group.splice(1);
  copy.tick(dt);
  assert.equal(copy.p.watts, 640);
}
console.table(results);
// The same effort after a coast should deliver comparable work even
// when an entire eighth of a second fits inside the first step.
const spread = (key) =>
  Math.max(...results.map((r) => r[key])) - Math.min(...results.map((r) => r[key]));
assert(spread("joules") < 1);
assert(spread("speed") < 0.005);

// The chain is turning but cannot drive the wheel before engagement.
for (const initial of [-6, 0, 4]) {
  const pair = [race(), race()];
  const [coast, push] = pair;
  for (const sim of pair) {
    sim.group.splice(1);
    Object.assign(sim.p, {
      s: 14400, v: 7, phase: 0, watts: 0, pedalPower: 0, rpm: 0,
      coastOmega: initial, drive: 0,
    });
    sim.power = sim === push ? 640 : 0;
  }
  let steps = 0;
  do {
    for (const sim of pair) sim.tick(1 / 120);
    assert(push.p.watts > 0);
    if (!push.p.rpm) {
      assert.equal(coast.p.v, push.p.v);
      assert.equal(push.stats.revolutions, 0);
      assert.equal(push.p.frameLoad, 0);
      assert(push.p.drive > 0);
    }
    assert(++steps < 30);
  } while (!push.p.rpm);
  assert(push.p.v > coast.p.v);
  assert(push.stats.revolutions > 0);
  console.log({ initial, steps });
}
