// Count calls at the Wasm boundary without adding instrumentation to the game.
import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { windLine } from "./wind-scenario.mjs";

global.fetch = fetchAsset;
const instantiate = WebAssembly.instantiate;
let widths = 0,
  follows = 0,
  profiles = 0,
  scores = 0,
  calls = 0;
WebAssembly.instantiate = async (bytes) => {
  const { instance } = await instantiate(bytes);
  const physics = instance.exports;
  return {
    instance: {
      exports: {
        ...physics,
        followOnRoad(...args) {
          follows++;
          return physics.followOnRoad(...args);
        },
        shelterWidth(gap) {
          widths++;
          return physics.shelterWidth(gap);
        },
        shelter(gap, lateral) {
          profiles++;
          return physics.shelter(gap, lateral);
        },
        wake(gap, slope) {
          calls++;
          // The fixture spaces actual wheels 2.85 m apart. Only the
          // following-distance calculation samples exactly 2.7 m.
          if (gap === 2.7) scores++;
          return physics.wake(gap, slope);
        },
      },
    },
  };
};
const { race, airflow } = await import("../race.js").finally(() => {
  WebAssembly.instantiate = instantiate;
});
// The downhill controller sets power for a nearby wheel. The normal
// solver still scores a longer bridge and sets power on a climb.
for (const [start, distance, expected] of [
  [16660, 3, 0],
  [16660, 9, 1],
  [14400, 3, 1],
]) {
  const r = race();
  const follower = r.group[9], wheel = r.group[20];
  r.group.splice(0, r.group.length, wheel, follower, r.p);
  for (const [q, gap] of [[wheel, distance], [follower, 0], [r.p, -55]])
    Object.assign(q, { s: start + gap, x: 0, v: 10 });
  follows = 0;
  r.tick(0.02);
  assert.equal(follower.wheelId, wheel.id);
  assert.equal(follows, expected);
}
for (const wind of [-1, 0, 1, 0.1]) {
  const r = windLine(race, wind, 14400, 8);
  scores = 0;
  assert(r.draftGuide(airflow(r.p.s, r.p.v, wind)));
  assert.equal(scores, wind ? 1 : 0);
  calls = scores = 0;
  r.tick(0.05);
  assert.equal(scores, wind ? 8 : 0);
  // With strong crosswinds the second wheel reaches the drift limit.
  // In light wind all four wheels inside the 13 m window are distinct.
  const depth = wind === 0 ? 0 : wind === 0.1 ? 4 : 2;
  let samples = 0;
  for (let i = 1; i <= 8; i++) samples += Math.min(i, depth);
  assert.equal(calls - scores, samples);
}
// At five metres these files are too far apart to steer toward a tow.
// Only a downwind rider inside the maximum drift can receive flank shelter.
for (const wind of [-1, 1]) {
  for (const [offset, expected] of [[-2.5, 0], [2.5, 1], [3.5, 0]]) {
    const r = windLine(race, wind);
    const side = Math.sign(airflow(r.p.s, r.p.v, wind).slope);
    r.p.x = (side * offset) / 2;
    Object.assign(r.group[0], { s: r.p.s + 5, x: -r.p.x });
    calls = 0;
    r.tick(0.05);
    assert.equal(calls, expected, JSON.stringify({ wind, offset }));
  }
}
// Two riders shoulder to shoulder share a drift sample, but each still
// contributes shelter at its own lateral distance from the player.
for (const wind of [-0.1, 0.1]) {
  const r = windLine(race, wind, 14400, 2);
  const [left, right] = r.group;
  left.s = right.s;
  left.x = -0.45;
  right.x = 0.45;
  calls = scores = profiles = 0;
  r.tick(0.05);
  assert.equal(calls - scores, 1);
  assert.equal(profiles, 2);
}
// Both HUD elements display the same wheel. A meter reading should cover
// both, even when the rider is too close to the verge to use the wake.
for (const wind of [-1, 1]) {
  const r = windLine(race, wind);
  const wheel = r.group[0];
  r.followId = wheel.id;
  const air = airflow(r.p.s, r.p.v, wind);
  assert(Math.abs(air.slope) >= 0.085);
  for (const x of [0, 3 * Math.sign(air.slope)]) {
    wheel.x = x;
    r.p.draft = 0;
    const expected = r.windHint(air);
    calls = 0;
    const guide = r.draftGuide(air);
    assert.equal(r.windHint(air, guide), expected);
    assert.equal(calls, 1);
    r.p.draft = 0.4;
    r.windHint(air);
    assert.equal(calls, 1);
  }
}
// A wheel in the narrow overlap between the scoring and clearance
// windows must become a blocker if a better wheel takes its place.
for (const reverse of [false, true]) {
  const r = windLine(race, 0, 14400, 2);
  const [blocker, best] = r.group;
  Object.assign(blocker, { s: r.p.s + 2.02, x: 0.8 });
  Object.assign(best, { s: r.p.s + 3, x: 0 });
  if (reverse) r.group.reverse();
  const air = airflow(r.p.s, r.p.v, 0);
  // Unsorted first draw. The two candidates and the player must each
  // be read once, including clearance for a displaced best wheel.
  const visits = r.group.map(() => 0);
  const riders = new Proxy(r.group, {
    get(target, key) {
      if (typeof key === "string" && /^\d+$/.test(key)) visits[key]++;
      return target[key];
    },
  });
  widths = profiles = 0;
  const guide = r.draftGuide(air, riders);
  assert.deepEqual(visits, [1, 1, 1]);
  assert.equal(widths, 1);
  assert.equal(profiles, 0);
  assert.equal(guide.id, best.id);
  assert.equal(guide.high, blocker.x - 0.65);
  r.action("KeyW");
  assert.equal(r.followId, best.id);
  assert.deepEqual(r.draftGuide(air), guide);
}
console.log(
  "One following-distance offset per scan in crosswinds, zero in calm air.",
);

if (process.argv.includes("--bench")) {
  calls = 0;
  for (const metres of [0, 16600, 52100]) {
    const r = race();
    r.wind = 1;
    for (const q of r.group) q.s += metres;
    const start = calls, startFollows = follows;
    for (let i = 0; i < 500; i++) r.tick(0.1);
    console.log({ metres, wakeCalls: calls - start, followCalls: follows - startFollows });
  }
  console.log({ totalWakeCalls: calls });
}
