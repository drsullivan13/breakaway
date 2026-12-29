import assert from "node:assert/strict";
import { raceInputs } from "../../src/input/race-controls.js";

const input = raceInputs();
const rider = {
  tick() {
    this.sample = [this.steer, this.brake, this.sprinting];
  },
};
function frame(lever = 0) {
  input.firstStep(rider, 0.05, lever);
  return rider.sample;
}

// Shared keyboard and pointer holds survive duplicate releases.
assert(input.press("KeyA", "ArrowLeft"));
assert(!input.press("KeyA", "ArrowLeft"));
assert(!input.press(7, "ArrowLeft"));
input.release("KeyA");
input.release("KeyA");
assert.deepEqual(frame(), [-1, 0, false]);
input.press("KeyD", "ArrowRight");
assert.deepEqual(frame(), [0, 0, false]);
input.release(7);
assert.deepEqual(frame(), [1, 0, false]);
input.release("KeyD");
assert.deepEqual(frame(), [0, 0, false]);

// Between-frame taps yield to sustained pressure after the first step.
input.press("KeyX", "KeyX");
input.press(8, "Space");
input.release(8);
input.press("KeyA", "ArrowLeft");
input.release("KeyA");
assert.deepEqual(frame(0.6), [-1, 1, false]);
assert.deepEqual([rider.steer, rider.brake], [0, 0.6]);
assert.deepEqual(frame(), [0, 0.25, false]);
input.release("KeyX");

// A released drag must not override a held key or weaken lever pressure.
const pulse = { steer: -0.4, brake: 0.5 };
rider.pointerSteer = null;
input.press("KeyD", "ArrowRight");
input.firstStep(rider, 0.02, 0.7, pulse);
assert.deepEqual(rider.sample, [1, 0.7, false]);
input.release("KeyD");
input.firstStep(rider, 0.02, 0, pulse);
assert.deepEqual(rider.sample, [-0.4, 0.5, false]);
assert.equal(rider.pointerSteer, null);
assert.deepEqual(frame(), [0, 0, false]);

// A short upward flick gets one step. Keyboard and touch can each
// release their own sprint without interrupting the other source.
input.firstStep(rider, 0.02, 0, { sprint: true });
assert.deepEqual(rider.sample, [0, 0, true]);
assert.equal(rider.sprinting, false);
input.press("ShiftLeft", "Sprint");
input.firstStep(rider, 0.02, 0, null, true);
input.release("ShiftLeft");
input.firstStep(rider, 0.02, 0, null, true);
assert.equal(rider.sprinting, true);
input.press("ShiftRight", "Sprint");
assert.deepEqual(frame(), [0, 0, true]);
assert.deepEqual(frame(), [0, 0, true]);
input.release("ShiftRight");
assert.deepEqual(frame(), [0, 0, false]);

// Countdown consumes taps. Pause also forgets active holds.
input.press("ShiftLeft", "Sprint");
input.release("ShiftLeft");
rider.sample = null;
input.firstStep(rider, 0, 0);
assert.equal(rider.sample, null);
assert.deepEqual(frame(), [0, 0, false]);
input.press("ShiftRight", "Sprint");
input.press(9, "Space");
input.clear();
assert.deepEqual(frame(), [0, 0, false]);
console.log("Shared holds, tap priority, countdown and pause passed.");

// Measure subframe input with the animation timestamp just behind the
// newest event. A duplicate source must not restart or shorten the hold.
const timed = raceInputs();
const sim = { direct: true, tick() {} };
timed.press("A", "ArrowLeft", 24);
timed.press(1, "ArrowLeft", 33);
timed.release("A", 40);
timed.release(1, 84);
timed.firstStep(sim, 0.02, 0, null, false, 81, 0.08);
const timeline = sim.steerTiming;
assert(Math.abs(timeline.sample(0) - 0.02) < 1e-10);
assert.equal(timeline.value, 0);
assert(Math.abs(timeline.sample(0.02) - 0.06) < 1e-10);
assert.equal(timeline.value, -1);
assert.equal(timeline.sample(0.08), Infinity);
assert.equal(timeline.value, 0);

