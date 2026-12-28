import assert from "node:assert/strict";
import fs from "node:fs";
import {
  availableWater,
  availableFood,
  consume,
  nutritionCue,
  nutritionFactor,
  nutritionPanel,
  fieldConsumption,
  fieldFeed,
} from "./nutrition.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
const near = (a, b) => assert(Math.abs(a - b) < 1e-8, a + " != " + b);
function setup() {
  const r = race();
  r.group.splice(1);
  Object.assign(r.p, { s: 14400, x: 0, v: 6.6 });
  r.water = r.food = 0.05;
  const before = nutritionFactor(r);
  r.action("KeyD");
  r.action("KeyF");
  near(nutritionFactor(r), before);
  near(availableFood(r), 0.05);
  near(availableWater(r), 0.05);
  assert.equal(r.bottles, 1);
  assert.equal(r.gels, 2);
  assert.match(nutritionPanel(r), /Absorption left/);
  return r;
}
for (const hz of [8, 30, 60, 144]) {
  const r = setup();
  for (let i = 1; i <= hz * 8; i++) {
    r.tick(1 / hz);
    if (i === hz) near(r.pendingWater, 0.45);
    if (i === 3 * hz) assert(r.pendingWater < 0.45);
    if (i === 5 * hz) near(r.pendingFood, 0.45);
  }
  assert(r.pendingFood < 0.45);
  assert.equal(nutritionCue(r), "Power limited · absorbing");
  const saved = race(JSON.parse(r.checkpoint()));
  saved.group.splice(1);
  for (let i = 0; i < hz; i++) for (const ride of [r, saved]) ride.tick(1 / hz);
  for (const k of ["food", "water", "pendingFood", "pendingWater"])
    assert.equal(r[k], saved[k]);
  assert.equal(r.p.v, saved.p.v);
  for (let i = 0; i < hz * 180; i++) consume(r, 300, 1 / hz);
  assert.equal(r.pendingWater, 0);
  assert(r.pendingFood > 0);
  assert.equal(nutritionFactor(r), 1);
  for (let i = 0; i < hz * 180; i++) consume(r, 300, 1 / hz);
  assert.equal(r.pendingFood, 0);
  assert.doesNotMatch(nutritionPanel(r), /Absorption left/);
  near(availableWater(r), saved.water - 360 * 0.00029);
  near(availableFood(r), saved.food - (360 * 300) / 1020000);
}
const q = race().group[8];
Object.assign(q, { s: 12000, v: 6, watts: 300 });
q.stores.water = 0.09;
fieldFeed(
  q,
  100,
  0,
  false,
  () => 0,
  () => 0,
);
near(availableWater(q.stores), 0.09);
assert(nutritionFactor(q.stores) < 1);
fieldConsumption(q, 50);
assert.equal(q.stores.pendingWater, 0);
assert.equal(nutritionFactor(q.stores), 1);
console.log(
  "Delayed uptake, queued doses, reuse after save and rider parity passed",
);
