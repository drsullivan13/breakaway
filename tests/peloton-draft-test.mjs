import { windLine } from "./wind-scenario.mjs";
import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { radioPanel } from "../radio.js";
global.fetch = fetchAsset;
const { race, airflow, at } = await import("../race.js");
const { report } = await import("../telemetry.js");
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
for (const gap of [6.9, 7, 7.1]) {
  const r = race();
  const [player, mate] = r.group,
    rival = r.group[8];
  r.group.splice(0, r.group.length, mate, rival, player);
  for (const [q, d] of [
    [mate, gap],
    [rival, 3],
    [player, 0],
  ])
    Object.assign(q, { s: 14400 + d, v: 6.6, x: 0 });
  player.wheelId = mate.id;
  r.tick(0.001);
  assert.equal(player.wheelId, gap < 7 ? mate.id : rival.id);
  assert(player.draft > 0.47);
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
