import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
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
  r.tick(dt);
  assert(Math.abs(p.watts - strokeRise(0, dt) * 0.5) < 1e-8);
  assert(p.pedalPower > p.watts && p.pedalPower < 640);
  const resumed = race(JSON.parse(r.checkpoint()));
  resumed.group.splice(1);
  for (let i = 1; i < hz; i++) {
    const prev = p.watts;
    r.tick(dt);
    resumed.tick(dt);
    assert(p.watts >= prev && p.watts <= 640);
    for (const k of ["watts", "v", "phase", "pedalPower", "reserve"])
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
// Compare one second of hard pedalling after a coast. At normal
// display rates the residual includes automatic gear selection.
const normal = results.filter((r) => r.hz >= 30);
const spread = (rows, key) =>
  Math.max(...rows.map((r) => r[key])) - Math.min(...rows.map((r) => r[key]));
assert(spread(normal, "joules") < 6);
assert(spread(normal, "speed") < 0.01);
assert(spread(results, "speed") < 0.04);
