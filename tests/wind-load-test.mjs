import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { windLine } from "./wind-scenario.mjs";
global.fetch = fetchAsset;
const { race, airflow, roadBend, at } = await import("../race.js");
const {
  instance: {
    exports: { windLoad },
  },
} = await WebAssembly.instantiate(fs.readFileSync("physics.wasm"));
for (const wind of [-1, 1]) {
  const a = airflow(14400, 6.6, wind);
  const down = airflow(14400, 6.6, wind, {}, Math.sign(a.side));
  const up = airflow(14400, 6.6, wind, {}, -Math.sign(a.side));
  assert(down.delta < a.delta && a.delta < up.delta);
  assert.equal(down.slope, up.slope);
  for (const air of [up, down]) {
    const axial = Math.sqrt(air.speed ** 2 - air.across ** 2);
    assert(
      Math.abs(
        Math.hypot(axial - 6.6, air.across) - Math.hypot(a.side, a.head),
      ) < 1e-10,
    );
  }
  for (const hz of [8, 30, 60, 144]) {
    const open = windLine(race, wind),
      cover = windLine(race, wind);
    cover.p.x = -wind * 0.66;
    for (let i = 0; i < hz / 2; i++) {
      open.tick(1 / hz);
      cover.tick(1 / hz);
    }
    const free = open.p.windLean,
      sheltered = cover.p.windLean;
    assert(free * a.side > 0 && sheltered * a.side > 0);
    assert(Math.abs(sheltered / free) < 0.8);
    assert.equal(cover.p.x, -wind * 0.66);
    assert.equal(open.p.x, 0);
    assert(cover.p.v > open.p.v);
    assert(open.group[0].windLean * a.side > 0);
    if (hz === 60)
      console.log({
        wind,
        free: (free * 180) / Math.PI,
        sheltered: (sheltered * 180) / Math.PI,
      });
  }
  const r = race();
  r.group.splice(1);
  Object.assign(r.p, { s: 14400, x: 0, v: 6.6 });
  r.wind = wind;
  r.tick(0.1);
  const state = JSON.parse(r.checkpoint());
  const copy = race(state);
  copy.group.splice(1);
  delete state.riders[0].windLean;
  const legacy = race(state);
  assert.equal(legacy.p.windLean, 0);
  for (let i = 0; i < 90; i++) {
    if (i === 0) copy.wind = r.wind = -wind;
    if (i === 30) copy.wind = r.wind = 0;
    r.tick(1 / 60);
    copy.tick(1 / 60);
    assert.equal(r.p.windLean, copy.p.windLean);
    if (i === 0) assert(r.p.windLean * a.side > 0);
    if (i === 29) assert(r.p.windLean * a.side < 0);
  }
  assert(Math.abs(r.p.windLean) < 1e-6);
}
// On a bend a crosswind can oppose or assist the tyres.
for (const s of [16690, 16784]) {
  const k = roadBend(s);
  const sample = airflow(s, 6, 1);
  const sign = Math.sign(k * sample.side);
  const brake = (wind) => {
    const r = race();
    r.group.splice(1);
    r.wind = wind;
    r.brake = true;
    Object.assign(r.p, { s, v: 6, x: 0, lever: 1 });
    r.tick(1 / 60);
    return r.braking;
  };
  console.log({ s, k, sign, against: brake(sign), with: brake(-sign) });
  assert(brake(sign) < brake(-sign));
}
assert(windLoad(70, 1, 0.212, 0, 12, 4) < windLoad(70, 1, 0.319, 0, 12, 4));

// A rider cutting across a wake can use the full manual steering range.
// Project the air vector independently in road coordinates, then check
// the resulting crank watts saved behind the same wheel.
for (const wind of [-1, 1]) {
  const s = 14400, v = 14;
  const base = airflow(s, v, wind);
  for (const fraction of [-0.38, -0.32, -0.26, 0, 0.26, 0.32, 0.38]) {
    const lateral = v * fraction;
    const forward = Math.sqrt(v * v - lateral * lateral);
    const head = forward + base.head, side = base.side - lateral;
    const speed = Math.hypot(head, side);
    const axial = (head * forward - side * lateral) / v;
    const across = (side * forward + head * lateral) / v;
    const air = airflow(s, v, wind, {}, lateral);
    assert(Math.abs(air.speed - speed) < 1e-10);
    assert(Math.abs(air.across - across) < 1e-10);
    assert(Math.abs(air.delta - (speed * axial - v * v)) < 1e-10);
    assert.equal(air.slope, base.slope);
    const sim = windLine(race, wind, s);
    sim.direct = true;
    Object.assign(sim.p, { v, crossSpeed: lateral, x: -wind * 0.66 });
    sim.group[0].v = v;
    sim.tick(1 / 60);
    const watts = 0.5 * 1.225 * Math.exp(-at(s) / 9000) * 0.319 *
      speed * axial * v * sim.p.draft / 0.97;
    assert(watts > 0);
    assert(Math.abs(sim.p.draftWatts - watts) < 1e-7);
  }
}
