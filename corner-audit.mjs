import fs from "node:fs";
import assert from "node:assert/strict";
import { descent } from "./descent-scenario.mjs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race, roadBend, bendLimit, roadGrip } = await import("./race.js");
const { corners } = await import("./turn-guide.js");

// Use centreline curvature independently of the rider's chosen track.
// Include the captain following a wheel and six computer riders. Reset
// before each turn so a time gap on a climb cannot hide a missed bend.
const rate = Number(process.argv[2] || 20);
assert(rate >= 8 && rate <= 120);
for (const weather of [0, 1, 2]) {
  const grip = roadGrip(weather);
  let total = 0,
    active = 0,
    inverted = 0,
    recovery = 0,
    tested = 0;
  for (const c of corners) {
    const r = descent(race, weather);
    const train = r.group.slice();
    train.forEach((q, i) => {
      q.s = c.start - 110 - 4 * i;
      q.v = Math.min(17, bendLimit(q.s, q.x) * grip);
    });
    for (let step = 0; step < rate * 60 && r.p.s < c.end + 42; step++) {
      r.tick(1 / rate);
      for (const q of train) {
        const k = roadBend(q.s);
        const load = (Math.abs(k) * q.v * q.v) / (grip * grip);
        if (q.s >= c.start && q.s < c.end && load > 2.65) {
          total++;
          if (q.rpm > 0 || q.watts > 1) active++;
          if (Math.sign(k) * Math.cos(q.phase) < 0) inverted++;
        }
        if (q.s > c.end && q.s < c.end + 35 && load < 1.3 && q.rpm > 0)
          recovery++;
      }
    }
    assert(r.p.s >= c.end, "turn not reached at " + c.apex);
    tested++;
  }
  console.log({ rate, weather, tested, total, active, inverted, recovery });
  assert(tested >= 53 && total > 0 && recovery > 0);
  assert.equal(active, 0);
  assert.equal(inverted, 0);
}
