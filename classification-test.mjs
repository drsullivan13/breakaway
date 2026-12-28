import assert from "node:assert/strict";
import fs from "node:fs";
import {
  classify,
  classificationCSV,
  finishTime,
  runOut,
} from "./classification.js";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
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
const result = await new Promise((resolve) => {
  let prev = rows;
  runOut(
    race(JSON.parse(saved)),
    (next) => {
      assert.deepEqual(next.slice(0, prev.length), prev);
      prev = next;
      if (next.length === 176) resolve(next);
    },
    4,
  );
});
assert.equal(saved, r.checkpoint());
assert.equal(new Set(result.map((q) => q.bib)).size, 176);
assert.equal(classificationCSV(result).trim().split("\r\n").length, 177);
console.log(
  "Ties, sub-step finishes, frozen player stats, all riders and CSV passed",
);
