import assert from "node:assert/strict";
import { raceClock } from "../race-clock.js";
import { resolutionBudget } from "../frame-budget.js";

const clock = raceClock();
function simulationSeconds(dt, previous, rate) {
  clock.reset();
  clock.advance(previous, rate);
  return clock.advance(dt, rate);
}

for (const hz of [120, 60, 30, 15, 10, 5, 4, 3, 2]) {
  const dt = 1 / hz;
  for (const rate of [1, 4, 12, 30]) {
    const simulated = simulationSeconds(dt, dt, rate);
    assert.equal(simulated, Math.min(7.5, dt * rate));
    const steps = Math.ceil(simulated / 0.1);
    assert(steps <= 75 && simulated / steps <= 0.1);
  }
}
assert.equal(simulationSeconds(0.6, 1 / 60, 1), 0.25);
assert.equal(simulationSeconds(0.6, 0.6, 1), 0.6);
assert.equal(simulationSeconds(0.9, 0.6, 1), 0.75);
assert.equal(simulationSeconds(2, 0.5, 1), 0.25);
assert.equal(simulationSeconds(0.5, 2, 1), 0.25);
assert.equal(simulationSeconds(1 / 60, 0.6, 1), 1 / 60);

clock.reset();
assert.equal(clock.advance(0.5, 1), 0.25);
clock.advance(0.016, 1);
assert.equal(clock.advance(0.5, 1), 0.5);
clock.reset();
assert.equal(clock.advance(0.5, 1), 0.25);
for (let i = 0; i < 4; i++) clock.advance(0.016, 1);
assert.equal(clock.advance(0.5, 1), 0.25);

for (const soft of [true, false]) {
  const budget = resolutionBudget(soft, false);
  budget.reset(960, 610, 2);
  for (const dt of [0.25, 0.25, 0.25, 1 / 60, 0.25, 0.25, 0.25]) {
    assert.equal(budget.sample(dt), undefined);
  }
  const floor = soft ? 0.55 : 0.7;
  assert.equal(budget.sample(0.25), floor);
  for (let i = 0; i < 120; i++) assert.equal(budget.sample(0.25), undefined);
  let next = floor;
  for (let i = 0; i < 120; i++) next = budget.sample(1 / 60) ?? next;
  assert(next > floor);
}
console.log("Race clock, bounded catch-up and resolution recovery passed");
