import fs from "node:fs";
import assert from "node:assert/strict";
import { setup } from "./climb-scenario.mjs";
import { climbPlanner } from "./climb.js";
import { pursuitTracker } from "./pursuit.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race, grade, roadBend, shoulder } = await import("./race.js");
for (const hz of [8, 20, 30, 60, 120]) {
  const { r, c, q } = setup(race);
  const track = pursuitTracker();
  let sheltered = 0,
    peel = 0,
    jump = 0,
    passed = false,
    save;
  r.followId = null;
  for (let i = 0; i < hz * 25; i++) {
    r.tick(1 / hz);
    const cue = track(r, r.bridgeTarget());
    const d = q.s - c.s;
    if (i === hz * 5) {
      assert(c.draft > 0.3 && q.watts > c.watts);
      assert.equal(cue?.state, "pace");
      assert.equal(cue.id, q.id);
    }
    if (c.draft > 0.25) sheltered += 1 / hz;
    if (!peel && r.climbTurn?.exit != null) {
      peel = r.time;
      assert.equal(cue?.label, "Peeling off");
      save = JSON.parse(r.checkpoint());
    }
    if (!jump && c.attacking) {
      jump = r.time;
      assert(Math.abs(q.x - c.x) > 0.8);
      assert.equal(cue?.state, "attack");
      assert.equal(cue.id, c.id);
    }
    if (Math.abs(d) < 1.9) assert(Math.abs(c.x - q.x) > 0.8);
    if (d < -2.3 && q.watts < 260 && c.attacking) passed = true;
  }
  assert(sheltered > 14 && peel > 16 && jump > peel && jump < 21 && passed);
  const resumed = setup(race, save);
  while (resumed.r.time < r.time - 0.1 / hz) resumed.r.tick(1 / hz);
  for (const key of ["s", "x", "watts", "attackUntil"])
    assert.equal(resumed.c[key], c[key]);
  console.log(hz, "Hz", { peel, jump, sheltered });
}
for (const mode of [
  "boxed",
  "left",
  "right",
  "tired",
  "chase",
  "lost",
  "bend",
  "interrupted",
  "no rival",
]) {
  const { r, c, q } = setup(race);
  const byId = [],
    pilots = [];
  for (const b of r.group) byId[b.id] = b;
  pilots[c.team] = q;
  const plan = climbPlanner({
    grade,
    roadBend: () => (mode === "bend" ? 0.5 : 0),
    shoulder,
  });
  if (mode === "no rival") r.group.splice(2);
  plan(r, byId, pilots);
  if (mode === "bend" || mode === "no rival") {
    assert(!r.climbTurn);
    continue;
  }
  assert(r.climbTurn);
  r.time = r.climbTurn.end + 0.01;
  if (mode === "chase") q.chasing = true;
  if (mode === "tired") q.reserve = 0.15;
  if (mode === "interrupted") r.nextMove = r.time + 10;
  if (mode === "lost") q.s = c.s + 9;
  if (["left", "boxed"].includes(mode))
    Object.assign(r.group[4], { s: q.s, x: -1 });
  if (["right", "boxed"].includes(mode))
    Object.assign(r.group[5], { s: q.s, x: 1 });
  plan(r, byId, pilots);
  if (mode === "boxed") {
    assert.equal(r.climbTurn.exit, null);
    r.time += 9;
    plan(r, byId, pilots);
    assert(!r.climbTurn);
  } else if (mode === "left") assert(r.climbTurn.exit > 0);
  else if (mode === "right") assert(r.climbTurn.exit < 0);
  else assert(!r.climbTurn);
}
console.log(
  "Blocked or occupied exits, isolation, bend, reserve, chase and disruption passed",
);

// Cover must lock onto the attacking captain and ignore a stale tap on
// the pacer's old label, even on an accelerated simulation step.
for (const hz of [8, 20, 60]) {
  const { r, c, q } = setup(race);
  r.followId = null;
  while (!c.attacking && r.time < 21) r.tick(1 / hz);
  assert.equal(r.bridgeTarget()?.id, c.id);
  r.action("KeyA", q.id);
  assert.equal(r.bridgeId, null);
  r.action("KeyA", c.id);
  assert.equal(r.bridgeId, c.id);
  for (let i = 0; i < hz * 4 && r.followId !== c.id; i++) r.tick(1 / hz);
  assert.equal(r.followId, c.id);
  assert.equal(r.stats.catches, 1);
}
console.log("Cover targets the captain and catches their wheel");
