import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race, shoulder, airflow } = await import("./race.js");
import { crosswind } from "./echelon-scenario.mjs";
for (const wind of [-1, 1]) {
  for (const hz of [8, 20, 60]) {
    const r = crosswind(race, wind);
    const advance = (seconds) => {
      for (let j = 0; j < hz * seconds; j++) r.tick(1 / hz);
    };
    advance(6);
    const check = () => {
      const front = r.group.slice(0, 6);
      console.log({
        hz,
        wind: r.wind,
        step: r.relay?.step,
        draft: front.map((q) => +q.draft.toFixed(3)),
      });
      assert.equal(r.windHint(airflow(r.p.s, r.p.v, r.wind)), "Echelon");
      for (let i = 1; i < 6; i++) {
        const q = front[i],
          prev = front[i - 1];
        assert((q.x - prev.x) * -r.wind > 0.32);
        assert(q.draft > 0.3);
        assert(Math.abs(q.x) <= shoulder(q.s) - 0.609);
      }
    };
    check();
    const copy = race(JSON.parse(r.checkpoint()));
    assert.deepEqual(copy.relay, r.relay);
    copy.tick(1 / hz);
    r.tick(1 / hz);
    assert(Math.abs(copy.p.x - r.p.x) < 0.00001);
    r.wind = -wind;
    advance(7);
    check();
  }
}
// A reachable rider one metre further up offers more usable shelter than
// a wheel riding against the downwind edge. Keep a selected wheel locked.
for (const wind of [-1, 1]) {
  const r = race();
  r.wind = wind;
  const sign = -wind;
  const edge = shoulder(35800) - 0.61;
  const close = r.group[23],
    open = r.group[36];
  r.group.splice(0, 176, open, close, r.p);
  Object.assign(r.p, { s: 35800, x: sign * edge, v: 6 });
  Object.assign(close, { s: 35802.7, x: sign * edge, v: 6 });
  Object.assign(open, { s: 35804.4, x: sign * (edge - 1.6), v: 6 });
  r.action("KeyW");
  assert.equal(r.followId, open.id);
  r.action("KeyW");
  r.group.shift();
  r.action("KeyW");
  assert.equal(r.followId, close.id);
  r.tick(0.05);
  assert.equal(r.windHint(airflow(r.p.s, r.p.v, wind)), "No room");
  assert.equal(r.followId, close.id);
  r.action("KeyW");
  close.s = r.p.s + 3.5;
  r.bridgeId = close.id;
  r.bridgeUntil = 20;
  r.tick(0.05);
  assert.equal(r.stats.catches, 1);
  assert.equal(r.followId, close.id);
  assert.equal(r.windHint(airflow(r.p.s, r.p.v, wind)), "No room");
}

// The outgoing rider must clear the player before returning to the tail.
for (const wind of [-1, 1])
  for (const rate of [8, 20, 60]) {
    const r = crosswind(race, wind);
    let sig,
      turn,
      clear = 0,
      min = 10;
    for (let i = 1; i <= rate * 62; i++) {
      r.tick(1 / rate);
      if (r.relay?.signal && !sig) sig = r.time;
      if (r.relay?.off >= 0 && !turn) turn = r.time;
      if (
        turn &&
        r.followId === 55 &&
        r.group.find((q) => q.id === 23).s < r.p.s - 2.55
      ) {
        clear = r.time;
        break;
      }
      const row = r.group.slice(0, 6);
      for (let j = 1; j < 6; j++)
        for (let k = 0; k < j; k++)
          if (Math.abs(row[j].s - row[k].s) < 1.95)
            min = Math.min(min, Math.abs(row[j].x - row[k].x));
    }
    assert(sig > 0 && turn > sig && clear > turn && min >= 0.66);
    assert.equal(r.followId, 55);
  }
