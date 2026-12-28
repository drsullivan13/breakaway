import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { passHand } from "../render/riders/rider-motion.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

function pair(side = 1) {
  const r = race();
  for (const q of r.group) q.s = 1000 - q.id * 3;
  Object.assign(r.p, { s: 3420, x: 0, v: 6 });
  Object.assign(r.group[1], { s: 3420, x: side * 0.92, v: 6 });
  return r;
}
const full = pair();
full.action("KeyB");
assert.equal(full.support().job, "");
assert.equal(full.support().supply, 4);
full.action("KeyR");
full.action("KeyB");
assert.equal(full.support().job, "pace");
full.bottles = 1;
full.action("KeyB");
assert(full.support().mission.resumePace);
full.action("KeyB");
assert.equal(full.support().job, "pace");
assert.equal(full.support().supply, 4);
for (const side of [-1, 1]) {
  const r = pair(side);
  r.gels = 0;
  r.action("KeyB");
  r.tick(0.1);
  assert.equal(r.support().mission.side, side);
  for (let i = 0; i < 8; i++) r.tick(0.1);
  assert(r.support().mission.elapsed > 0.5);
  r.brake = true;
  r.tick(0.1);
  assert.equal(r.support().mission.elapsed, 0);
  r.brake = false;
  r.action("KeyB");
  assert.equal(r.gels, 0);
  assert.equal(r.support().supply, 4);
  assert.equal(r.stats.deliveries, 0);

  const tryAgain = pair(side);
  tryAgain.bottles = 0;
  tryAgain.action("KeyR");
  tryAgain.action("KeyB");
  for (let i = 0; i < 12; i++) tryAgain.tick(0.1);
  const ongoing = race(JSON.parse(tryAgain.checkpoint()));
  assert.equal(
    ongoing.support().mission.elapsed,
    tryAgain.support().mission.elapsed,
  );
  for (let i = 0; i < 15; i++) ongoing.tick(0.1);
  assert.equal(ongoing.bottles, 2);
  assert.equal(ongoing.support().job, "pace");
  assert.equal(ongoing.stats.deliveries, 1);
  for (let i = 0; i < 120; i++) ongoing.tick(0.1);
  assert.equal(ongoing.stats.deliveries, 1);
  assert.equal(ongoing.support().supply, 3);
  assert(ongoing.support().ready);
  ongoing.action("KeyW");
  assert.equal(ongoing.followId, ongoing.support().helper.id);
}
const legacy = pair();
legacy.bottles = 0;
legacy.action("KeyB");
const old = JSON.parse(legacy.checkpoint());
delete old.mission;
const loaded = race(old);
assert.equal(loaded.support().mission.elapsed, 0);
loaded.support().helper.reserve = 0.01;
loaded.tick(0.1);
assert.equal(loaded.support().mission, null);
assert.equal(loaded.bottles, 0);
assert.equal(loaded.support().supply, 4);

for (const bottles of [0, 1, 2])
  for (let i = 0; i <= 100; i++) {
    const items = [];
    for (const giving of [false, true]) {
      const side = giving ? -1 : 1;
      const hand = new Vector3(0.208 * side, 0.958, -0.579);
      passHand(
        hand,
        new Vector3(0.45 * side, 1.294, 0.018),
        i / 100,
        side,
        giving,
        bottles,
        (...args) => items.push(args),
      );
      assert(Number.isFinite(hand.length()));
    }
    assert(items.length <= 1);
    if (i >= 20 && i < 87)
      assert.equal(items[0][0], bottles === 2 ? "gelPacket" : "bidon");
  }
console.log(
  "Full stock, cancellation, interrupted passes, resuming, pace, wheel choice and equipment passed",
);

for (const [start, warm, pace] of [
  [0, 0, false],
  [0, 50, true],
  [0, 50, false],
  [0, 150, false],
  [6010, 120, false],
  [15100, 50, false],
  [48500, 130, false],
  [60300, 30, false],
  [7000, 50, true],
]) {
  const r = race();
  for (const q of r.group) q.s += start;
  if (pace) r.action("KeyR");
  for (let j = 0; j < warm * 10; j++) r.tick(0.1);
  r.bottles = 0;
  r.action("KeyB");
  const began = r.time;
  let last;
  for (let i = 0; i < 1500 && !r.bottles; i++) {
    const h = r.support().helper;
    assert(h);
    last = [h.s - r.p.s, h.x - r.p.x, h.v - r.p.v];
    r.tick(0.1);
  }
  assert.equal(r.bottles, 2);
  assert.equal(r.stats.deliveries, 1);
  assert(
    Math.abs(last[0]) < 0.45 &&
      Math.abs(last[1]) < 1.16 &&
      Math.abs(last[2]) < 0.55,
  );
  assert.equal(r.support().job, pace ? "pace" : "");
  console.log("Delivery", start, warm, (r.time - began).toFixed(1) + "s");
}
