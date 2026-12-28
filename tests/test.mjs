import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
let r = race(null, process.argv.includes("--grid") ? "grid" : "rolling");
const actions = {
  sprint: new Set(),
  breakaway: new Set(),
  leadAttack: new Set(),
  chase: new Set(),
  pull: new Set(),
};
console.time("simulation");
for (let i = 0; i < 120000 && !r.p.finish; i++) {
  if (r.water < 0.5) r.action("KeyD");
  if (r.food < 0.5) r.action("KeyF");
  if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
  r.tick(0.125);
  if (i % 8 === 0)
    for (const q of r.group) {
      if (q.attacking)
        actions[
          q.kickAt != null ? "sprint" : q.id % 8 ? "breakaway" : "leadAttack"
        ].add(q.id);
      if (q.chasing) actions.chase.add(q.id);
      if (q.pulling) actions.pull.add(q.id);
    }
}
console.timeEnd("simulation");
console.log(
  r.p,
  r.rank,
  r.food,
  r.water,
  r.group.filter((x) => x.finish).length,
);
if (!r.p.finish || r.group.some((x) => !Number.isFinite(x.s)))
  throw Error("invalid race");
import assert from "node:assert/strict";
for (const [name, ids] of Object.entries(actions)) {
  console.log(name, ids.size);
  assert(ids.size > 0, name);
}
let time = r.time;
while (!r.group.every((q) => q.finish) && r.time < 20000) r.tick(0.125, true);
assert.equal(r.group.filter((q) => q.finish).length, 176);
console.log("All riders finished by", r.time, "player", time);
const run = race();
run.action("KeyR");
for (let i = 0; i < 500; i++) run.tick(0.1);
assert(run.p.draft > 0);
run.bottles = 0;
run.action("KeyB");
for (let i = 0; i < 1500; i++) run.tick(0.1);
assert.equal(run.bottles, 2);
run.action("KeyT");
const copy = race(JSON.parse(run.checkpoint()));
assert.deepEqual(copy.p, run.p);
assert.equal(copy.tuck, true);
assert.equal(copy.time, run.time);
copy.tick(0.1);
assert(copy.p.watts <= 220);
const { shoulder, places, verge } = await import("../race.js");
assert.equal(verge.length, 13001 * 6);
assert.equal(Object.values(places.homes).flat().length, 1264);
let narrow = 0,
  wide = 0;
for (let s = 0; s <= 65000; s += 5) {
  const edge = shoulder(s);
  assert.ok(edge >= 2.47 && edge <= 4.19);
  assert.ok(Math.abs(edge - shoulder(s - 1)) < 0.12);
  if (edge < 2.5) narrow = s;
  if (edge > 3.6) wide = s;
}
assert.ok(narrow && wide);
const turn = race();
turn.group.splice(1);
turn.p.s = narrow;
turn.steer = 1;
turn.action("KeyT");
turn.tick(0.1);
assert.ok(turn.p.posture > 0 && turn.p.posture < 1);
for (let i = 0; i < 100; i++) {
  turn.tick(0.1);
  assert.ok(Math.abs(turn.p.x) < shoulder(turn.p.s) - 0.45);
}
assert.equal(turn.p.posture, 1);

