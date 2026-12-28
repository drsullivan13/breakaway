import assert from "node:assert/strict";
import fs from "node:fs";
import { raceGroups, radioPanel } from "./radio.js";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");

const scene = () => {
  const r = race();
  for (const q of r.group) {
    q.s = 6800 - q.id * 3;
    q.v = 6;
  }
  Object.assign(r.p, { s: 7000, x: 0 });
  Object.assign(r.group[1], { s: 7002, x: 0.91 });
  Object.assign(r.group[4], { s: 6970, x: -0.91 });
  Object.assign(r.group[9], { s: 7014, x: -0.91 });
  Object.assign(r.group[16], { s: 7027, x: 0.91 });
  return r;
};
const initial = scene(),
  before = initial.checkpoint();
const { groups, own } = raceGroups(initial);
assert.equal(own, 1);
assert.equal(groups[own].count, 3);
assert.equal(groups[own].allies, 1);
const panel = radioPanel(initial);
assert.match(panel, /Solo #1/);
assert.match(panel, /13 m ahead/);
assert.match(panel, /30 m back/);
assert.equal(initial.checkpoint(), before);
initial.group[16].finish = 12;
assert.match(radioPanel(initial), /1 finished/);

const r = scene();
r.action("KeyR", 4);
assert.equal(r.support().helper.id, 4);
for (const invalid of [0, 10, 999, -1, "4", 1.5]) {
  assert.equal(r.action("KeyR", invalid), false);
  assert.equal(r.support().helper.id, 4);
}
r.group[2].reserve = 0.08;
assert.equal(r.action("KeyR", 2), false);
r.group[3].finish = 1;
assert.equal(r.action("KeyR", 3), false);
assert.equal(r.action("KeyB", 1), false);
assert.equal(r.support().helper.id, 4);
r.gels = 1;
r.action("KeyB", 4);
assert(r.support().mission.resumePace);
r.support().mission.regroup = 0;
const saved = race(JSON.parse(r.checkpoint()));
saved.tick(0.1);
assert.equal(saved.support().helper.id, 4);
saved.action("KeyB", 4);
assert.equal(saved.support().job, "pace");
saved.action("KeyB", 1);
assert.equal(saved.support().mission.resumePace, false);
saved.action("KeyB", 4);
assert.equal(saved.support().helper.id, 4);
saved.action("KeyB");
assert.equal(saved.support().helper, null);
assert.equal(saved.support().supply, 4);

const delivery = scene();
delivery.bottles = 0;
delivery.group[4].s = 7000;
delivery.action("KeyR", 4);
delivery.action("KeyB", 4);
for (let i = 0; i < 60 && !delivery.stats.deliveries; i++) delivery.tick(0.1);
assert.equal(delivery.stats.deliveries, 1);
assert.equal(delivery.bottles, 2);
assert.equal(delivery.support().helper.id, 4);
assert.equal(delivery.support().job, "pace");
const auto = scene();
auto.bottles = 0;
auto.action("KeyB");
assert.equal(auto.support().helper.id, 1);
console.log(
  "Race gaps, roster, selection, reassignments, persistence and delivery passed",
);
