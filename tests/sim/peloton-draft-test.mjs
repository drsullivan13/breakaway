import { windLine } from "../helpers/wind-scenario.mjs";
import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { raceGroups, radioPanel } from "../../src/ui/radio.js";
const { race, airflow, at, stationAfter, roadDistance, length } = await import("../../src/race.js");
const { report } = await import("../../src/ui/telemetry.js");
function ride(files, rows, v = 11, wind = 0, s = 28205) {
  const r = race();
  r.wind = wind;
  const train = r.group.slice(8, 8 + files.length * rows);
  r.group.splice(0, 176, ...train, r.p);
  Object.assign(r.p, { x: 0, v, s });
  for (let i = 0; i < train.length; i++)
    Object.assign(train[i], {
      v,
      x: files[i % files.length],
      s: s + 2.7 * (1 + Math.floor(i / files.length)),
    });
  r.tick(0.001);
  const air = airflow(s, v, wind);
  const expected =
    (0.5 *
      1.225 *
      Math.exp(-at(s) / 9000) *
      0.319 *
      r.p.draft *
      v *
      Math.max(0, v * v + air.delta)) /
    0.97;
  assert(Math.abs(r.p.draftWatts - expected) < 1e-7);
  assert(Math.abs(r.stats.draftWork - expected * 0.001) < 1e-7);
  return r;
}
const solo = ride([], 0),
  pair = ride([0], 1),
  line = ride([0], 4),
  edge = ride([0, 0.9, 1.8], 4),
  centre = ride([-0.9, 0, 0.9], 4);
for (const r of [solo, pair, line, edge, centre])
  console.log(r.p.draft, r.p.draftWatts, r.p.v);
assert.equal(solo.p.draft, 0);
assert(pair.p.draft > 0.46 && pair.p.draft <= 0.47);
assert(line.p.draft > pair.p.draft && line.p.draft < 0.6);
assert(edge.p.draft < centre.p.draft);
assert(centre.p.draft > 0.65 && centre.p.draft < 0.92);
assert(centre.p.v > line.p.v && line.p.v > pair.p.v && pair.p.v > solo.p.v);
assert.equal(ride([1.7, -1.7], 4).p.draft, 0);
assert(ride([0], 1, 5).p.draftWatts < pair.p.draftWatts * 0.1);
for (const w of [-1, 1]) {
  const aligned = ride([0.66 * w], 1, 6.6, w, 14400);
  assert(aligned.p.draft > ride([-0.66 * w], 1, 6.6, w, 14400).p.draft);
}
const save = JSON.parse(centre.checkpoint());
assert.equal(race(save).stats.draftWork, centre.stats.draftWork);
delete save.stats.draftWork;
delete save.stats.draftStart;
const legacy = race(save);
assert.equal(legacy.stats.draftStart, legacy.time);
assert.equal(legacy.stats.draftWork, 0);
assert.match(radioPanel(centre), /less drag/);
assert.match(report(legacy, String), /draft benefit since resume/);
// A tailwind overtaking the group should never charge a rider for cover.
const tailwind = ride([-0.9, 0, 0.9], 4, 1, -1, 61300);
assert.equal(tailwind.p.draft, 0);
assert.equal(tailwind.p.draftWatts, 0);
assert.equal(tailwind.stats.draftWork, 0);
assert.match(report(centre, String), /Average draft benefit/);

// A teammate already being followed can beat a nearer rival by just
// under four metres. The farther wheel still adds shelter when it loses.
// Repeat the same physical formation on stretched and compressed roads.
// At a four-metre tie, keep the nearer wheel.
for (const start of [14400, 35275, 57070]) {
  const gaps = start === 14400 ? [6.9, 7, 7.1] : [6.9, 7.1];
  for (const gap of gaps) {
    const r = race();
    const [player, mate] = r.group,
      rival = r.group[8];
    r.group.splice(0, r.group.length, mate, rival, player);
    for (const [q, d] of [
      [mate, gap],
      [rival, 3],
      [player, 0],
    ])
      Object.assign(q, { s: stationAfter(start, d), v: 6.6, x: 0 });
    player.wheelId = mate.id;
    r.tick(0.001);
    assert.equal(player.wheelId, gap < 7 ? mate.id : rival.id);
    assert(player.draft > 0.47);
  }
}