// A burst cannot grow the queue or replay a correction after pausing.
for (let i = 1; i <= 100; i++) timed.timing.change(i % 2, i);
const burst = timed.timing.frame(0, 100, 0.1);
assert(Math.abs(burst.sample(0) - 0.085) < 1e-10);
assert.equal(burst.sample(0.1), Infinity);
assert.equal(burst.value, 0);
timed.timing.change(-1, 102);
timed.clear();
assert.equal(timed.timing.frame(0, 110, 0.01), null);

// Combine simultaneous pressure before integrating. A thumb and W
// together must not raise effort faster than a single full press.
const pace = raceInputs();
const close = (a, b) => assert(Math.abs(a - b) < 1e-8, a + " vs " + b);
pace.thumbEffort(0.5, 10);
pace.press("W", "ArrowUp", 30);
pace.thumbEffort(-0.5, 50);
pace.release("W", 70);
pace.thumbEffort(0, 90);
close(pace.adjustPower(310, 100, 0.1), 310 + 360 * 0.03);
for (const sign of [-1, 1]) {
  pace.thumbEffort(sign, 110);
  pace.thumbEffort(-sign, 150);
  pace.thumbEffort(0, 190);
  const limit = sign > 0 ? 720 : 0;
  close(pace.adjustPower(limit, 200, 0.1), limit - sign * 360 * 0.04);
}
pace.thumbEffort(1, 225);
pace.thumbEffort(0); // Sprint takes over, restoring the selected pace.
assert.equal(pace.adjustPower(310, 300, 0.1), 310);
pace.thumbEffort(1, 310);
pace.clear();
assert.equal(pace.adjustPower(310, 400, 0.1), 310);
assert.equal(pace.adjustPower(310, 500, 0.1, -0.5), 305);
console.log("Effort timing, mixed controls, limits, sprint and pause passed.");

// Two keys and a thumb overlap across four physics steps. Only the
// initial press and final release should cause additional field ticks.
const mixed = raceInputs();
const samples = [];
const bike = {
  tick(dt) {
    samples.push([this.sprinting, Math.round(dt * 1000)]);
  },
};
mixed.press("ShiftLeft", "Sprint", 5);
mixed.press("ShiftRight", "Sprint", 10);
mixed.release("ShiftLeft", 25);
mixed.thumbSprint(true, 32);
mixed.release("ShiftRight", 35);
mixed.thumbSprint(false, 65);
mixed.firstStep(bike, 0.02, 0, null, false, 80, 0.08);
for (let i = 1; i < 4; i++) mixed.tick(bike, 0.02);
assert.deepEqual(samples, [
  [false, 5], [true, 15], [true, 20], [true, 20], [true, 5], [false, 15],
]);
assert.equal(bike.sprinting, false);
samples.length = 0;
mixed.thumbSprint(true, 85);
mixed.thumbSprint(false);
mixed.firstStep(bike, 0.02, 0, null, false, 100, 0.02);
mixed.press("ShiftLeft", "Sprint", 105);
mixed.release("ShiftLeft", 115);
mixed.clear();
mixed.firstStep(bike, 0.02, 0, null, false, 120, 0.02);
assert.deepEqual(samples, [[false, 20], [false, 20]]);

// Saturate after 25 ms, hold the limit, then reverse at 60 ms. A Shift
// tap splits the same physics step without replaying the effort ramp.
for (const sign of [-1, 1]) {
  const input = raceInputs();
  const limit = sign > 0 ? 720 : 0;
  let work = 0, duration = 0, calls = 0;
  const rider = {
    power: limit - sign * 9,
    tick(dt) {
      work += (limit - this.power) * dt;
      duration += dt;
      calls++;
    },
  };
  input.thumbEffort(sign, 0);
  input.press("ShiftLeft", "Sprint", 15);
  input.release("ShiftLeft", 45);
  input.thumbEffort(-sign, 60);
  rider.power = input.adjustPower(rider.power, 100, 0.1, 0, 0.1);
  input.firstStep(rider, 0.05, 0, null, false, 100, 0.1);
  input.tick(rider, 0.05);
  close(work, sign * 0.5 * (9 * 0.025 + 14.4 * 0.04));
  close(rider.power, limit - sign * 14.4);
  close(duration, 0.1);
  assert.equal(calls, 4);
}
