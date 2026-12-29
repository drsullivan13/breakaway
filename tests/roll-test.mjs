import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
global.fetch = fetchAsset;
import { doubleFile } from "./descent-scenario.mjs";
const { race, rollBend, roadBend, stationAfter } = await import("../race.js");
// Check the fast local walk against independent distance lookups.
for (const s of [2, 3420, 16617, 16728.3, 25525, 64980]) {
  for (const v of [4, 12, 25]) {
    const d = Math.max(2.5, Math.min(5, v * 0.3));
    const expected = [1, 4, 6, 4, 1].reduce(
      (sum, weight, i) =>
        sum + weight * roadBend(stationAfter(s, 0.12 * v + (i - 2) * d)),
      0,
    );
    assert(Math.abs(rollBend(s, 0, v, 3) - expected / 16) < 1e-8);
  }
}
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
