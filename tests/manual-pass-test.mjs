import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

function approach(weather, steer, gap = 12) {
  const sim = race();
  const p = sim.p, lead = sim.group[9], front = sim.group[10];
  sim.group.splice(0, sim.group.length, lead, p);
  Object.assign(sim, { direct: true, weather, power: 420, steer });
  Object.assign(p, { s: 14610, x: 0, v: 13, watts: 420, pedalPower: 420 });
  Object.assign(lead, { s: p.s + gap, x: 0, v: 9 });
  return { sim, p, lead, front };
}

for (const hz of [8, 30, 60, 144]) {
  for (const weather of [0, 1, 2]) {
    for (const side of [-1, 1]) {
      const { sim, p, lead } = approach(weather, side);
      let braked = false;
      for (let i = 0; i < 2 * hz && Math.abs(p.x - lead.x) < 0.66; i++) {
        sim.tick(1 / hz);
        braked ||= sim.braking > 0;
        if (weather !== 2) assert(p.watts > 0, "power cut during pass");
      }
      assert((p.x - lead.x) * side >= 0.66);
      assert.equal(braked, weather === 2, "allow more stopping room in snow");
    }
    const { sim, p, lead } = approach(weather, 0);
    let braked = false;
    for (let i = 0; i < 6 * hz; i++) {
      sim.tick(1 / hz);
      braked ||= sim.braking > 0;
      assert(lead.s - p.s >= 1.85, "wheel overlap");
    }
    assert(braked, "closing directly behind a slower rider");
  }
  for (const mode of ["close", "assisted", "chain"]) {
    const { sim, lead, front } = approach(0, 0, mode === "close" ? 4 : 12);
    if (mode === "assisted") sim.direct = false;
    if (mode === "chain") {
      Object.assign(front, { s: lead.s + 3, x: 0, v: 3 });
      sim.group.unshift(front);
    }
    sim.tick(1 / hz);
    assert(sim.braking > 0, mode);
  }
}
