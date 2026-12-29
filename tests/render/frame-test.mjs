import assert from "node:assert/strict";
import { resolutionBudget, roadAhead } from "../../src/render/frame-budget.js";

for (const [low, software] of [
  [true, true],
  [true, false],
  [false, false],
]) {
  const b = resolutionBudget(low, software);
  const start = b.reset(960, 610, 2);
  const target = 1280 * 800 * 0.68 ** 2;
  if (low) assert(Math.abs(start ** 2 * 960 * 610 - target) < 1);
  else assert.equal(start, 1.45);
  // Ignore the loading spike, and a single slow presentation.
  for (let i = 0; i < 20; i++)
    assert.equal(b.sample(i === 6 ? 0.12 : 1 / 60), undefined);
  b.reset(960, 610, 2);
  for (let i = 0; i < 19; i++) assert.equal(b.sample(0.07), undefined);
  let ratio = b.sample(0.07);
  assert(ratio < start);
  for (let i = 0; i < 150; i++) ratio = b.sample(0.07) ?? ratio;
  assert.equal(ratio, low ? 0.55 : 0.7);
  for (let i = 0; i < 85; i++) assert.equal(b.sample(1 / 60), undefined);
  for (let i = 0; i < 30; i++) ratio = b.sample(1 / 60) ?? ratio;
  assert(ratio > (low ? 0.55 : 0.7));
  const wide = b.reset(3840, 2160, 2);
  if (software) assert(wide * wide * 3840 * 2160 <= 620001);
  const portrait = b.reset(390, 844, 3);
  if (low) {
    assert(Math.abs(portrait ** 2 * 390 * 844 - target) < 1);
    assert.equal(b.reset(844, 390, 3), portrait);
    assert.equal(b.reset(390, 844, 1), 1);
    assert.equal(b.reset(320, 568, 3), 1.45);
    assert.equal(b.reset(1280, 800, 2), 0.68);
    assert.equal(b.reset(390, 844, 3), portrait);
    let current = portrait;
    for (let i = 0; i < 20; i++) current = b.sample(0.1) ?? current;
    assert(current <= 0.68);
    for (let i = 0; i < 80; i++) current = b.sample(0.05) ?? current;
    assert.equal(current, 0.55);
  } else assert.equal(portrait, 1.45);
}
const queue = [],
  disposed = [],
  created = [];
const stream = roadAhead(
  (k) => {
    created.push(k);
    return { k };
  },
  (g) => disposed.push(g.k),
  (cb) => queue.push(cb),
);
stream.prepare(4);
stream.prepare(4);
assert.equal(queue.length, 1);
queue.shift()();
assert.equal(stream.take(4).k, 4);
assert.deepEqual(created, [4]);
stream.prepare(5);
assert.equal(stream.take(5).k, 5);
stream.prepare(6);
queue.shift()();
assert.deepEqual(created, [4, 5, 6]);
stream.prepare(11);
assert.deepEqual(disposed, [6]);
stream.prepare(-1);
queue.shift()();
assert.equal(created.length, 3);
const instant = roadAhead(
  (k) => k,
  () => {},
  null,
);
instant.prepare(9);
assert.equal(instant.take(9), 9);
console.log("Adaptive resolution, prefetch, course jumps and fallback passed");

let elapsed = 0;
const batches = [],
  released = [],
  closed = [];
function* staged(key) {
  const batch = { key, steps: 0 };
  batches.push(batch);
  try {
    for (let i = 0; i < 5; i++) {
      elapsed += 0.9;
      batch.steps++;
      yield batch;
    }
    return batch;
  } finally {
    closed.push(key);
  }
}
const ahead = roadAhead(
  staged,
  (b) => released.push(b.key),
  (cb) => queue.push(cb),
  () => elapsed,
);
ahead.prepare(10);
queue.shift()({ timeRemaining: () => 0.1 });
assert.equal(batches.length, 0);
queue.shift()({ timeRemaining: () => 12 });
assert.equal(batches[0].steps, 3);
assert.equal(ahead.take(10), batches[0]);
assert.equal(batches[0].steps, 5);
ahead.prepare(11);
assert.equal(queue.length, 1);
queue.shift()({ didTimeout: true });
assert.equal(batches[1].steps, 3);
ahead.prepare(28);
ahead.prepare(29);
assert.deepEqual(released, [11]);
assert.deepEqual(closed, [10, 11]);
queue.shift()();
queue.shift()();
assert.equal(queue.length, 0);
assert.deepEqual(
  batches.map((b) => b.key),
  [10, 11, 29],
);
ahead.prepare(30);
assert.deepEqual(released, [11, 29]);
ahead.prepare(-1);
queue.shift()();
assert.equal(batches.length, 3);
assert.equal(roadAhead(staged, () => {}, null).take(8).steps, 5);
console.log(
  "Partial consumption, cancellation, timeouts and timer fallback passed",
);
ahead.prepare(31);
elapsed+=66;
queue.shift()({timeRemaining:()=>0});
assert.equal(batches.at(-1).steps,1);
ahead.prepare(-1);
queue.shift()();
assert.deepEqual(released,[11,29,31]);
