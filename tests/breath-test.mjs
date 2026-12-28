import assert from "node:assert/strict";
import { advanceBreath, balance } from "../cycling-motion.js";
import { fetchAsset } from "./assets.mjs";

function effort(hz) {
  const r = {};
  for (const [watts, seconds] of [[280, 20], [720, 8], [0, 12]]) {
    r.watts = watts;
    for (let i = 0; i < seconds * hz; i++) {
      advanceBreath(r, 337, 1 / hz);
      assert(r.breathPhase >= 0 && r.breathPhase < 2 * Math.PI);
    }
    if (watts === 720) assert(r.breathLoad > 0.9);
  }
  assert(r.breathLoad > 0.33 && r.breathLoad < 0.37);
  return r;
}
const reference = effort(120);
for (const hz of [8, 30, 60, 144]) {
  const r = effort(hz);
  assert(Math.abs(r.breathLoad - reference.breathLoad) < 1e-10);
  assert(Math.abs(r.breathPhase - reference.breathPhase) < 1e-10);
}

const rider = { id: 0, phase: 1, v: 8, stand: 1, drive: 1, watts: 640 };
function pitch(breathLoad, breathPhase) {
  return balance({ ...rider, breathLoad, breathPhase }, 1, 0, 1, 0).pitch;
}
for (const load of [0, 1]) {
  const swing = pitch(load, Math.PI / 2) - pitch(load, 1.5 * Math.PI);
  assert(Math.abs(swing - (load ? 0.038 : 0.008)) < 1e-12);
}

global.fetch = fetchAsset;
const { race } = await import("../race.js");
const sim = race();
sim.group.splice(1);
sim.p.s = 61300;
sim.power = 640;
for (let i = 0; i < 240; i++) sim.tick(1 / 60);
assert(sim.p.breathLoad > 0.55);
sim.brake = 1;
for (let i = 0; i < 60; i++) sim.tick(1 / 60);
assert.equal(sim.p.watts, 0);
assert(sim.p.breathLoad > 0.5 && sim.p.breathLoad < 0.59);
console.log("Breathing responds to delivered effort and recovers consistently at 8–144 Hz");
