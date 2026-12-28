import fs from "node:fs";
import assert from "node:assert/strict";
import { escape } from "./relay-scenario.mjs";
global.fetch = async (f) => new Response(fs.readFileSync(f));
const { race } = await import("./race.js");
for (const wind of [0, -1, 1]) {
  const r = escape(race, wind);
  let old,
    turns = 0,
    done = 0,
    min = 50;
  for (let i = 0; i < 1200; i++) {
    r.tick(0.125);
    const row = r.relay;
    if (row && old !== row.off) {
      console.log(
        r.time,
        row.line,
        row.off,
        r.group
          .slice(0, 3)
          .map((q) => [
            q.id,
            +(q.s - r.group[0].s).toFixed(2),
            +q.x.toFixed(2),
          ]),
      );
      if (row.off >= 0) turns++;
      else if (old >= 0) done++;
    }
    if (!row && old !== undefined) console.log("lost", r.time);
    old = row?.off;
    for (const a of r.group)
      for (const b of r.group)
        if (a !== b && Math.abs(a.s - b.s) < 1.95)
          min = Math.min(min, Math.abs(a.x - b.x));
  }
  assert(turns >= 2 && done >= 1 && min >= 0.66);
  console.log({ wind, turns, done, min });
}
import { elbowCue } from "./relay.js";
import { Vector3 } from "three";
import { bendElbow } from "./rider-motion.js";
for (const dt of [1 / 60, 0.05, 0.1, 0.125]) {
  const r = escape(race);
  for (let i = 0; i < 100 / dt && r.relay?.signal === undefined; i++)
    r.tick(dt);
  const row = r.relay;
  assert(row?.signal);
  const id = row.line[0],
    side = -row.side;
  assert(elbowCue(row, id, side, row.signal + 0.24) > 0.99);
  assert.equal(elbowCue(row, id, -side, row.signal + 0.24), 0);
  const hand = new Vector3(0.208 * side, 0.958, -0.579),
    shoulder = new Vector3(0.175 * side, 1.36, -0.242);
  const a = new Vector3(),
    b = new Vector3();
  bendElbow(shoulder, hand, side, a);
  bendElbow(shoulder, hand, side, b, 0, 1);
  assert((b.x - a.x) * side > 0.03);
  assert(Math.abs(b.distanceTo(hand) - 0.315) < 1e-6);
  assert(Math.abs(b.distanceTo(shoulder) - 0.304) < 1e-6);
  const last = r.group.find((q) => q.id === row.line.at(-1));
  Object.assign(r.p, { s: last.s - 2.85, v: last.v, x: last.x });
  r.power = 490;
  r.followId = last.id;
  let switched = false;
  for (let i = 0; i < 17 / dt; i++) {
    r.tick(dt);
    const q = r.group.find((q) => q.id === id);
    if (r.relay?.off === id && !switched) {
      const copy = race(JSON.parse(r.checkpoint()));
      assert.deepEqual(copy.relay, r.relay);
      copy.tick(dt);
      assert.equal(copy.relay.off, id);
      switched = true;
    }
    if (Math.abs(q.s - r.p.s) < 1.95) assert(Math.abs(q.x - r.p.x) >= 0.66);
    assert.equal(r.followId, last.id);
  }
  assert(switched);
  assert(r.group.find((q) => q.id === id).s < r.p.s - 2);
}
for (const station of [18500, 55000]) {
  const r = escape(race, 0, station);
  r.tick(0.1);
  assert(!r.relay);
}
const traffic = escape(race);
traffic.tick(0.1);
assert(traffic.relay);
traffic.p.s = traffic.group[1].s;
traffic.p.x = 1.2;
traffic.tick(0.1);
assert(!traffic.relay);
console.log(
  "Elbow motion, player clearance, save recovery, traffic and exclusion zones passed",
);