const sprint = race();
sprint.power = 580;
sprint.weather = 2;
sprint.action("KeyR");
for (let i = 0; i < 12; i++) sprint.tick(0.1);
assert.equal(sprint.p.stand, 1);
const saved = JSON.parse(sprint.checkpoint());
assert.equal(saved.job, "pace");
const restored = race(saved);
assert.equal(restored.weather, 2);
assert.equal(JSON.parse(restored.checkpoint()).helperId, saved.helperId);
restored.brake = true;
for (let i = 0; i < 10; i++) restored.tick(0.1);
assert.equal(restored.p.stand, 0);
assert.deepEqual(
  r.stats.splits.map((x) => x.km),
  [15, 37, 65],
);
assert.ok(r.timing.slice(1).every((v, i) => v > r.timing[i]));
assert.equal(r.gap(), r.p.finish - r.timing[1300]);
assert.ok(r.stats.sheltered > 0 && r.stats.work > 0 && r.stats.deliveries > 0);
assert.ok(r.stats.climbing > 3050 && r.stats.climbing < 3150);
const past = race(JSON.parse(r.checkpoint()));
assert.deepEqual(past.stats, r.stats);
assert.deepEqual(past.timing, r.timing);
const testEscort = race();
for (let i = 0; i < 5000; i++) testEscort.tick(0.1);
assert(testEscort.p.s > 1500);
assert(
  testEscort.group.some(
    (q) => q.id > 0 && q.id <= 2 && Math.abs(q.s - testEscort.p.s) < 50,
  ),
);
// A feed action survives a save and does not consume another item on resume.
const feed = race();
feed.action("KeyD");
assert.equal(feed.p.feed, undefined);
feed.water = feed.food = 0.3;
feed.action("KeyD");
feed.tick(0.1);
feed.action("KeyF");
assert.equal(feed.bottles, 1);
assert.equal(feed.gels, 2);
assert.equal(feed.p.feed.drink, true);
const during = race(JSON.parse(feed.checkpoint()));
for (let i = 0; i < 42; i++) during.tick(0.1);
assert.equal(during.p.feed.drink, false);
for (let i = 0; i < 33; i++) during.tick(0.1);
assert.equal(during.p.feed, null);
assert.equal(during.bottles, 1);
assert.equal(during.gels, 2);
const { feedHand, feedPose, bendElbow } = await import("../render/riders/rider-motion.js");
const { Vector3 } = await import("three");
for (const drink of [true, false]) {
  for (let i = 0; i <= 100; i++) {
    const pose = feedPose({
      feed: { drink, elapsed: i, duration: 100, slot: 1 },
    });
    const hand = new Vector3(0.208, 0.958, -0.579),
      elbow = new Vector3();
    const sy = 1.403 - (drink ? pose.down * 0.2 : 0);
    const shoulder = new Vector3(0.175, sy - 0.036, -0.274);
    const objects = [];
    feedHand(hand, pose, 1, (key, ...rest) => objects.push(key), sy, -0.274);
    if (drink) assert.equal(objects.filter((x) => x === "bidon").length, 2);
    bendElbow(shoulder, hand, 1, elbow);
    assert.ok(Number.isFinite(elbow.length()));
    assert.ok(elbow.distanceTo(hand) < 0.36);
    if (!i || i === 100)
      assert.ok(hand.distanceTo(new Vector3(0.208, 0.958, -0.579)) < 1e-5);
  }
}

const { at, grade, roadSlope, roadBend } = await import("../race.js");
let gain = 0;
for (let s = 0; s <= 65000; s += 5) {
  gain += Math.max(0, at(s) - at(s - 5));
  assert(Math.abs(grade(s)) < 0.15, "Stage gradient near " + s);
  assert(Math.abs(roadSlope(s)) < 0.16, "Mesh slope near " + s);
  assert(Number.isFinite(roadBend(s)), "Mesh bend near " + s);
}
for (const [s, height] of [
  [0, 630],
  [15000, 1645],
  [37000, 1580],
  [65000, 2215],
]) {
  assert(Math.abs(at(s) - height) < 0.01);
}
assert.equal(Math.round(gain), 3108);
assert(fs.readFileSync("index.html", "utf8").includes("3,108 <sub>m</sub>"));

const sit = race();
sit.action("KeyW");
assert.notEqual(sit.followId, null);
for (let i = 0; i < 50; i++) {
  sit.tick(0.1);
  assert(sit.p.watts <= sit.power);
}
assert(sit.p.draft > 0.1);
const held = race(JSON.parse(sit.checkpoint()));
assert.equal(held.followId, sit.followId);
held.steer = 1;
held.tick(0.1);
assert.equal(held.followId, null);
sit.brake = true;
sit.tick(0.1);
assert.equal(sit.followId, null);
const solo = race();
solo.group.splice(1);
solo.action("KeyW");
assert.equal(solo.followId, null);
const lost = race();
lost.action("KeyW");
lost.group.find((q) => q.id === lost.followId).s += 40;
lost.tick(0.1);
assert.equal(lost.followId, null);
