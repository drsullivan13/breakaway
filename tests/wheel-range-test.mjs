import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { pursuitTracker } from "../pursuit.js";
global.fetch = fetchAsset;
const { race, airflow, roadDistance, length } = await import("../race.js");

// A proxy counts all array probes including binary search, without timing
// the browser or adding instrumentation to the game.
const r = race();
r.wind = 1;
for (const q of r.group) {
  q.s = 7000 + (85 - q.id) * 1.1;
  q.v = 6.6;
  q.x = ((q.id % 4) - 1.5) * 1.1;
}
r.p.s = 7000;
r.p.x = 0;
r.tick(0.05);
const air = airflow(r.p.s, r.p.v, r.wind);

let reads = 0;
const riders = new Proxy(r.group, {
  get(target, key) {
    if (typeof key === "string" && /^\d+$/.test(key)) reads++;
    return target[key];
  },
});
const counts = {};
function check(label, run) {
  const advance = r.maxAdvance;
  r.maxAdvance = null;
  reads = 0;
  const expected = run();
  assert.equal(reads, r.group.length);
  r.maxAdvance = advance;
  reads = 0;
  const actual = run();
  counts[label] = reads;
  assert(reads < r.group.length / 3, label);
  assert.deepEqual(actual, expected);
  return actual;
}
Object.assign(r.riderById(74), { attacking: true, v: r.p.v + 1 });
assert.equal(check("bridge", () => r.bridgeTarget(riders))?.id, 74);
const band = check("draft", () => r.draftGuide(air, riders));
assert(band);
r.followId = band.id;
assert(check("traffic", () => r.draftGuide(air, riders)));
r.rear = true;
Object.assign(r.riderById(93), { chasing: true, markId: 0 });
assert.equal(check("rear", () => pursuitTracker()(r, null, riders))?.id, 93);
console.log(counts);

// Build a sorted start-of-tick field with overtakes at the edges of each
// range. Following the chosen wheel should preserve the clearance limits.
const boundary = race();
boundary.wind = 1;
const p = boundary.p;
Object.assign(p, { s: 7000, x: 0, v: 6, previous: 6999 });
const [far, wheel, passing, chaser] = boundary.group.slice(8, 12);
boundary.group.splice(0, 176, far, p, wheel, passing, chaser);
function place(q, gap, advance, x) {
  Object.assign(q, { s: p.s + gap, previous: p.s + gap - advance, x, v: 7 });
}
place(far, 42, 0, 0);
place(wheel, 2, 4, 0);
place(passing, -2.049, 4, 0.75);
place(chaser, -35.999, 4, 0);
chaser.chasing = true;
chaser.markId = p.id;
boundary.maxAdvance = 4;
const wind = { along: 6, slope: 0 };
const guide = boundary.draftGuide(wind);
assert.equal(guide.id, wheel.id);
assert.equal(guide.high, passing.x - 0.65);
boundary.action("KeyW");
assert.equal(boundary.followId, wheel.id);
assert.deepEqual(boundary.draftGuide(wind), guide);
boundary.rear = true;
assert.equal(pursuitTracker()(boundary, null)?.id, chaser.id);
wheel.finish = 1;
assert.equal(boundary.bridgeTarget(), far);

// A rider three stations behind at the apex is still alongside. Both
// preview and selected-wheel guidance must leave that rider a lane.
for (let s = 0; s <= length - 5; s += 5)
  assert((roadDistance(s + 5) - roadDistance(s)) * 0.82 > 2.05);
Object.assign(p, { s: 25668, previous: 25668 });
wheel.finish = 0;
place(wheel, 6, 0, 0);
place(passing, -3, 0, 0.75);
boundary.group.splice(0, boundary.group.length, wheel, p, passing);
boundary.maxAdvance = 0;
boundary.rear = false;
assert(Math.abs(boundary.gapMetres(passing)) < 2.05);
for (const id of [null, wheel.id]) {
  boundary.followId = id;
  assert.equal(boundary.draftGuide(wind).high, passing.x - 0.65);
}
