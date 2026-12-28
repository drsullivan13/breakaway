import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
// Stop in the starting bunch, then move across the road under power.
// Test every rider, including those still behind the timing line.
for (const hz of [8, 30, 60])
  for (const weather of [0, 1, 2]) {
    const r = race();
    r.weather = weather;
    const v = new Float64Array(176),
      x = new Float64Array(176);
    let side = Infinity,
      decel = 0,
      stopped = 0,
      passes = 0;
    for (let i = 0; i < hz * 22; i++) {
      const t = i / hz;
      r.brake = t >= 2 && t < 6;
      r.steer = t >= 6 && t < 7 ? 1 : t >= 7 && t < 8 ? -1 : 0;
      r.power = 510;
      for (const q of r.group) {
        x[q.id] = q.x;
        v[q.id] = q.v;
      }
      r.tick(1 / hz);
      for (let j = 0; j < r.group.length; j++) {
        const q = r.group[j];
        decel = Math.max(decel, (v[q.id] - q.v) * hz);
        if (v[q.id] === 0) {
          stopped++;
          assert.equal(q.x, x[q.id]);
        }
        for (let k = j + 1; k < r.group.length; k++) {
          const b = r.group[k];
          if (q.previous - b.previous > 4) break;
          if (q.s < b.s) passes++;
          if (Math.abs(q.s - b.s) < 1.85)
            side = Math.min(side, Math.abs(q.x - b.x));
        }
      }
    }
    console.log({ hz, weather, side, decel, stopped, passes });
    assert(stopped > 0 && passes > 0 && r.p.v > 2);
    assert(side >= 0.65);
    assert(decel < 6.25);
  }

// The captain and two designated teammates can wait together without
// blocking the rest of the field indefinitely.
for (const weather of [0, 1, 2]) {
  const r = race();
  r.weather = weather;
  r.brake = true;
  for (let i = 0; i < 600; i++) r.tick(0.1);
  assert.ok(r.rank >= 170, "field should pass the stopped captain");
  assert.ok(
    r.group.every((q) => q.id <= 2 || q.v > 0.05),
    "no opponents stuck in the queue",
  );
}
