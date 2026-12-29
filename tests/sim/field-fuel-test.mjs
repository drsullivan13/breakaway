import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import {
  fieldFeed,
  fieldStores,
  fieldConsumption,
  consume,
  nutritionFactor,
} from "../../src/sim/nutrition.js";
const { race } = await import("../../src/race.js");
const flat = () => 0;
function rider() {
  const q = race().group.find((q) => q.id === 8);
  q.s = 12000;
  q.v = 6;
  q.watts = 305;
  q.stores.water = 0.4;
  return q;
}
function feed(q, bend = flat, grade = flat, busy = false) {
  fieldFeed(q, 1200, 0.05, busy, bend, grade);
}
for (const change of [
  { passId: 5 },
  { watts: 500 },
  { attacking: true },
  { chasing: true },
  { tuck: true },
  { s: 63900 },
  { v: 14 },
  { stand: 0.35 },
  { crossSpeed: 0.7 },
  { sprintGrip: true },
  { pulling: true },
]) {
  const q = Object.assign(rider(), change);
  feed(q);
  assert(!q.feed);
  assert.equal(q.stores.sips, 8);
}
const q = rider();
feed(q, (x) => (x > 12025 ? 0.12 : 0));
assert(!q.feed);
feed(q, flat, (x) => (x > 12025 ? -0.04 : 0));
assert(!q.feed);
feed(q, flat, flat, true);
assert(!q.feed);
feed(q);
assert(q.feed.drink);
assert.equal(q.stores.sips, 7);
assert.equal(q.stores.water, 0.4 + 0.45 / 4);
feed(q);
assert.equal(q.stores.sips, 7);
const model = race();
model.water = q.stores.water;
for (let i = 0; i < 100; i++) {
  fieldConsumption(q, 0.1);
  consume(model, q.watts, 0.1);
}
assert.equal(q.stores.water, model.water);
assert.equal(q.stores.food, model.food);
assert(!q.feed);
q.stores.water = 1;
q.stores.food = 0.3;
feed(q);
assert.equal(q.feed.drink, false);
assert.equal(q.stores.gels, 2);
fieldConsumption(q, 4);
q.stores.sips = 0;
q.stores.water = 0.1;
feed(q);
assert.equal(q.stores.services, 3);
assert.equal(q.stores.sips, 7);
fieldConsumption(q, 5);
q.stores.services = q.stores.sips = q.stores.water = 0;
feed(q);
assert(!q.feed);
assert(nutritionFactor(q.stores) < 0.6);
const r = race(),
  a = r.group.find((q) => q.id === 8);
Object.assign(a, rider());
feed(a);
const saved = JSON.parse(r.checkpoint());
const loaded = race(saved);
const b = loaded.group.find((q) => q.id === 8);
assert.deepEqual(b.feed, a.feed);
assert.deepEqual(b.stores, a.stores);
for (let i = 0; i < 50; i++) loaded.tick(0.1);
assert(!b.feed);
assert.equal(b.stores.sips, 7);
assert.equal(loaded.support().supply, 4);
for (const row of saved.riders) {
  delete row.stores;
  delete row.feed;
}
assert.deepEqual(
  race(saved).group.find((q) => q.id === 8).stores,
  fieldStores(8),
);
console.log(
  "Road preview, tactical exclusions, shared rates, finite restocks, saves and legacy inventory passed",
);
const { elbowRoom } = await import("../../src/sim/nutrition.js");
const me = { previous: 100, x: 0, v: 7 };
const left = { previous: 100, x: -0.83, v: 7 },
  right = { previous: 100, x: 0.85, v: 7 };
assert(elbowRoom([left, me], 1));
assert(!elbowRoom([left, me, right], 1));
assert(!elbowRoom([right, me], 1));
assert(elbowRoom([me, { ...right, previous: 97 }], 0));
assert(!elbowRoom([me, { ...right, previous: 97, v: 9 }], 0));
assert(elbowRoom([{ ...right, x: 1.3 }, me], 1));
console.log("Side-by-side and closing wheel checks passed");
// Isolate a rider on the same road with and without usable supplies.
function soloPower(dry) {
  const sim = race();
  const other = sim.group.find((q) => q.id === 8);
  sim.group.splice(0, sim.group.length, other, sim.p);
  other.s = 1000;
  other.v = 4;
  other.stores.water = dry ? 0 : 1;
  other.stores.sips = other.stores.services = 0;
  sim.tick(0.05);
  assert.equal(other.stores.limited, dry ? 0.05 : 0);
  return other.watts;
}
const fullPower = soloPower(false);
assert(fullPower > 0);
assert(Math.abs(soloPower(true) / fullPower - 0.57) < 1e-8);
console.log("Empty water limits simulated power to 57 percent");
const { Vector3: V } = await import("three");
const { balance, grip } = await import("../../src/render/riders/cycling-motion.js");
const { feedPose, feedHand } = await import("../../src/render/riders/rider-motion.js");
let maxReach = 0,
  minReach = 1;
for (const r of race().group) {
  if (!r.id) continue;
  const breadth = 0.925 + ((r.id * 37) % 15) * 0.01;
  const scale = 0.955 + ((r.id * 11) % 10) * 0.01;
  r.watts = 320;
  for (const [drink, slot] of [
    [true, 1],
    [false, 0],
    [false, 1],
    [false, 2],
  ]) {
    for (let i = 0; i <= 100; i++) {
      r.phase = r.id + i * 0.3;
      r.feed = { drink, slot, elapsed: i, duration: 100 };
      const pose = feedPose(r),
        b = balance(r, pose.lean, pose.reach, scale, i * 0.04);
      const shoulder = new V(
        b.sx + 0.175 * breadth * b.rightX,
        b.sy + 0.175 * breadth * b.rightY,
        b.sz + 0.175 * breadth * b.rightZ,
      );
      const h = grip(new V(), 1, 0),
        items = [];
      feedHand(
        h,
        pose,
        0,
        (key, c, x, y, z, w, height, d, pitch) =>
          items.push({ key, x, y, z, pitch }),
        b.sy + 0.018,
        b.sz,
        b.headX,
        b.headRoll,
        b,
        -0.11,
      );
      const length = h.distanceTo(shoulder);
      minReach = Math.min(length, minReach);
      maxReach = Math.max(length, maxReach);
      if (drink) assert.equal(items.length, 1);
      if (i === 50) {
        const { x, y, z, pitch } = items[0];
        const tip = new V(x, y, z).add(
          new V(0, drink ? 0.105 : 0.054, 0).applyAxisAngle(
            new V(1, 0, 0),
            pitch,
          ),
        );
        const lip = new V(0, -0.075, -0.106)
          .applyAxisAngle(new V(0, 0, 1), b.headRoll)
          .applyAxisAngle(new V(1, 0, 0), 0.04)
          .add(new V(b.headX, b.sy + 0.099, b.sz - 0.122));
        assert(tip.distanceTo(lip) < 1e-6);
      }
    }
  }
}
console.log({ minReach, maxReach });
assert(minReach > 0.22 && maxReach < 0.619);
