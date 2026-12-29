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

// A hard pull out of the slipstream starts on the same line. Once the
// bike is separating, keep the stroke loaded all the way past the wheel.
for (const hz of [8, 24, 30, 60, 120, 144]) {
  for (const side of [-1, 1]) {
    for (const [weather, gap] of [[0, 8], [1, 10]]) {
      const { sim, p, lead } = approach(weather, side, gap);
      let clear = false;
      for (let i = 0; i < 2 * hz; i++) {
        sim.tick(1 / hz);
        assert.equal(sim.braking, 0);
        assert(p.watts > 0);
        if ((p.x - lead.x) * side >= 0.66) {
          clear = true;
          break;
        }
      }
      assert(clear);
    }
    // Replay the same near-clear pass with a hazard or reversal.
    // The third rider may enter either the forward or the rear scan.
    for (const mode of ["clear", "abort", "merging", "behind", "beside", "ahead", "chain"]) {
      const { sim, p, lead, front } = approach(0, side, 5.95);
      Object.assign(p, { x: 0.45 * side, crossSpeed: 1.3 * side });
      if (mode === "abort") sim.steer = -side;
      if (mode === "merging") lead.crossSpeed = side * 1.3;
      const other = {
        behind: [-3, 16, 1.16],
        beside: [0.2, 13, 1.16],
        ahead: [5.4, 9, 0.8],
        chain: [8.6, 2, 0],
      }[mode];
      if (other) {
        const [distance, speed, lane] = other;
        Object.assign(front, { s: p.s + distance, v: speed, x: lane * side });
        sim.group.push(front);
      }
      sim.tick(1 / hz);
      assert.equal(sim.braking > 0, mode !== "clear", mode + " at " + hz);
    }
  }
}

// Abort at different points in the move. Keep a wheel-length gap when
// returning behind the leader, without an abrupt speed clamp.
let minimum = Infinity, peak = 0;
for (const weather of [0, 1, 2])
  for (const hz of [8, 30, 60, 144])
    for (const side of [-1, 1])
      for (const gap of [7, 8, 9, 10, 12])
        for (const turn of [0.25, 0.38, 0.5, 0.6, 0.7, 0.8]) {
          const { sim, p, lead } = approach(weather, side, gap);
          for (let i = 0; i < 3 * hz; i++) {
            if (i / hz >= turn) sim.steer = i / hz < turn + 0.3 ? -side : 0;
            const speed = p.v;
            sim.tick(1 / hz);
            if (Math.abs(p.x - lead.x) >= 0.65) continue;
            minimum = Math.min(minimum, Math.abs(p.s - lead.s));
            peak = Math.max(peak, (speed - p.v) * hz);
          }
        }
assert(minimum >= 2.05 && peak < 4);
console.log("Interrupted passes", { minimum, peak });
