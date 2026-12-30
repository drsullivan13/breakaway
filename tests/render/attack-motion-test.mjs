import assert from "node:assert/strict";
import { advanceCranks, balance } from "../../src/render/riders/cycling-motion.js";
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

// Braking cuts crank power immediately. The bike and pelvis should keep
// moving continuously even at the peak of a seated downstroke.
for (const hz of [30, 60, 120, 144]) {
  const dt = 1 / hz;
  let degrees = 0, millimetres = 0;
  for (let i = 0; i < 360; i++) {
    const r = {
      id: 0, stand: 0, v: 10, watts: 420, drive: 1,
      phase: i * Math.PI / 180,
    };
    advanceCranks(r, dt, 0, 0);
    const a = balance(r, 0, 0, 1, 0);
    r.watts = 0;
    advanceCranks(r, dt, 0, 0);
    assert.equal(r.rpm, 0);
    const b = balance(r, 0, 0, 1, dt);
    degrees = Math.max(degrees, Math.abs(a.rock - b.rock) * 180 / Math.PI);
    millimetres = Math.max(millimetres, Math.abs(a.sway - b.sway) * 1000);
    advanceCranks(r, 0.26, 0, 0);
    assert.equal(r.strokeLoad, 0);
    assert.equal(Math.abs(balance(r, 0, 0, 1, 0.3).rock), 0);
  }
  assert(degrees < 10 * dt && millimetres < 140 * dt);
  console.log({ hz, degrees, millimetres });
}

// Opposite downstrokes mirror the shoulder pull. The helmet is more
// stable than the leaning frame, even near maximum sprint power.
for (let i = 0; i < 120; i++) {
  const atPhase = (phase) => balance(
    { ...rider, phase, watts: 780, rpm: 86, barLoad: 1, strokeLoad: 1 },
    1, 0, 1, 0,
  );
  const a = atPhase(i * Math.PI / 60);
  const b = atPhase(i * Math.PI / 60 + Math.PI);
  for (const key of ["roll", "twist", "barPull", "headRoll"])
    assert(Math.abs(a[key] + b[key]) < 1e-10);
  assert(Math.abs(a.headRoll + a.rock) <= Math.abs(a.rock) * 0.07);
  if (Math.abs(a.barPull) > 0.8)
    assert((a.roll + 1.27 * a.rock) * a.barPull > 0);
}
