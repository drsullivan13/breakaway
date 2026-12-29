import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { windLine } from "./wind-scenario.mjs";
import { windPractice, windResult } from "../wind-practice.js";
global.fetch = fetchAsset;
const { race, airflow } = await import("../race.js");
const guide = (r) => r.draftGuide(airflow(r.p.s, r.p.v, r.wind));
for (const wind of [-1, 1]) {
  // Crossing the wake reverses the correction even though the wind
  // direction is unchanged. Neither cue may steer on the player's behalf.
  {
    const sim = windLine(race, wind);
    sim.direct = true;
    const air = airflow(sim.p.s, sim.p.v, wind);
    const band = guide(sim);
    for (const [x, hint] of [
      [band.low - 0.2, "Move right"],
      [band.high + 0.2, "Move left"],
      [band.centre, "Hold line"],
    ]) {
      sim.p.x = x;
      const before = sim.checkpoint();
      assert.equal(sim.windHint(air, guide(sim)), hint);
      assert.equal(sim.checkpoint(), before);
    }
    sim.p.draft = 0.3;
    assert.equal(sim.windHint(air, guide(sim)), "Sheltered");
    sim.p.draft = 0;
    sim.group[0].s = sim.p.s + 8;
    assert.equal(sim.windHint(air, guide(sim)), "Close gap");
  }
  for (const gap of [2.4, 3, 4, 5, 6.5]) {
    const r = windLine(race, wind);
    const q = r.group[0];
    q.s = r.p.s + gap;
    const before = r.checkpoint();
    const zone = guide(r);
    assert.equal(r.checkpoint(), before);
    assert.equal(zone.id, q.id);
    assert(zone.centre * wind < 0);
    assert(zone.low < zone.high);
    for (const x of [
      zone.low,
      zone.high,
      zone.centre,
      zone.low - 0.01,
      zone.high + 0.01,
    ]) {
      q.s = 14400 + gap;
      q.x = 0;
      q.v = 6.6;
      Object.assign(r.p, { s: 14400, v: 6.6, x });
      r.tick(0.01);
      assert(r.p.draft <= 0.47); // Single wheel
      assert.equal(r.p.draft >= 0.3, x >= zone.low && x <= zone.high);
    }
    r.action("KeyW");
    assert.equal(r.followId, q.id);
  }
  const r = windLine(race, wind);
  const q = r.group[0];
  q.s = r.p.s + 8;
  assert.equal(guide(r).status, "Close gap");
  q.s = r.p.s + 3;
  r.followId = q.id;
  q.x = -wind * 2.68;
  assert.equal(guide(r).status, "No room");
  q.x = 0;
  const block = { ...q, id: 7, x: -wind * 0.8, s: r.p.s };
  r.group.push(block);
  assert.equal(guide(r).status, "Traffic");
  r.rear = true;
  assert.equal(guide(r), null);
  r.rear = false;
  assert.equal(r.draftGuide({ along: 0, slope: 0 }), null);
  const pair = race();
  pair.wind = wind;
  pair.group.splice(2);
  Object.assign(pair.p, { s: 14400, v: 6.6, x: 0 });
  Object.assign(pair.group[1], { s: 14403, v: 6.6, x: 0 });
  pair.action("KeyR");
  for (let i = 0; i < 80; i++) pair.tick(0.05);
  const band = guide(pair);
  assert.equal(band.id, pair.support().helper.id);
  assert(pair.p.x >= band.low && pair.p.x <= band.high);
}
for (const [wind, auto, dt] of [
  [1, true, 0.1],
  [-1, true, 0.1],
  [1, false, 0.1],
  [1, true, 1 / 30],
]) {
  const r = windPractice(race(), wind);
  if (auto) r.action("KeyW");
  const sides = new Set();
  while (!r.p.finish && r.time < 90) {
    const z = guide(r);
    if (z && !z.status) sides.add(Math.sign(z.centre));
    r.tick(dt);
    assert(r.p.draft >= 0 && r.p.draft < 0.92);
  }
  assert.equal(r.p.s, r.practiceEnd);
  assert.equal(r.p.finish, r.time);
  assert.equal(r.manualCover, auto ? 0 : r.coverTime);
  assert(r.coverTime > r.time * 0.4 && r.coverTime <= r.time);
  assert(r.dragTotal > 0 && r.dragTotal < 0.92 * r.time);
  if (auto) assert.equal(sides.size, 2);
  console.log({
    wind,
    auto,
    dt,
    draft: r.dragTotal / r.time,
    protected: r.coverTime / r.time,
  });
  const result = windResult(r);
  r.tick(0.1);
  assert.equal(windResult(r), result);
}
