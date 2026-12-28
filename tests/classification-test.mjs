import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import {
  appendFinishers,
  classify,
  classificationCSV,
  finishTime,
  runOut,
} from "../classification.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const r = race();
for (const q of r.group) Object.assign(q, { s: 64994 - 3 * q.id, x: 0, v: 5 });
r.time = 8999;
Object.assign(r.group[16], { finish: 8998.99, s: 65000 });
Object.assign(r.group[15], { finish: 8998.99, s: 65000 });
Object.assign(r.group[10], { finish: 8998.9901, s: 65000 });
Object.assign(r.group[8], { s: 64998.79, x: 1 });
r.p.s = 64998.8;
r.tick(0.1);
const rows = classify(r.group);
assert.deepEqual(
  rows.map((q) => q.rank),
  [1, 1, 3, 4, 5],
);
assert.deepEqual(
  rows.map((q) => q.bib),
  [1, 16, 11, 17, 9],
);
assert(rows[4].finish > rows[3].finish);
assert.equal(finishTime(3599.9999), "01:00:00.000");
assert.equal(finishTime(0.003, true), "+00:00.003");
assert.equal(finishTime(0.00001, true), "+<0.001");
const saved = r.checkpoint();
const copy = race(JSON.parse(saved));
const result = rows.slice();
let received = 0;
await new Promise((resolve) => {
  runOut(
    copy,
    rows.length,
    (batch) => {
      assert.equal(batch.start, result.length);
      received += batch.finishers.length;
      appendFinishers(result, batch);
      assert.deepEqual(result, classify(copy.group));
      // A worker failure can replay a whole batch or part of a larger one.
      appendFinishers(result, batch);
      assert.equal(result.length, rows.length + received);
      if (result.length === 176) resolve();
    },
    4,
  );
});
assert.equal(received, 176 - rows.length);
// The fallback can group the same riders differently from the worker.
const replay = result.slice(0, 50);
appendFinishers(replay, {
  start: 25,
  finishers: result.slice(25, 75).map((q) => ({ ...q })),
});
assert.deepEqual(replay, result.slice(0, 75));
const tie = rows.slice(0, 2);
appendFinishers(tie, { start: 2, finishers: [{ ...rows[2] }] });
assert.deepEqual(tie, rows.slice(0, 3));
assert.equal(saved, r.checkpoint());
assert.equal(new Set(result.map((q) => q.bib)).size, 176);
assert.equal(classificationCSV(result).trim().split("\r\n").length, 177);
console.log(
  "Ties, sub-step finishes, frozen player stats, all riders and CSV passed",
);

// The faster rider would reach the stripe first by bike centre, but
// the slower rider's front tyre is already closer than the closing gap.
const { at, direction, roadSlope } = await import("../race.js");
const gate = direction(65000), pitch = Math.atan(roadSlope(65000));
let worst = 0;
for (const hz of [8, 10, 30, 60, 144]) {
  const two = race(), rival = two.riderById(8);
  two.time = 9000;
  two.group.splice(0, 176, two.p, rival);
  Object.assign(two.p, { s: 64998.7, v: 4, x: -1 });
  Object.assign(rival, { s: 64998.45, v: 8, x: 1 });
  while (!rival.finish && two.time < 9001) two.tick(1 / hz, true);
  const margin = rival.finish - two.p.finish;
  assert(margin > 0.020 && margin < 0.022);
  assert.equal(two.timing[1300], two.p.finish);
  assert.deepEqual(two.stats.splits, [{ km: 65, time: two.p.finish }]);
  assert.equal(two.gap(), 0);
  assert.equal(classify(two.group)[0].id, 0);

  // Independently reconstruct the world-space gate and project the
  // last displayed bike position onto its normal.
  for (const x of [-1.9, 0, 1.9]) {
    for (const v of [4, 10, 17]) {
      for (const s of [64997, 64998.2, 64998.65]) {
        const solo = race(), p = solo.p;
        solo.time = 9000;
        solo.group.splice(1);
        Object.assign(p, { s, v, x });
        while (!p.finish && solo.time < 9001) solo.tick(1 / hz);
        assert(p.finish > 9000 && p.finish <= solo.time);
        const pos = p.finishStation, yaw = direction(pos);
        const dx = at(pos, 0) + p.x * Math.cos(yaw) - at(65000, 0);
        const dz = at(pos, 1) - p.x * Math.sin(yaw) - at(65000, 1);
        const forward = -dx * Math.sin(gate) - dz * Math.cos(gate);
        const centre = forward * Math.cos(pitch) + (at(pos) - at(65000)) * Math.sin(pitch);
        const reach = 0.854 * Math.cos(yaw + p.finishHeading - gate);
        worst = Math.max(worst, Math.abs(centre + reach));
      }
    }
  }
}
assert(worst < 0.0002);
console.log("Largest modelled front tyre error at the stripe (mm)", worst * 1000);

// A checkpoint from the old midpoint rule may already straddle the line.
const legacy = race();
legacy.time = 9000;
legacy.p.s = 64999.98;
const restored = race(JSON.parse(legacy.checkpoint()));
restored.tick(0.1);
assert.equal(restored.p.finish, 9000);
assert.equal(restored.timing[1300], 9000);
