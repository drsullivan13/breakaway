import assert from "node:assert/strict";
import { orderField } from "../field-order.js";
import { descentPractice } from "../descent-practice.js";
import { windPractice } from "../wind-practice.js";
import { sprintPractice } from "../finish-practice.js";
import { fetchAsset } from "./assets.mjs";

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

global.fetch = fetchAsset;
const { race } = await import("../race.js");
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
