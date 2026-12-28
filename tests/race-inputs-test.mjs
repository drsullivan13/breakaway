import assert from "node:assert/strict";
import { raceInputs } from "../race-controls.js";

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
