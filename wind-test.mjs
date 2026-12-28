import { windLine } from "./wind-scenario.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race, airflow, shoulder } = await import("./race.js");
for (const wind of [-1, 0, 1]) {
  const r = windLine(race, wind);
  r.action("KeyW");
  const leader = r.group[0];
  for (let i = 0; i < 120; i++) r.tick(0.05);
  console.log(
    wind,
    "follow",
    r.p.x,
    leader.x,
    r.p.draft,
    r.p.v,
    leader.s - r.p.s,
    r.followId,
  );
  assert.equal(r.followId, 8);
  assert(r.p.draft > 0.43);
  assert(wind ? r.p.x * wind < -0.5 : r.p.x === 0);
  const line = windLine(race, wind, 14400, 4);
  line.action("KeyW");
  for (let i = 0; i < 120; i++) line.tick(0.05);
  console.log(
    "line",
    line.group.map((q) => [
      q.id,
      +q.x.toFixed(2),
      +q.draft.toFixed(2),
      +q.s.toFixed(2),
    ]),
  );
  for (let i = 1; i < 5; i++) {
    const prev = line.group[i - 1],
      q = line.group[i];
    assert(q.draft > 0.3);
    assert(Math.abs(q.x) < shoulder(q.s) - 0.6);
    assert(wind ? (q.x - prev.x) * wind < -0.2 : q.x === 0);
  }
  const pair = race();
  pair.wind = wind;
  pair.group.splice(2);
  Object.assign(pair.p, { s: 14400, v: 6.6, x: 0 });
  Object.assign(pair.group[1], { s: 14403, v: 6.6, x: 0 });
  pair.action("KeyR");
  for (let i = 0; i < 80; i++) pair.tick(0.05);
  console.log(
    "pacer",
    pair.support().ready,
    pair.support().helper.x,
    pair.p.draft,
    pair.p.x,
  );
  pair.action("KeyW");
  for (let i = 0; i < 100; i++) pair.tick(0.05);
  assert.equal(pair.followId, 1);
  assert(pair.p.draft > 0.44);
  assert(
    wind ? pair.support().helper.x * wind > 0.5 : pair.support().helper.x === 0,
  );
  const saved = JSON.parse(pair.checkpoint());
  assert.equal(race(saved).wind, wind);
  delete saved.inventory.wind;
  assert.equal(race(saved).wind, 0);
  console.log(
    "paced",
    pair.support().helper.x,
    pair.p.draft,
    pair.p.x,
    pair.followId,
  );
}
// Same air mass, reversed lateral projection as the road doubles back.
assert(airflow(16690, 8, 1).side < -4);
assert(airflow(16784, 8, 1).side > 3);
for (const wind of [-1, 1]) {
  const manual = windLine(race, wind);
  manual.tick(0.05);
  assert(manual.p.draft < 0.24 && manual.p.x === 0);
  const tucked = windLine(race, wind);
  tucked.p.x = -wind * 0.66;
  tucked.tick(0.05);
  assert(tucked.p.draft > 0.45 && tucked.p.v > manual.p.v);
  const bare = windLine(race, wind, 61300);
  bare.group.splice(0, 1);
  // Balance this climb with bike and kit included so wind decides acceleration.
  bare.p.watts = bare.power = 465;
  bare.tick(0.1);
  assert(wind === 1 ? bare.p.v < 6.6 : bare.p.v > 6.6);
}
