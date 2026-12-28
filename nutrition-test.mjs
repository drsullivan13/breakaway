import fs from "node:fs";
import assert from "node:assert/strict";
import {
  consume,
  forecast,
  nutritionFactor,
  nutritionCue,
  nutritionPanel,
} from "./nutrition.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
const { report } = await import("./telemetry.js");
for (const power of [0, 180, 350, 580]) {
  for (const dt of [0.01, 0.125]) {
    const r = race();
    r.food = 0.32;
    r.water = 0.28;
    consume(r, power, dt);
    const start = forecast(r);
    for (let i = 0; i < 120 / dt; i++) consume(r, power, dt);
    const end = forecast(r);
    for (const k of ["water", "food"]) {
      if (!power && k === "food") assert.equal(end[k], Infinity);
      else assert(Math.abs(start[k] - end[k] - 120) < 1e-5);
    }
    assert.equal(nutritionFactor(r), 1);
  }
}
const r = race();
r.p.watts = 325;
r.water = 0.2;
r.food = 0.19;
assert.equal(nutritionCue(r), "Eat a gel");
r.food = 0.55;
assert.equal(nutritionCue(r), "Drink now");
r.bottles = 0;
assert.match(nutritionCue(r), /request supplies/);
r.action("KeyB");
assert.match(nutritionCue(r), /delivery pending/);
r.action("KeyB");
for (const q of r.group) if (q.team === 0 && q !== r.p) q.reserve = 0.08;
assert.match(nutritionCue(r), /no helper/);
const saved = JSON.parse(r.checkpoint());
saved.stores = 0;
const empty = race(saved);
assert.match(nutritionCue(empty), /no deliveries/);
empty.bridgeId = 8;
empty.action("KeyD");
assert.equal(empty.bridgeId, 8);
assert.match(empty.msg, /no deliveries/);
const test = race();
test.food = test.water = 0.05;
test.bridgeId = 8;
test.action("KeyD");
assert.equal(test.bridgeId, null);
test.action("KeyF");
test.action("KeyD");
assert.equal(test.bottles, 1);
assert.equal(test.gels, 2);
assert.equal(test.p.nextFeed.drink, false);
assert.equal(nutritionCue(test), "");
test.tick(0.1);
const resumed = race(JSON.parse(test.checkpoint()));
assert.deepEqual(forecast(test), forecast(resumed));
assert.equal(resumed.stats.bottlesUsed, 1);
assert.equal(resumed.stats.gelsUsed, 1);
resumed.water = 0;
resumed.food = 0.5;
assert.equal(nutritionFactor(resumed), 0.57);
consume(resumed, 120, 4);
consume(resumed, 0, 2);
// The opening 0.1 seconds before the first sip also count.
assert.equal(resumed.stats.limited, 4.1);
assert.match(nutritionPanel(resumed), /Power limited/);
assert.match(
  report(resumed, (t) => String(t)),
  /Low fuel or water<b>4/,
);
console.log(
  "Consumption rates, requests, feeding queue, saves, power and report passed",
);