// A moving rider's wake and longitudinal gap must refer to the same
// instant. The front wheel will already have moved by the time the
// following rider is stepped. Test both update roles and both winds.
for (const wind of [-1, 0, 1]) {
  const still = windLine(race, wind, 14610);
  Object.assign(still.group[0], { x: 0.55, v: 14 });
  still.p.v = 14;
  still.tick(1 / 1000);
  for (const playerAhead of [false, true]) {
    for (const hz of [8, 12, 24, 60, 144]) {
      const sim = windLine(race, wind, 14610);
      const lead = playerAhead ? sim.p : sim.group[0];
      const behind = playerAhead ? sim.group[0] : sim.p;
      sim.direct = true;
      Object.assign(lead, { s: 14612.85, x: 0.55, v: 14, crossSpeed: 0.98 });
      Object.assign(behind, { s: 14610, x: 0, v: 14 });
      sim.tick(1 / hz);
      assert(lead.x > 0.55);
      assert(Math.abs(behind.draft - still.p.draft) < 1e-9);
      if (!playerAhead)
        assert(Math.abs(behind.draftWatts - still.p.draftWatts) < 1e-7);
    }
  }
}
console.log("Moving-wheel shelter matches the starting formation at 8–144 Hz");

// Follow a wheel out into clean air, then pass it at a safe separation.
// Check both sides against actual race drag and the watts shown on Radio.
function passingDraft(side, offset, gap) {
  const sim = race();
  const leader = sim.group[8];
  sim.direct = true;
  sim.group.splice(0, sim.group.length, leader, sim.p);
  Object.assign(leader, { s: stationAfter(14610, gap), v: 12, x: 0 });
  Object.assign(sim.p, { s: 14610, v: 14, x: side * offset });
  sim.tick(1 / 60);
  return sim.p;
}
for (const side of [-1, 1]) {
  let prior = passingDraft(side, 0, 2.7);
  assert(Math.abs(prior.draft - 0.47) < 1e-12);
  for (const offset of [0.01, 0.21, 0.22, 0.5, 0.88, 0.89, 1.09, 1.1]) {
    const next = passingDraft(side, offset, 2.7);
    assert(next.draft < prior.draft && next.draftWatts < prior.draftWatts);
    if (offset === 0.01) assert(next.draft > 0.4696);
    if (offset === 1.09) assert(next.draft < 0.0006);
    prior = next;
  }
  assert.equal(prior.draftWatts, 0);
  const full = passingDraft(side, 0.75, 2).draft;
  assert(full > 0);
  for (const gap of [2, 1.99, 1.5, 1.01, 1, 0.1]) {
    const next = passingDraft(side, 0.75, gap);
    assert(next.draft <= full);
    if (gap === 1.99) assert(next.draft > 0.999 * full);
    if (gap === 1.5) assert.equal(next.draft, full / 2);
    if (gap <= 1.01) assert(next.draft < 0.001 * full);
    if (gap <= 1) assert.equal(next.draft, 0);
  }
}

// The guide scans 20 stations. Distance is linear between 5-station knots,
// so checking every knot also covers every fractional starting point.
for (let s = 0; s <= length - 20; s += 5)
  assert(roadDistance(s + 20) - roadDistance(s) > 13);

