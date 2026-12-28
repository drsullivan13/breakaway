import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
global.fetch = fetchAsset;
const { race, shoulder } = await import("../race.js");
for (const hz of [8, 20, 60]) {
  const r = race(null, "grid");
  const riderFields = Object.keys(r.p);
  assert.equal(r.rank, 10);
  assert.equal(r.p.s, 0);
  assert.equal(r.group[0].id, 16);
  assert.equal(new Set(r.group.map((q) => q.id)).size, 176);
  assert(r.group.every((q) => q.v === 0));
  for (let i = 20; i < 176; i += 20)
    assert(r.group[i - 1].s - r.group[i].s > 2.8);
  const copy = race(JSON.parse(r.checkpoint()));
  assert.deepEqual(
    copy.group.map((q) => q.id),
    r.group.map((q) => q.id),
  );
  let min = 100,
    side = 100,
    at,
    first = Infinity,
    max = 0;
  for (let i = 0; i < 25 * hz; i++) {
    r.tick(1 / hz);
    if (i === 3 * hz) assert(r.group.every((q) => q.v > 0));
    for (let j = 0; j < 176; j++) {
      const q = r.group[j];
      if (q.attacking) first = Math.min(first, q.s);
      assert(Math.abs(q.x) <= shoulder(q.s) - 0.59);
      max = Math.max(max, q.v);
      for (
        let k = j + 1;
        k < 176 && q.previous - r.group[k].previous < 4;
        k++
      ) {
        const b = r.group[k],
          d = Math.abs(q.s - b.s),
          dx = Math.abs(q.x - b.x);
        if (d < 1.9 && dx < side) {
          side = dx;
          at = [r.time, q.id, b.id, d, dx];
        }
        if (dx < 0.62) min = Math.min(min, d);
      }
    }
  }
  // Starting, shifting and attacking must preserve the same field layout.
  for (const rider of r.group) assert.deepEqual(Object.keys(rider), riderFields);
  console.log({ hz, min, side, at, first, max, tail: r.group.at(-1).s });
  assert(min >= 2.04 && side >= 0.65);
  assert(first > 0 && first < 170);
  assert(r.group.at(-1).s > 0);
}
