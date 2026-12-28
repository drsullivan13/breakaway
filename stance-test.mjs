import assert from "node:assert/strict";
import { Euler, Vector3 } from "three";
import { balance, ridingStance } from "./cycling-motion.js";
import { pedalStroke } from "./rider-leg.js";
import fs from "node:fs";

const rider = (id = 0) => ({
  id,
  v: 5,
  watts: 375,
  rpm: 65,
  mass: 70,
  phase: 0,
});
function ride(r, grade, n = 10) {
  for (let i = 0; i < n; i++) ridingStance(r, grade, 0.1);
  return r.stand;
}
assert.equal(ride(rider(), 0), 0);
assert.equal(ride({ ...rider(), rpm: 95 }, 0.11), 0);
const lead = rider();
assert.equal(ride(lead, 0.11), 1);
lead.rpm = 92;
assert.equal(ride(lead, 0.11), 1);
assert.equal(ride(lead, 0.11, 100), 0);
assert(lead.seatedTime > 0);
lead.watts = 500;
assert.equal(ride(lead, 0.11), 1);
for (const override of [{ tuck: true }, { watts: 0 }, { feed: {} }, { v: 0 }])
  assert.equal(ride({ ...lead, ...override }, 0.11), 0);
let standing = 0,
  cases = 0;
for (let id = 0; id < 176; id++) {
  const r = rider(id);
  r.mass = 70 + ((id * 41) % 17);
  standing += ride(r, 0.11);
  if (id > 23) continue;
  r.stand = 1;
  r.watts = 530;
  for (let i = 0; i < 360; i++) {
    r.phase = (i * Math.PI) / 180;
    const b = balance(r, 0, 0, 1, 0);
    const e = new Euler(b.hipPitch, b.hipYaw, b.hipRoll);
    for (const side of [-1, 1]) {
      const { hip, knee, ankle } = pedalStroke(
        r.phase,
        side,
        b.lift,
        b.shift,
        b.sway,
        b.kneeOpen,
        b,
      );
      const p = new Vector3(0.088 * side, 0, 0)
        .applyEuler(e)
        .add(new Vector3(b.sway, 1.017 + b.lift, 0.165 - b.shift));
      assert(hip.distanceTo(p) < 1e-7);
      assert(knee.x * side >= 0.08699);
      assert(Math.abs(knee.distanceTo(hip) - 0.449) < 1e-7);
      assert(Math.abs(knee.distanceTo(ankle) - 0.439) < 1e-7);
      cases++;
    }
  }
}
assert(standing > 0 && standing < 176);
console.log({ standing, cases });
const prev = global.fetch;
global.fetch = async (f) => new Response(fs.readFileSync(f));
const { race } = await import("./race.js");
global.fetch = prev;
const sim = race();
sim.power = 530;
for (let i = 0; i < 8; i++) sim.tick(0.1);
const restored = race(JSON.parse(sim.checkpoint()));
assert(restored.p.effortTime > 0);
assert.equal(sim.p.effortTime, restored.p.effortTime);
for (let i = 0; i < 20; i++) {
  sim.tick(0.1);
  restored.tick(0.1);
  assert.equal(restored.p.stand, sim.p.stand);
  assert.equal(restored.p.phase, sim.p.phase);
}
