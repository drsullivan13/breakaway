import assert from "node:assert/strict";
import { pursuitTracker } from "./pursuit.js";
import fs from "node:fs";
import { elbowCue } from "./relay.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race, airflow } = await import("./race.js");
function scenario(wind = 0, id = 1) {
  const r = race();
  r.power = 330;
  r.wind = wind;
  for (const q of r.group)
    Object.assign(q, { s: 13000 - q.id * 3, v: 6, x: 0 });
  r.p.s = 14490;
  const h = r.group[id];
  h.s = r.p.s + 2.75;
  r.action("KeyR", id);
  r.action("KeyW");
  assert.equal(r.followId, id);
  return { r, h };
}
for (const hz of [8, 20, 60])
  for (const wind of [-1, 0, 1]) {
    const { r, h } = scenario(wind);
    r.action("KeyR");
    assert.equal(r.followId, null);
    r.action("KeyW");
    assert.equal(r.followId, null);
    const slope = wind ? airflow(h.s, h.v, wind).slope : 0;
    let side,
      minimum = 10;
    for (let i = 0; i < hz * 8; i++) {
      r.tick(1 / hz);
      if (!i) {
        side = r.pacerExit.side;
        assert.equal(side, slope ? -Math.sign(slope) : 1);
        assert.equal(
          pursuitTracker()(r, null).label,
          side > 0 ? "Peeling right" : "Peeling left",
        );
        assert(
          elbowCue(r.pacerExit, h.id, -side, r.pacerExit.signal + 0.24) > 0.99,
        );
      }
      if (i < hz * 0.9) assert.equal(h.x, 0);
      if (Math.abs(r.p.s - h.s) < 1.9)
        minimum = Math.min(minimum, Math.abs(h.x - r.p.x));
    }
    assert.equal(r.pacerExit, null);
    assert(h.s < r.p.s - 2.4);
    assert(minimum > 0.9 && minimum < 1.2);
    console.log({ hz, wind, side, minimum });
  }
{
  const { r, h } = scenario(1, 4);
  const left = r.group[9],
    right = r.group[10];
  Object.assign(left, { s: h.s, x: -1 });
  Object.assign(right, { s: h.s, x: 1 });
  r.action("KeyR", 4);
  r.tick(0.05);
  assert.equal(pursuitTracker()(r, null).label, "Boxed in");
  assert.equal(r.pacerExit.side, 0);
  left.s -= 30;
  r.tick(0.05);
  assert.equal(r.pacerExit.side, -1);
  const saved = race(JSON.parse(r.checkpoint()));
  for (let i = 0; i < 48; i++) {
    r.tick(0.05);
    saved.tick(0.05);
    assert.deepEqual(saved.pacerExit, r.pacerExit);
    const other = saved.group.find((q) => q.id === 4);
    assert.equal(other.x, h.x);
    assert.equal(other.s, h.s);
  }
  r.action("KeyR", 4);
  assert.equal(r.pacerExit, null);
}
{
  const { r, h } = scenario();
  const replacement = r.group[3];
  replacement.s = r.p.s + 6;
  r.action("KeyR", 3);
  assert.equal(r.support().helper, replacement);
  assert.equal(r.followId, null);
  assert.equal(r.pacerExit.id, h.id);
  r.action("KeyW");
  assert.equal(r.followId, 3);
}
{
  const { r, h } = scenario();
  h.reserve = 0.01;
  r.tick(0.05);
  assert.equal(r.followId, null);
  assert.equal(r.pacerExit.id, h.id);
}
{
  const { r } = scenario();
  r.bottles = 1;
  r.action("KeyB", 1);
  assert(!r.pacerExit);
  assert(r.support().mission.resumePace);
}
{
  const { r, h } = scenario();
  const traffic = r.group[10];
  r.action("KeyR");
  r.tick(0.05);
  assert.equal(r.pacerExit.side, 1);
  for (let i = 0; i < 26; i++) {
    Object.assign(traffic, { s: h.s, x: 1, v: h.v });
    r.tick(0.05);
    assert.equal(r.pacerExit.waiting, true);
    assert.equal(h.x, 0);
  }
  traffic.s -= 40;
  r.tick(0.05);
  assert.equal(r.pacerExit.waiting, false);
  assert(h.x > 0);
}
