import assert from "node:assert/strict";
import fs from "node:fs";
import { dragArea, brakeLimit, cornerBrake, advanceLever, steeringLimit } from "../../src/sim/handling.js";

const { instance } = await WebAssembly.instantiate(
  fs.readFileSync("dist/physics.wasm"),
);
const { velocity, shelter } = instance.exports;
function run(watts, grade, seconds, hz = 60, cda = 0.319, start = 0) {
  let v = start;
  for (let i = 0; i < seconds * hz; i++)
    v = velocity(v, watts, 70, grade, cda, 1.2, 0, 1 / hz, 0);
  return v * 3.6;
}
const flat = run(300, 0, 180),
  climb = run(300, 0.08, 180),
  coast = run(0, -0.08, 180),
  tuck = run(0, -0.08, 180, 60, 0.212);
console.log("Steady speeds, km/h", { flat, climb, coast, tuck });
assert(
  flat > 39 &&
    flat < 41 &&
    climb > 15 &&
    climb < 16 &&
    coast > 60 &&
    coast < 64 &&
    tuck > 73 &&
    tuck < 77,
);
for (const hz of [8, 30, 60, 120]) {
  assert(Math.abs(run(720, 0, 8, hz) - run(720, 0, 8, 240)) < 0.04);
  assert(run(720, 0, 8, hz) > run(300, 0, 8, hz));
  const rider = { lever: 0 };
  let integral = 0;
  for (let i = 0; i < hz; i++) integral += advanceLever(rider, 1, 1 / hz) / hz;
  assert(Math.abs(integral - (1 - 0.07 * rider.lever)) < 1e-12);
  const pressure = rider.lever;
  assert(pressure > 0.99);
  const dry = pressure * brakeLimit(1);
  assert(cornerBrake(dry, 1, 0) > cornerBrake(dry, 1, 5));
  assert(dry > pressure * brakeLimit(0.78));
  const mean = advanceLever(rider, 0, 1 / hz);
  assert(Math.abs(mean / hz - 0.05 * (pressure - rider.lever)) < 1e-12);
}
assert(steeringLimit(0, 1, 0, 0) === 0);
assert(steeringLimit(10, 1, 0, 0) > steeringLimit(10, 1, 4, 3));
const upright = dragArea({ stand: 1 });
const drops = dragArea({ stand: 1, posture: 1, sprintGrip: true });
assert.equal(drops, dragArea({ stand: 1, posture: 1, tuck: true }));
assert(drops > dragArea({ posture: 0.5 }));
assert(dragArea({ posture: 0.5 }) > dragArea({ posture: 1 }));
assert(run(720, 0, 8, 60, drops, 12) > run(720, 0, 8, 60, upright, 12));
assert(run(300, 0, 180, 60, 0.319 * (1 - shelter(2.8, 0))) > flat);
