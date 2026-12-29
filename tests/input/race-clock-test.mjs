import assert from "node:assert/strict";
import { frameHistory, physicsSteps, raceClock } from "../../src/input/race-clock.js";
import { resolutionBudget } from "../../src/render/frame-budget.js";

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
    const recovery = rate === 1 && dt > 0.25 ? 0.16 * dt : 0;
    assert.equal(simulated, Math.min(7.5, dt * rate) + recovery);
    const steps = physicsSteps(simulated, rate);
    assert(steps <= 75 && simulated / steps <= (rate === 1 ? 1 / 48 : 0.1));
  }
}
assert.equal(simulationSeconds(0.6, 1 / 60, 1), 0.25);
assert.equal(simulationSeconds(0.6, 0.6, 1), 0.696);
assert.equal(simulationSeconds(0.9, 0.6, 1), 0.75);
assert.equal(simulationSeconds(2, 0.5, 1), 0.25);
assert.equal(simulationSeconds(0.5, 2, 1), 0.25);
assert.equal(simulationSeconds(1 / 60, 0.6, 1), 1 / 60 + 0.16 / 60);

clock.reset();
assert.equal(clock.advance(0.5, 1), 0.25);
clock.advance(0.016, 1);
assert.equal(clock.advance(0.5, 1), 0.58);
clock.reset();
assert.equal(clock.advance(0.5, 1), 0.25);
for (let i = 0; i < 4; i++) clock.advance(0.016, 1);
assert.equal(clock.advance(0.5, 1), 0.25);

// At 22 km/h the road must advance 6.11 metres per second even with
// a recurring 350 ms render stall. A reset cancels any remaining lag.
clock.reset();
let metres = 0;
for (let i = 0; i < 10; i++) {
  metres += clock.advance(0.35, 1) * 22 / 3.6;
  for (let j = 0; j < 39; j++) metres += clock.advance(1 / 60, 1) * 22 / 3.6;
}
assert(Math.abs(metres - 220 / 3.6) < 0.01);
clock.advance(0.6, 1);
clock.reset();
assert.equal(clock.advance(1 / 60, 1), 1 / 60);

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

const history = frameHistory();
history.record(0, 1, 0.001);
assert.equal(history.summary(), null);
history.record(0.5, 30, 7.5);
history.record(0.05, 1, 0.05);
assert.deepEqual(history.summary(), {
  count: 2,
  fps: 2000 / 550,
  p95Ms: 500,
  slow: 1,
  clockRatio: 7550 / 15050,
});
// A report must never reorder the live ring buffer.
for (let i = 0; i < 179; i++) history.record(0.02, 4, 0.08);
assert.equal(history.summary().clockRatio, 1);
for (let i = 0; i < 9; i++) history.record(0.1, 12, 1.2);
assert.equal(history.summary().p95Ms, 20);
history.record(0.1, 12, 1.2);
const filled = history.summary();
assert.equal(filled.count, 180);
assert.equal(filled.slow, 10);
assert.equal(filled.p95Ms, 100);
history.reset();
assert.equal(history.summary(), null);
history.record(0.016, 1, 0.016);
assert.equal(history.summary().fps, 62.5);
console.log(
  "Frame report passed mixed rates, wraparound, percentiles and reset",
);
