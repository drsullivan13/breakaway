import fs from "node:fs";
import assert from "node:assert/strict";
import { doubleFile } from "./descent-scenario.mjs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race, roadBend, arcScale, shoulder, bendLimit, ridingBend } =
  await import("./race.js");

for (const s of [16730, 25665, 41135]) {
  const inside = -Math.sign(roadBend(s));
  assert(arcScale(s, inside) < 1 && arcScale(s, -inside) > 1);
  assert.equal(arcScale(s, 0), 1);
  assert(bendLimit(s, inside) < bendLimit(s, 0));
  assert(bendLimit(s, 0) < bendLimit(s, -inside));
  assert(Math.abs(ridingBend(s, inside)) > Math.abs(roadBend(s)));
  assert(Math.abs(ridingBend(s, inside)) * bendLimit(s, inside) ** 2 < 4.6);
}

for (const start of [25525, 40995])
  for (const weather of [0, 1, 2])
    for (const rate of [8, 24, 30, 48, 60, 120]) {
      const r = doubleFile(race, weather, start);
      const end = start + 225;
      let peak = 0,
        decel = 0,
        gap = Infinity,
        side = Infinity,
        travel = 0;
      const before = new Float64Array(23);
      for (let i = 0; i < 90 * rate && r.p.s < end; i++) {
        for (const q of r.group) before[q.id] = q.v;
        r.tick(1 / rate);
        for (const [j, a] of r.group.entries()) {
          if (a.s >= start + 125 && a.s <= start + 160)
            peak = Math.max(
              peak,
              (Math.abs(roadBend(a.s)) * a.v * a.v) / arcScale(a.s, a.x),
            );
          decel = Math.max(decel, (before[a.id] - a.v) * rate);
          assert(Math.abs(a.x) <= shoulder(a.s) - 0.6);
          travel = Math.max(travel, Math.abs((a.s - a.previous) * rate - a.v));
          for (let k = j + 1; k < r.group.length; k++) {
            const b = r.group[k],
              x = Math.abs(a.x - b.x),
              d = Math.abs(a.s - b.s);
            if (x < 0.62) gap = Math.min(gap, d);
            if (d < 1.9) side = Math.min(side, x);
          }
        }
      }
      assert(r.p.s >= end);
      assert(peak > 1 && peak < [5.15, 3.65, 2][weather]);
      assert(decel < 6);
      assert(
        gap > 2 &&
          side >= 0.65 &&
          Number.isFinite(gap) &&
          Number.isFinite(side),
      );
      assert(travel > 0.1);
      console.log(
        start,
        weather,
        rate,
        ...[decel, gap, side, travel, peak, r.p.s].map((x) => +x.toFixed(3)),
      );
    }
