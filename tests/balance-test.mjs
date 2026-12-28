import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { Euler, Vector3 } from "three";
import { advanceCranks, balance, grip } from "../cycling-motion.js";
import { bendElbow } from "../render/riders/rider-motion.js";
import { pedalStroke } from "../render/riders/rider-leg.js";
let cases = 0,
  maxDrift = 0,
  maxReach = 0;
for (const stand of [0, 0.5, 1]) {
  for (const tuck of stand ? [0] : [0, 0.25, 0.5, 0.75, 1]) {
    for (const size of [0.955, 1, 1.045]) {
      for (let i = 0; i < 360; i++) {
        const phase = (i * Math.PI) / 180;
        const r = {
          phase,
          drive: 1,
          id: 0,
          stand,
          v: 6,
          watts: stand ? 580 : 280,
        };
        const b = balance(r, tuck, 0, size, phase);
        const e = new Euler(b.pitch, b.twist, b.roll, "ZXY");
        const headTravel =
          b.headX * Math.cos(b.rock) - (b.sy + 0.117) * Math.sin(b.rock);
        maxDrift = Math.max(maxDrift, Math.abs(headTravel));
        if (i === 90) assert(b.rock < 0);
        if (i === 270) assert(b.rock > 0);
        for (const side of [-1, 1]) {
          const w = side * 0.175;
          const seam = new Vector3(w, 0.47 * b.torso, 0)
            .applyEuler(e)
            .add(new Vector3(b.sway, b.y, b.z));
          const anchor = new Vector3(
            b.sx + w * b.rightX,
            b.sy + w * b.rightY,
            b.sz + w * b.rightZ,
          );
          assert(seam.distanceTo(anchor) < 1e-8);
          const hand = grip(new Vector3(), side, tuck),
            elbow = new Vector3();
          bendElbow(anchor, hand, side, elbow);
          maxReach = Math.max(maxReach, hand.distanceTo(anchor));
          assert(Math.abs(elbow.distanceTo(anchor) - 0.304) < 1e-7);
          assert(Math.abs(elbow.distanceTo(hand) - 0.315) < 1e-7);
          const { hip, knee, ankle } = pedalStroke(
            phase,
            side,
            b.lift,
            b.shift,
            b.sway,
            b.kneeOpen,
            b,
          );
          assert(side * knee.x >= 0.08699);
          assert(Math.abs(hip.distanceTo(knee) - 0.449) < 1e-7);
          assert(Math.abs(ankle.distanceTo(knee) - 0.439) < 1e-7);
          cases++;
        }
      }
    }
  }
}
assert(maxDrift < 0.04);
for (const sign of [-1, 1]) {
  const r = { id: 0, phase: 2.1, drive: 1, stand: 0, v: 12, watts: 0 };
  for (let k = 0; k < 25; k++) advanceCranks(r, 0.05, -0.06, sign * 0.024);
  const inside = pedalStroke(r.phase, -sign, 0, 0);
  assert(inside.pedal.y > 0.488);
  assert.equal(r.drive, 0);
  assert.equal(Math.abs(balance(r, 0, 0, 1, 0).rock), 0);
  for (let k = 0; k < 20; k++) advanceCranks(r, 0.05, 0, 0);
  assert(Math.abs(Math.cos(r.phase)) < 1e-7);
  r.watts = 480;
  for (let k = 0; k < 10; k++) advanceCranks(r, 0.05, 0.07, 0);
  assert.equal(r.drive, 1);
}
console.log({ cases, maxDrift, maxReach });

const originalFetch = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = originalFetch;
const sim = race();
sim.power = 560;
const startPhase = sim.p.phase;
for (let i = 0; i < 20; i++) sim.tick(0.05);
assert(sim.stats.standing > 0.4);
assert(
  Math.abs((sim.p.phase - startPhase) / (2 * Math.PI) - sim.stats.revolutions) <
    1e-7,
);
sim.brake = true;
sim.tick(0.05);
assert.equal(sim.p.watts, 0);
assert(sim.p.strokeLoad > 0 && sim.p.strokeLoad < 1);
const midBrake = JSON.parse(sim.checkpoint());
const copy = race(structuredClone(midBrake));
assert.equal(copy.p.strokeLoad, sim.p.strokeLoad);
for (const q of midBrake.riders) delete q.strokeLoad;
const older = race(midBrake);
older.tick(0.05);
assert(Number.isFinite(older.p.strokeLoad));
for (let i = 0; i < 4; i++) {
  sim.tick(0.05);
  copy.brake = true;
  copy.tick(0.05);
  assert.equal(copy.p.strokeLoad, sim.p.strokeLoad);
}
assert.equal(sim.p.rpm, 0);
assert(sim.stats.coasting > 0.2);
const snapshot = JSON.parse(sim.checkpoint());
const restored = race(snapshot);
assert.deepEqual(restored.stats, sim.stats);
assert.equal(restored.p.phase, sim.p.phase);
for (const key of ["standing", "coasting", "revolutions", "pedalling"])
  delete snapshot.stats[key];
const legacy = race(snapshot);
legacy.tick(0.05);
assert(Number.isFinite(legacy.stats.revolutions));
console.log("Crank telemetry, coasting and legacy saves passed");
