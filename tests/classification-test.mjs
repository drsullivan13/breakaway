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
Object.assign(r.group[8], { s: 64999.97, x: 1 });
r.p.s = 64999.98;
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
