import assert from "node:assert/strict";
import { advanceCranks, balance } from "../cycling-motion.js";
const rider = { id: 0, stand: 1, drive: 1, posture: 1, phase: 0, v: 7 };
function sweep(watts, rpm, stand = 1) {
  let peak = 0,
    turn = 0;
  for (let i = 0; i < 180; i++) {
    const phase = (i * Math.PI) / 180 + 0.14;
    const pose = (t) =>
      balance({ ...rider, stand, phase: t, watts, rpm }, 1, 0, 1, 0);
    const body = pose(phase);
    assert(body.rock <= 0);
    assert(Math.abs(body.rock + pose(phase + Math.PI).rock) < 1e-12);
    peak = Math.max(peak, (-body.rock * 180) / Math.PI);
    turn = Math.max(turn, Math.abs(body.twist));
  }
  return { peak, turn };
}
const spin = sweep(480, 110),
  push = sweep(680, 75);
console.log({ spin, push });
assert(push.peak < 6.48 && push.peak > spin.peak + 1);
assert(push.turn > spin.turn);
assert(sweep(480, 75).peak > spin.peak);
assert(sweep(680, 110).peak > spin.peak);
assert.deepEqual(sweep(480, 110, 0), sweep(680, 75, 0));
for (const hz of [8, 20, 60, 120]) {
  const r = { ...rider, watts: 950, barLoad: 0 };
  for (let i = 0; i < hz; i++) {
    advanceCranks(r, 1 / hz, 0.1, 0);
    assert(Math.abs(r.barLoad - (1 - Math.exp(-(i + 1) / hz / 0.15))) < 1e-12);
  }
  r.watts = 0;
  for (let i = 0; i < hz; i++) advanceCranks(r, 1 / hz, 0.1, 0);
  assert(r.barLoad < 0.002 && r.drive === 0);
  assert.equal(Math.abs(balance(r, 1, 0, 1, 0).rock), 0);
}
