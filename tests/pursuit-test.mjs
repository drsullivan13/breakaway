import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { pursuitTracker } from "../pursuit.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

function setup() {
  const r = race();
  for (const q of r.group) q.s += 6540;
  Object.assign(r.p, { s: 7000, x: 0, v: 5.5 });
  Object.assign(r.group[9], {
    s: 7025, x: 0.63, v: 5.5, attacking: true, attackUntil: 9,
  });
  r.power = 390;
  const track = pursuitTracker();
  return { r, read: () => track(r, r.bridgeTarget()) };
}
for (const hz of [8, 30, 60, 120]) {
  const { r, read } = setup();
  assert.deepEqual(read(), {
    id: 9, bib: 10, gap: 25, state: "attack", label: "Attack",
  });
  r.action("KeyA", 9);
  assert.equal(read().label, "Chasing");
  let closing = false;
  while (r.bridgeId !== null && r.time < 40) {
    r.tick(1 / hz);
    const cue = read();
    assert.equal(cue.id, 9);
    closing ||= cue.label === "Closing";
  }
  assert(closing);
  assert.equal(read()?.label, "On wheel");
  assert.equal(r.followId, 9);
  for (let i = 0; i < 2.5 * hz; i++) r.tick(1 / hz);
  assert.equal(read(), null);
  assert.equal(r.power, 390);
}
{
  const { r, read } = setup();
  assert.equal(read().id, 9);
  Object.assign(r.group[16], {s: 7015, v: 6, attacking: true});
  r.action("KeyA", 9);
  assert.equal(r.bridgeId, null);
  assert.equal(read().bib, 1);
  r.action("KeyA", 16);
  assert.equal(read().label, "Opening");
  r.time += 2;
  r.group[16].s += 0.6;
  assert.equal(read().label, "Opening");
  r.time += 2;
  assert.equal(read().label, "Chasing");
  r.action("KeyA");
  assert.equal(read().state, "attack");
  r.group[9].attacking = r.group[16].attacking = false;
  assert.equal(read(), null);
  r.action("KeyA");
  assert.equal(read().state, "chase");
}
// A crowded chase can still reach its target before the deadline.
{
  const { r, read } = setup();
  for (let i = 10; i < 17; i++)
    Object.assign(r.group[i], {
      s: 7029 + (i - 10) * 2.75,
      x: (i % 2) * 1.25 - 0.4,
      v: 5.5,
    });
  r.action("KeyA", 9);
  let cue = read();
  while (r.bridgeId !== null && r.time < 40) {
    r.tick(0.1);
    cue = read();
  }
  assert.equal(cue?.state, "wheel");
  assert.equal(r.followId, 9);
  assert.equal(r.stats.catches, 1);
  assert.equal(r.power, 390);
}
// Keep a fixed gap so changes to traffic cannot turn expiry into a catch.
{
  const { r, read } = setup();
  const target = r.group[9];
  r.action("KeyA", 9);
  assert.equal(r.bridgeId, 9);
  const deadline = r.bridgeUntil;
  while (r.bridgeId !== null && r.time < 40) {
    target.s = r.p.s + 25;
    r.tick(0.1);
    assert.notEqual(read()?.state, "wheel");
  }
  assert(r.time >= deadline && r.time <= deadline + 0.101);
  assert.equal(r.bridgeId, null);
  assert.equal(r.followId, null);
  assert.equal(r.power, 390);
  assert.equal(r.stats.catches, 0);
}
console.log("Attack, gap trend, target change and wheel confirmation passed");