const { instance } = await WebAssembly.instantiate(readFileSync("dist/physics.wasm"));
const { shelter, wake } = instance.exports;
for (const wind of [-0.1, 0, 0.1]) {
  for (const separation of [8, 14, 18, 20]) {
    const r = race();
    const s = 25665, q = r.group[8];
    r.wind = wind;
    Object.assign(r.p, { s, previous: s, x: 0, v: 6 });
    Object.assign(q, { s: s + separation, previous: s + separation, x: 0, v: 6 });
    r.group.splice(0, 176, q, r.p);
    r.maxAdvance = 0;
    const metres = roadDistance(q.s) - roadDistance(s);
    const air = airflow(s, 6, wind);
    const band = r.draftGuide(air);
    assert.equal(raceGroups(r).groups.length, metres < 13 ? 1 : 2);
    if (metres >= 13) {
      assert.equal(band, null);
      r.tick(0.01);
      assert.equal(r.p.draft, 0);
      continue;
    }
    assert.equal(band.gap, metres);
    assert.equal(band.centre, wake(metres, air.slope) + 0);
    r.p.x = band.centre;
    r.action("KeyW");
    r.tick(0.01);
    assert.equal(r.followId, q.id);
    assert(Math.abs(r.p.draft - shelter(metres, 0)) < 1e-9);
  }
}

// A pacer matching speed at the requested gap should pay only for the
// difference in shelter. Remove acceleration and crank ramp transients.
function pacerDemand(s, wind, posture, covered, peel, v = 10) {
  const r = race();
  r.wind = wind;
  r.power = 260;
  const helper = r.group[1], front = r.group[8];
  r.group.splice(0, 176, front, helper, r.p);
  Object.assign(r.p, { s, x: 0, v, watts: 260, draft: 0.4 });
  Object.assign(helper, {
    s: s + 2.75, x: 0, v, mass: r.p.mass, watts: 600, pedalPower: 600, posture,
  });
  Object.assign(front, { s: helper.s + (covered ? 4 : 25), x: 0, v });
  r.action("KeyR", 1);
  r.action("KeyW");
  assert.equal(r.followId, 1);
  if (peel) r.action("KeyR");
  const air = airflow(helper.s, v, wind);
  const density = 1.225 * Math.exp(-at(helper.s) / 9000);
  const drag = 0.5 * density * (posture ? 0.212 : 0.319) *
    Math.max(0, air.along) * air.speed;
  r.tick(0.01);
  const expected = 260 + (0.4 - helper.draft) * drag * v / 0.97;
  assert(Math.abs(helper.watts - expected) < 1e-7);
  return helper.watts;
}
for (const peel of [false, true]) {
  for (const s of [14400, 28205, 61300])
    for (const wind of [-1, 0, 1])
      for (const posture of [0, 1]) {
        const exposed = pacerDemand(s, wind, posture, false, peel);
        const covered = pacerDemand(s, wind, posture, true, peel);
        assert(covered <= exposed);
        if (!wind) assert(covered < 260 && exposed > 260);
      }
  assert.equal(pacerDemand(61300, -1, 0, true, peel, 3), 260);
}
console.log("Pacing and peel-off match local wind, density, posture and relative shelter");

// A rival captain responding to an attack on the Portet is sheltered
// by a pilot who is also in the attacker's wake. Only the difference
// between their two drag reductions should count toward matching power.
for (const wind of [-1, 0, 1]) {
  const r = race(), captain = r.group[8], pilot = r.group[29];
  const s = 56000, v = 4;
  r.group.splice(0, 176, r.p, captain, pilot);
  Object.assign(r, { wind, nextMove: 100, time: 12, power: 540 });
  for (const [q, gap] of [[r.p, 8], [captain, 0], [pilot, 2.8]])
    Object.assign(q, { s: s + gap, x: 0, v, watts: 600, pedalPower: 600 });
  Object.assign(pilot, { markId: 0, markUntil: 20, reactAt: 10 });
  r.tick(0.01);
  assert(pilot.chasing);
  const air = airflow(s, v, wind);
  const density = 1.225 * Math.exp(-at(s) / 9000);
  const power = 0.5 * density * 0.319 * Math.max(0, air.along) * air.speed * v / 0.97;
  if (power) assert(captain.draft > pilot.draft && pilot.draft > 0);
  const expected = pilot.watts * captain.mass / pilot.mass +
    (pilot.draft - captain.draft) * power + 54 * (pilot.v - v);
  assert(Math.abs(captain.watts - expected) < 1e-7);
}
