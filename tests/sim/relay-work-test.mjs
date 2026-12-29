import assert from "node:assert/strict";
import { relayPlanner } from "../../src/sim/relay.js";

let grades = 0,
  bends = 0,
  winds = 0,
  reads = 0;
const plan = relayPlanner({
  grade() {
    grades++;
    return 0;
  },
  roadBend() {
    bends++;
    return 0;
  },
  shoulder: () => 4,
  airflow(s, v, wind, out) {
    winds++;
    out.slope = wind * 0.1;
    return out;
  },
  clamp: (v, lo, hi) => Math.max(lo, Math.min(hi, v)),
  wake: (d, slope) => d * slope * 0.5,
});
const riders = Array.from({ length: 176 }, (_, id) => ({
  id,
  team: id + 1,
  launched: true,
  reserve: 1,
  v: 8,
  x: 0,
  s: id < 3 ? 5000 - 3 * id : 4900 - id,
}));
const group = new Proxy(riders.slice(), {
  get(target, key) {
    if (typeof key === "string" && /^\d+$/.test(key)) reads++;
    return target[key];
  },
});
function sortField() {
  for (const q of riders) q.previous = q.s;
  group.sort((a, b) => b.s - a.s);
  reads = 0;
}
const state = { time: 1, wind: 1, group, p: riders.at(-1) };
sortField();
plan(state, riders, []);
assert.deepEqual(state.relay.line, [0, 1, 2]);
assert.deepEqual([grades, bends, winds], [3, 3, 1]);
assert.equal(state.relay.side, -1);

// The agreement can persist after other groups pass. Only a rider
// within nine metres of the line can break it up.
for (let i = 3; i < 163; i++) riders[i].s = 5010 + i;
sortField();
state.time = 30;
state.wind = -1;
plan(state, riders, []);
assert.equal(state.relay.signal, state.time);
assert.equal(state.relay.side, 1);
assert.deepEqual([grades, bends, winds], [6, 6, 2]);
assert(reads <= 14, `read ${reads} entries`);
const searchReads = reads;
for (const s of [5009, 4985]) {
  riders[3].s = s;
  sortField();
  state.relay = { line: [0, 1, 2], since: 30, off: -1, lane: 0 };
  plan(state, riders, []);
  assert.equal(state.relay, null);
}
assert.equal(winds, 2);
console.log({ searchReads, winds });

// Only the rider dropping back may dip below formation speed on a climb.
riders[3].s = 5013;
sortField();
for (const [id, speed, active] of [[0, 2.8, true], [0, 2, false], [1, 2.8, false]]) {
  riders[id].v = speed;
  state.relay = { line: [1, 2, 0], since: 30, off: 0, lane: 0, side: 1 };
  plan(state, riders, []);
  assert.equal(Boolean(state.relay), active);
  riders[id].v = 8;
}
