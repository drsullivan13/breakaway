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

// From rest across the road, integrate the initial push and the partial
// step that reaches the speed cap. After that the wheel ahead also moves,
// so compare the whole two-second pass with the highest-rate replay.
const reference = [];
for (const hz of [144, 120, 48, 24, 16, 8]) {
  const sim = scenario(race);
  const rider = sim.group[8];
  let maxError = 0;
  for (let i = 1; i <= 2 * hz; i++) {
    sim.tick(1 / hz);
    const t = i / hz;
    if (t <= 0.625) {
      const ramp = Math.min(t, 0.98 / 2.15);
      const distance = 0.5 * 2.15 * ramp ** 2 + 0.98 * (t - ramp);
      assert(Math.abs(rider.x + distance) < 1e-9);
      assert(Math.abs(rider.crossSpeed + 2.15 * ramp) < 1e-9);
    }
    if (i % (hz / 8)) continue;
    if (hz === 144) reference.push(rider.x);
    else maxError = Math.max(maxError, Math.abs(rider.x - reference[t * 8 - 1]));
  }
  assert(maxError < 0.075, "climbing pass diverged by more than 7.5 cm");
  console.log({ hz, maxError });
}

// A fast rider starts to merge behind a stopped wheel just outside
// the ordinary 7 m clearance window. Keep the existing route past it.
for (const side of [-1, 1]) {
  for (const hz of [8, 30, 60, 144]) {
    const sim = race();
    const rider = sim.group[8], stopped = sim.group[9];
    sim.group.splice(0, sim.group.length, stopped, rider);
    Object.assign(rider, { s: 7000, v: 8.4, x: 0, crossSpeed: 0.9 * side });
    Object.assign(stopped, { s: 7007.55, v: 0, x: 0.68 * side });
    for (let i = 0; i < 1.5 * hz; i++) {
      const speed = rider.v;
      sim.tick(1 / hz);
      assert((stopped.x - rider.x) * side >= 0.66 - 1e-9);
      assert((speed - rider.v) * hz < 1, "abrupt brake behind stopped wheel");
    }
    assert(rider.s > stopped.s);
  }
}
