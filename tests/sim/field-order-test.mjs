import assert from "node:assert/strict";
import { frameRiders, orderField } from "../../src/sim/field-order.js";
import { descentPractice } from "../../src/practice/descent-practice.js";
import { windPractice } from "../../src/practice/wind-practice.js";
import { sprintPractice } from "../../src/practice/finish-practice.js";
import "../../tools/node-stage.mjs";

const compare = (a, b) =>
  a.finish && b.finish ? a.finish - b.finish : b.s - a.s;
let fallbacks = 0;
function track(group) {
  Object.defineProperty(group, "sort", {
    value(fn) {
      fallbacks++;
      return Array.prototype.sort.call(this, fn);
    },
  });
}
function check(group) {
  const expected = group.slice().sort(compare);
  orderField(group);
  assert.deepEqual(group, expected);
}
check([]);
check([{ s: 1 }]);
const field = Array.from({ length: 176 }, (_, id) => ({
  id,
  s: 100 - (id >> 1),
}));
track(field);
check(field);
[field[11], field[12]] = [field[12], field[11]];
check(field);
assert.equal(fallbacks, 0);
field.reverse();
check(field);
assert.equal(fallbacks, 1);

// A photo finish can reverse the order of riders approaching together.
for (let i = 0; i < 176; i++) {
  field[i].s = 65000;
  field[i].finish = 7800 + ((i * 57) % 21) / 1000;
  check(field);
}

// Even a shuffled tail requiring the fallback sort must leave the
// classified riders untouched. A null prefix makes any comparison fail.
for (const size of [0, 1, 3, 40]) {
  const active = field.slice(0, size).reverse();
  const group = [null, ...active];
  orderField(group, 1);
  assert.deepEqual(group, [null, ...active.sort(compare)]);
}

const { race, airflow } = await import("../../src/race.js");
for (const init of [descentPractice, windPractice, sprintPractice]) {
  const state = race();
  const group = state.group;
  const original = new Set(group);
  init(state);
  assert.equal(state.group, group);
  assert.deepEqual(new Set(group), original);
  assert.equal(group[state.rank - 1], state.p);
  assert.deepEqual(group, group.slice().sort(compare));
}

fallbacks = 0;
let ticks = 0;
for (const start of ["rolling", "grid"]) {
  const r = race(null, start);
  track(r.group);
  for (let i = 0; i < 300; i++) {
    const expected = r.group.slice().sort(compare);
    r.tick(1 / 60);
    assert.deepEqual(r.group, expected);
    ticks++;
  }
}
assert(fallbacks < ticks / 10);
console.log({ ticks, fallbacks });

// The player and another rider cross in reverse road order in one tick.
// Finalize that order once, then keep racing without rewriting finishers.
const tail = race();
tail.time = 9000;
for (const q of tail.group)
  Object.assign(q, { s: 64995 - q.id * 3, x: 0, v: 5 });
Object.assign(tail.p, { s: 64998.70, v: 2, x: -1 });
Object.assign(tail.group[8], { s: 64998.65, v: 8, x: 1 });
tail.tick(0.1);
assert(tail.p.finish && tail.riderById(8).finish < tail.p.finish);
tail.tick(0.1, true);
assert.equal(tail.rank, 2);
assert.equal(tail.group[1], tail.p);
for (const q of tail.group.slice(0, 2)) {
  assert.equal(q.previous, 65000);
  Object.freeze(q);
}
const resumed = race(JSON.parse(tail.checkpoint()));
for (let i = 0; i < 100; i++) {
  tail.tick(0.1, true);
  resumed.tick(0.1, true);
}
assert.equal(tail.checkpoint(), resumed.checkpoint());
assert(tail.group.filter((q) => q.finish).length > 2);
console.log("Final places, immutable finishers and resumed field order passed");

// Before physics runs the grid and a restored checkpoint may be unsorted.
const spread = race();
const buffer = [];
assert.equal(frameRiders(spread, buffer), spread.group);
spread.wind = 1;
for (const q of spread.group) {
  q.s = 7000 + 10 * (80 - q.id);
  q.v = 5 + (q.id % 7);
}
spread.p.s = 7000;
spread.riderById(78).attacking = true;
spread.riderById(78).attackUntil = 8;
for (let frame = 0; frame < 80; frame++) {
  spread.tick(0.1);
  const { p, group } = spread;
  spread.rear = frame % 3 === 0;
  const riders = frameRiders(spread, buffer);
  assert.equal(riders, buffer);
  const inRange = (q) => {
    const gap = q.s - p.s;
    return gap <= 260 && gap >= (spread.rear ? -155 : -65);
  };
  assert.deepEqual(riders.filter(inRange), group.filter(inRange));
  const air = airflow(p.s, p.v, spread.wind);
  const advance = spread.maxAdvance;
  spread.maxAdvance = null;
  const target = spread.bridgeTarget();
  const guide = spread.draftGuide(air);
  spread.maxAdvance = advance;
  assert.equal(spread.bridgeTarget(riders), target);
  assert.deepEqual(spread.draftGuide(air, riders), guide);
}
const dense = race();
dense.tick(0.1);
dense.rear = true;
assert.equal(frameRiders(dense, buffer), dense.group);

// A fast rider crosses the trailing boundary between the sort and draw.
const boundary = { p: { s: 1000 }, maxAdvance: 4, group: [] };
for (const previous of [1600, 1500, 1400, 1260, 1000, 931, 800, 700, 600])
  boundary.group.push({ previous, s: previous === 931 ? 935 : previous });
assert.deepEqual(
  frameRiders(boundary, buffer).map((q) => q.s),
  [1260, 1000, 935],
);
console.log("Frame culling, overtakes, bridge targets and drafting passed");
