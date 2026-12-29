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

// Place the loaded midpoint near a dead centre or a downstroke. The
// rider starts with stationary pedals and catches the wheel mid-step.
function exitPush(phase, hz, initial = 0, duration = 0.125) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim.p, {
    s: 14400, v: 7, phase, watts: 0, pedalPower: 0, rpm: 0,
    coastOmega: initial, drive: 0, frameLoad: 0,
  });
  sim.power = 640;
  for (let i = 0; i < hz * duration; i++) sim.tick(1 / hz);
  return sim;
}
const dead = exitPush(-0.64, 8);
const loaded = exitPush(pi / 2 - 0.64, 8);
assert(loaded.stats.pedalling > 0 && loaded.stats.pedalling < 0.05);
assert(loaded.p.v > dead.p.v);
assert.equal(loaded.stats.work, dead.stats.work);
assert.equal(loaded.p.reserve, dead.p.reserve);
assert.equal(loaded.p.v, exitPush(1.5 * pi - 0.64, 8).p.v);

// Re-engaging during a backwards foot change can leave most of the
// second 8 Hz step loaded. Compare all starting angles to small steps.
let worst = 0;
for (let i = 0; i < 12; i++) {
  const phase = i * pi / 12;
  const reference = exitPush(phase, 240, -6, 0.25).p.v;
  for (const hz of [8, 24, 60, 144]) {
    const speed = exitPush(phase, hz, -6, 0.25).p.v;
    worst = Math.max(worst, Math.abs(speed - reference));
  }
}
console.log("First push speed error against 240 Hz (m/s)", worst);
assert(worst < 0.002);
