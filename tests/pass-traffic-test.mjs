import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { scenario } from "./pass-scenario.mjs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

// A wheel closing at 4 m/s can still reach the rider at exactly 5.55 m.
// Keep the independent limits for an active pass and the 7 m scan cap.
for (const [gap, speed, passing, blocked] of [
  [5.55, 14, false, true],
  [5.551, 14, false, false],
  [6.99, 16, false, true],
  [7, 16, false, false],
  [3.2, 10.1, true, true],
  [3.25, 10.1, true, false],
]) {
  const r = race();
  for (const q of r.group) q.s -= 50;
  Object.assign(r.p, { s: gap, v: 10, x: 0, crossSpeed: 0.4 });
  Object.assign(r.group[1], { s: 0, v: speed, x: 0.66, passId: passing ? 0 : -1 });
  r.steer = 1;
  r.tick(0.1);
  assert.equal(r.p.x === 0, blocked, `rear gap ${gap} at ${speed} m/s`);
}

function setup(side, gap, speed, blocked) {
  const r = scenario(race, blocked && side > 0, blocked && side < 0);
  const a = r.group[8];
  a.x = side * 0.12;
  Object.assign(r.p, { s: a.s - gap, x: side * 1.04, v: speed });
  return { r, a };
}
for (const dt of [1 / 60, 0.05, 0.1, 0.125]) {
  for (const side of [-1, 1]) {
    for (const blocked of [false, true]) {
      const { r, a } = setup(side, 4, 9.5, blocked);
      r.tick(dt);
      assert.equal(a.passId, blocked ? -1 : 9);
      assert.equal(
        a.passSide,
        blocked ? 0 : -side,
        "cut across the approaching player",
      );
      assert.equal(r.group.length, 176);
      let alongside = false;
      for (let i = 1; i * dt < 2.4; i++) {
        r.tick(dt);
        if (Math.abs(a.s - r.p.s) < 2) {
          alongside = true;
          assert((r.p.x - a.x) * side >= 0.65);
        }
      }
      assert(alongside && r.p.s > a.s, "player failed to come through");
    }
    {
      const { r, a } = setup(side, 4, 9.5, false);
      Object.assign(r.group[15], { s: r.p.s, x: r.p.x, v: r.p.v });
      r.p.s -= 12;
      r.tick(dt);
      assert.equal(a.passSide, -side, "cut across an AI rider");
    }
    {
      const { r, a } = setup(side, 4, 9.5, false);
      r.p.x = a.x;
      r.tick(dt);
      assert.equal(a.passSide, side, "following wheel blocked both exits");
    }
    for (const [gap, speed] of [
      [4, 6.7],
      [4, 5],
      [9, 9.5],
    ]) {
      const { r, a } = setup(side, gap, speed, false);
      r.tick(dt);
      assert.equal(a.passSide, side, "gave up a clear lane");
    }
  }
}
console.log(
  "Fast rear approaches, blocked exits and clear lanes passed on both sides",
);

// A faster rider still four metres behind can occupy the entire route
// to a draft before the adjacent rider check would see them.
for (const side of [-1, 1]) {
  const r = race();
  r.direct = true;
  r.group.splice(3);
  const [, front, closing] = r.group;
  Object.assign(r.p, { s: 14400, v: 6.6, x: 0 });
  Object.assign(front, { s: 14403, v: 6.6, x: side * 0.8 });
  Object.assign(closing, { s: 14396, v: 10, x: side * 0.75 });
  const air = { along: 6.6, slope: 0 };
  r.tick(1 / 60);
  const edge = side > 0 ? r.trafficLane.high : r.trafficLane.low;
  assert(Math.abs(edge - side * 0.09) < 1e-6);
  const guide = r.draftGuide(air);
  assert.equal(guide.status, "Traffic");
  assert.equal(r.windHint(air, guide), "Traffic");
  assert.equal(JSON.parse(r.checkpoint()).inventory.trafficLane, undefined);
  closing.s -= 20;
  r.tick(1 / 60);
  assert.equal(r.trafficLane, null);
  assert.equal(r.draftGuide(air).status, "");
}
