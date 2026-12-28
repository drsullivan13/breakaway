import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { doubleFile } from "./descent-scenario.mjs";
global.fetch = fetchAsset;
const { race, roadBend, roadDistance, arcScale, shoulder } = await import("../race.js");

for (const s of [15985, 16737]) {
  const inside = -Math.sign(roadBend(s));
  assert(arcScale(s, inside) < 1 && arcScale(s, -inside) > 1);
  assert.equal(arcScale(s, 0), 1);
}

for (const start of [15820, 16617, 25560])
  for (const weather of [0, 1, 2])
    for (const rate of [8, 24, 30, 48, 60, 120]) {
      const r = doubleFile(race, weather, start);
      const end = start + 300;
      let decel = 0,
        gap = Infinity,
        room = Infinity,
        side = Infinity,
        travel = 0;
      const before = new Float64Array(23);
      for (let i = 0; i < 90 * rate && r.p.s < end; i++) {
        for (const q of r.group) before[q.id] = q.v;
        r.tick(1 / rate);
        for (const [j, a] of r.group.entries()) {
          decel = Math.max(decel, (before[a.id] - a.v) * rate);
          assert(Math.abs(a.x) <= shoulder(a.s) - 0.6);
          travel = Math.max(travel, Math.abs((a.s - a.previous) * rate - a.v));
          for (let k = j + 1; k < r.group.length; k++) {
            const b = r.group[k],
              x = Math.abs(a.x - b.x),
              d = Math.abs(a.s - b.s);
            if (x < 0.62) {
              gap = Math.min(gap, d);
              const rear = a.s < b.s ? a : b;
              const metres = Math.abs(roadDistance(a.s) - roadDistance(b.s));
              room = Math.min(room, metres * arcScale(rear.s, rear.x));
            }
            if (d < 1.9) side = Math.min(side, x);
          }
        }
      }
      console.log({ start, weather, rate, decel, gap, room, side, travel });
      assert(r.p.s >= end && decel < 6);
      assert(
        gap > 2 && room > 2 &&
          side >= 0.65 &&
          Number.isFinite(gap) &&
          Number.isFinite(side),
      );
      assert(travel > 0.1);
    }
