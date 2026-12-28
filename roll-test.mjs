import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
import { doubleFile } from "./descent-scenario.mjs";
const { race, rollBend } = await import("./race.js");
for (const start of [15820, 16617, 25525]) {
  const sim = doubleFile(race, 0, start),
    log = new Map(),
    rates = [],
    rolls = [];
  let min = 100;
  for (let i = 0; sim.p.s < start + 300 && i < 5000; i++) {
    sim.tick(1 / 60);
    for (const [j, q] of sim.group.entries()) {
      const angle =
        Math.max(
          -0.48,
          Math.min(
            0.48,
            Math.atan((rollBend(q.s, q.x, q.v, q.id) * q.v * q.v) / 9.81),
          ),
        ) + q.bank;
      const last = log.get(q.id);
      if (last != null)
        rates.push((Math.abs(angle - last) * 60 * 180) / Math.PI);
      log.set(q.id, angle);
      rolls.push((Math.abs(angle) * 180) / Math.PI);
      for (let k = 0; k < j; k++) {
        const a = sim.group[k];
        if (Math.abs(q.s - a.s) > 0.8) continue;
        const room = Math.abs(
          q.x - Math.sin(angle) * 1.24 - (a.x - Math.sin(log.get(a.id)) * 1.24),
        );
        min = Math.min(min, room);
      }
    }
  }
  rates.sort((a, b) => a - b);
  const peak = rates.at(-1),
    p99 = rates[Math.floor(0.99 * rates.length)],
    angle = Math.max(...rolls);
  console.log({ start, peak, p99, angle, min });
  assert(peak < 72 && p99 < 39);
  assert(angle > 20 && angle < 30);
  assert(min > 0.6);
}
const original = race();
original.p.bankRate = 0.19;
const saved = JSON.parse(original.checkpoint());
assert.equal(race(saved).p.bankRate, 0.19);
for (const q of saved.riders) delete q.bankRate;
const legacy = race(saved);
legacy.tick(0.05);
assert(legacy.group.every((q) => Number.isFinite(q.bankRate)));
