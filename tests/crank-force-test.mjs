import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { driveWave, balance } from "../cycling-motion.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const {
  instance: {
    exports: { crankPower },
  },
} = await WebAssembly.instantiate(fs.readFileSync("physics.wasm"));
const pi = Math.PI;
for (const rpm of [50, 65, 80, 95, 115]) {
  for (const stand of [0, 0.4, 1]) {
    for (const step of [1 / 8, 1 / 60, 1 / 144]) {
      const omega = (rpm * pi) / 30;
      const end = (2 * pi) / omega;
      let work = 0;
      for (let t = 0; t < end;) {
        const dt = Math.min(step, end - t);
        const wave = driveWave(0.64 + omega * t, omega * dt, stand);
        work += crankPower(425, rpm, stand, wave) * dt;
        t += dt;
      }
      assert(Math.abs(work - 425 * end) < 1e-8);
    }
  }
}
function peak(stand) {
  let power = -1,
    rock = 0,
    forceAt,
    leanAt;
  for (let d = 0; d < 180; d++) {
    const phase = (d * pi) / 180;
    const output = crankPower(520, 75, stand, driveWave(phase, 0, stand));
    const b = balance(
      { id: 0, stand, drive: 1, v: 6, watts: 520, rpm: 75, phase },
      0,
      0,
      1,
      0,
    );
    if (output > power) {
      forceAt = d;
      power = output;
    }
    if (-b.rock > rock) {
      leanAt = d;
      rock = -b.rock;
    }
  }
  return { forceAt, leanAt, power };
}
const seated = peak(0),
  standing = peak(1);
console.log({ seated, standing });
assert(standing.power > seated.power);
assert(standing.forceAt > seated.forceAt + 10);
assert(Math.abs(standing.forceAt - standing.leanAt) <= 2);
function push(phase, power = 400, brake = false) {
  const r = race();
  r.group.splice(1);
  Object.assign(r.p, {
    s: 14400,
    x: 0,
    v: 6,
    watts: power,
    pedalPower: power,
    phase,
    stand: 0,
    gear: 4,
    drive: 1,
    rpm: 92,
  });
  r.power = power;
  r.brake = brake;
  r.tick(1 / 60);
  return r;
}
const top = push(0),
  down = push(pi / 2),
  right = push(1.5 * pi);
assert(down.p.v > top.p.v && down.p.s > top.p.s);
assert.equal(down.p.v, right.p.v);
assert.equal(down.p.reserve, top.p.reserve);
assert.equal(down.stats.work, top.stats.work);
assert.equal(push(0, 0).p.v, push(pi / 2, 0).p.v);
assert.equal(push(0, 400, true).p.v, push(pi / 2, 400, true).p.v);
console.log("360° work, push timing, symmetry, coasting and braking passed");
