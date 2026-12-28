import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { pursuitTracker } from "../pursuit.js";
global.fetch = fetchAsset;
const { race, roadDistance } = await import("../race.js");
function setup(gap, saved) {
  const r = race(saved),
    p = r.p,
    c = r.group[8],
    q = r.group[29];
  r.group.splice(0, 176, p, c, q);
  if (!saved) {
    r.nextMove = 100;
    for (const [b, delta, x] of [
      [p, 10, 0.6],
      [q, gap, 0],
      [c, 0, 0],
    ])
      Object.assign(b, { s: 56000 + delta, v: 4.8, x });
    r.power = 540;
  }
  return { r, p, c, q };
}
for (const hz of [10, 20, 60, 120])
  for (const gap of [-8, 3, 13]) {
    const { r, p, c, q } = setup(gap),
      track = pursuitTracker();
    let copy;
    const helper = gap === 3;
    const responder = helper ? q : c;
    for (let i = 0; i < hz * 15; i++) {
      r.tick(1 / hz);
      if (copy) copy.r.tick(1 / hz);
      assert(!(q.chasing && c.chasing));
      if (i === 0) assert(!q.chasing && !c.chasing);
      if (i === 2 * hz) {
        assert(responder.chasing);
        assert.equal(responder.markId, 0);
        assert.equal(track(r, null), null);
        r.rear = true;
        const cue = track(r, null);
        assert.equal(cue.label, helper ? "Pacer chasing" : "Leader chasing");
        assert.equal(cue.bib, responder.id + 1);
        assert.equal(cue.gap, Math.round(roadDistance(p.s) - roadDistance(responder.s)));
        r.rear = false;
        copy = setup(gap, JSON.parse(r.checkpoint()));
      }
      if (i === hz * 8 && helper) {
        assert.equal(c.wheelId, q.id);
        assert(c.draft > 0.3 && c.watts < q.watts);
      }
    }
    for (const rider of [q, c, p]) {
      const other = copy.r.group.find((b) => b.id === rider.id);
      for (const key of ["s", "x", "watts", "reserve", "markId", "chasing"])
        assert.equal(rider[key], other[key]);
    }
    if (helper) assert(q.s - c.s > 2 && q.s - c.s < 5);
    if (gap === -8) assert(p.s - c.s < 30);
    console.log(hz, gap, (p.s - c.s).toFixed(2));
  }
for (const tired of [true, false]) {
  const { r, q, c } = setup(3);
  if (tired) q.reserve = 0.05;
  else r.power = 420;
  for (let i = 0; i < 60; i++) r.tick(0.05);
  assert.equal(c.chasing, tired);
  assert(!q.chasing);
}
const { r, q, c } = setup(3);
r.rear = true;
const track = pursuitTracker();
for (let i = 0; i < 45; i++) r.tick(0.05);
q.reserve = 0.04;
for (let i = 0; i < 45; i++) r.tick(0.05);
assert(c.chasing && !q.chasing);
assert.equal(track(r, null).label, "Leader chasing");
r.power = 280;
for (let i = 0; i < 100; i++) r.tick(0.05);
assert.equal(track(r, null), null);
console.log("Pacer handover, threshold and chase release passed");

// Each captain sees the furthest rival in (1.5, 32] metres. A teammate
// skipped by one captain can still be the next captain's first choice.
for (const [gap, expected] of [
  [32.01, 0],
  [32, 17],
  [1.5, -1],
  [1.51, 17],
]) {
  const r = race();
  const captain = r.group[8],
    other = r.group[16],
    rival = r.group[17],
    teammate = r.group[29];
  r.group.splice(0, 176, captain, other, teammate, rival, r.p);
  r.nextMove = 100;
  r.p.attackUntil = gap > 10 ? 10 : 0;
  for (const [q, delta, x] of [
    [r.p, 10, -1],
    [captain, 0, 0],
    [other, 0, -1],
    [rival, gap, 1],
    [teammate, 32, -1],
  ])
    Object.assign(q, { s: 56000 + delta, x, v: 4.8 });
  teammate.attackUntil = rival.attackUntil = 10;
  r.tick(0.05);
  assert.equal(captain.markId, expected);
  assert.equal(other.markId, teammate.id);
}
