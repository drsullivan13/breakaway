import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
function solo(v = 7, s = 14400) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim.p, { v, s, x: 0 });
  return sim;
}
function move(hz, hold, v = 7, s = 14400, direction = 1) {
  const sim = solo(v, s);
  sim.steer = direction;
  for (let i = 0; i < Math.max(1, Math.round(hold * hz)); i++) sim.tick(1 / hz);
  const end = sim.p.x;
  sim.steer = 0;
  for (let i = 0; i < hz * 2; i++) sim.tick(1 / hz);
  return {
    displacement: direction * sim.p.x,
    drift: direction * (sim.p.x - end),
    remaining: sim.p.crossSpeed,
  };
}
const rates = [8, 10, 20, 30, 60, 90, 120, 144];
const data = rates.map((hz) => ({
  hz,
  tap: move(hz, 0).displacement,
  ...move(hz, 1),
  fastDrift: move(hz, 1, 16, 16615).drift,
}));
console.table(data);
const stopped = solo();
stopped.steer = 1;
for (let i = 0; i < 30; i++) stopped.tick(1 / 60);
stopped.brake = true;
for (let i = 0; i < 180; i++) stopped.tick(1 / 60);
console.log("Stopped", stopped.p.v, stopped.p.x, stopped.p.crossSpeed);
assert.equal(stopped.p.v, 0);
assert.equal(stopped.p.crossSpeed, 0);
const park = stopped.p.x;
for (let i = 0; i < 60; i++) stopped.tick(1 / 60);
assert.equal(stopped.p.x, park);
for (const row of data) {
  assert(row.tap > 0.08 && row.tap < 0.09);
  assert(Math.abs(row.tap - data[0].tap) < 0.001);
  assert(row.drift > 0 && row.drift < 0.35);
  assert(row.fastDrift > 0 && row.fastDrift < 0.28);
  assert.equal(row.remaining, 0);
  const left = move(row.hz, 0, 7, 14400, -1);
  assert(Math.abs(left.displacement - row.tap) < 0.001);
}
for (const hz of rates) {
  const sim = solo();
  sim.steer = 1;
  let peak = 0,
    counter = 0;
  for (let i = 0; i < 3 * hz; i++) {
    if (i === Math.round(0.5 * hz)) sim.steer = -1;
    if (i === hz) sim.steer = 0;
    sim.tick(1 / hz);
    assert(Math.abs(sim.p.bankRate) < 1.4);
    assert(Math.abs(sim.p.bank) <= 0.151);
    if (i < hz * 0.5) peak = Math.min(peak, sim.p.bank);
    else counter = Math.max(counter, sim.p.bank);
  }
  assert(peak < -0.1 && counter > 0.08);
  assert(Math.abs(sim.p.bank) < 0.0001);
  assert.equal(sim.p.crossSpeed, 0);
}
const double = solo();
for (let i = 0; i < 90; i++) {
  double.steer = Number(i === 0 || i === 6);
  if (double.steer) double.action("ArrowRight");
  double.tick(1 / 60);
}
assert(double.p.x > 0.17 && double.p.x < 0.3);
console.log(
  "Stops, mirrored taps, reversals, lean recovery and repeated presses passed",
);
