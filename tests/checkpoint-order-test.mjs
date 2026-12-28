import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { stageSave } from "../stage-save.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

for (const mode of ["grid", "rolling"]) {
  const original = race(null, mode);
  original.action("KeyR");
  for (let i = 0; i < 300; i++) original.tick(0.05);
  const text = original.checkpoint();
  const copy = race(JSON.parse(text));
  assert.equal(copy.checkpoint(), text);
  assert.equal(copy.rank, original.rank);
  assert.equal(copy.group[copy.rank - 1], copy.p);
  assert.equal(
    copy.support().helper,
    copy.riderById(original.support().helper.id),
  );
  for (const q of copy.group) assert.equal(q, copy.riderById(q.id));
  let sorts = 0;
  copy.group.sort = function (compare) {
    sorts++;
    return Array.prototype.sort.call(this, compare);
  };
  for (let i = 0; i < 20; i++) {
    original.tick(0.05);
    copy.tick(0.05);
  }
  assert.equal(sorts, 0);
  assert.equal(copy.checkpoint(), original.checkpoint());
}

// Preserve a tie whose order is opposite to bib order.
const run = race();
run.tick(0.1);
const [a, b] = run.group;
a.s = b.s = 30;
if (a.id < b.id) [run.group[0], run.group[1]] = [b, a];
const snapshot = JSON.parse(run.checkpoint());
const resumed = race(snapshot);
run.tick(0.05);
resumed.tick(0.05);
assert.equal(resumed.checkpoint(), run.checkpoint());

let bytes = JSON.stringify(snapshot);
global.localStorage = { getItem: () => bytes };
const store = stageSave();
assert.equal(store.load().player.id, 0);
bytes = "changed while loading";
assert.match(store.write(resumed, true), /another tab/);
for (const id of [-1, 176, null, 0.5, snapshot.riders[1].id]) {
  snapshot.riders[0].id = id;
  bytes = JSON.stringify(snapshot);
  assert.equal(stageSave().load(), null);
}
console.log(
  "Checkpoint order, ties, helpers, stable resume and invalid IDs passed",
);
