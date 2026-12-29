import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { dragArea } from "../handling.js";
import { sprintGrip, balance, grip } from "../cycling-motion.js";
import { feedPose, bendElbow } from "../render/riders/rider-motion.js";
import { pedalStroke } from "../render/riders/rider-leg.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
// Compare against the same shoulder and grip without the pulling force.
for (const loaded of [-1, 1]) {
  const phase = 1.8 + (loaded > 0 ? Math.PI : 0);
  const r = { id: 0, phase, drive: 1, stand: 1, v: 16, posture: 1, barLoad: 1 };
  const b = balance(r, 1, 0, 1, 0);
  for (const side of [-1, 1]) {
    const w = side * 0.175;
    const shoulder = new Vector3(
      b.sx + w * b.rightX,
      b.sy + w * b.rightY,
      b.sz + w * b.rightZ,
    );
    const hand = grip(new Vector3(), side, 1);
    const elbow = new Vector3();
    bendElbow(shoulder, hand, side, elbow);
    const neutral = elbow.x;
    bendElbow(shoulder, hand, side, elbow, 0, 0, 0, 0, b.barPull);
    const outward = (elbow.x - neutral) * side;
    assert(side === loaded ? outward > 0.025 && outward < 0.045 : outward < 0);
  }
  for (const change of [{ stand: 0 }, { frameLoad: 0 }, { barLoad: 0 }])
    assert(!balance({ ...r, ...change }, 1, 0, 1, 0).barPull);
  assert(!balance(r, 1, 1, 1, 0).barPull);
  assert(!balance(r, 1, 0, 1, 0, 1).barPull);
}
let maximum = 0,
  minClearance = Infinity,
  cases = 0;
for (let id = 0; id < 176; id++) {
  const size = id ? 0.955 + ((id * 11) % 10) * 0.01 : 1;
  const breadth = id ? 0.925 + ((id * 37) % 15) * 0.01 : 1;
  for (let i = 0; i < 72; i++) {
    const phase = (Math.PI * i) / 36;
    for (let j = 0; j <= 10; j++) {
      const posture = j / 10;
      const r = { id, phase, drive: 1, watts: 620, stand: 1, v: 7, posture };
      if (!id) {
        r.breathPhase = phase * 3;
        r.breathLoad = 1;
      }
      const b = balance(r, posture, 0, size, phase);
      let contacts = 0;
      for (const side of [-1, 1]) {
        const w = side * 0.175 * breadth;
        const shoulder = new Vector3(
          b.sx + w * b.rightX,
          b.sy + w * b.rightY,
          b.sz + w * b.rightZ,
        );
        const hand = grip(new Vector3(), side, posture),
          elbow = new Vector3();
        if (Math.abs(hand.y - 0.958) < 1e-7 || Math.abs(hand.y - 0.841) < 1e-7)
          contacts++;
        bendElbow(shoulder, hand, side, elbow, 0, 0, 0, b.footLoad, b.barPull);
        maximum = Math.max(maximum, shoulder.distanceTo(hand));
        assert(Math.abs(elbow.distanceTo(hand) - 0.315) < 1e-7);
        assert(Math.abs(elbow.distanceTo(shoulder) - 0.304) < 1e-7);
        const { hip, knee, ankle } = pedalStroke(
          phase,
          side,
          b.lift,
          b.shift,
          b.sway,
          b.kneeOpen,
          b,
        );
        assert(Math.abs(hip.distanceTo(knee) - 0.449) < 1e-7);
        assert(Math.abs(knee.distanceTo(ankle) - 0.439) < 1e-7);
        assert(knee.x * side >= 0.08699);
        minClearance = Math.min(minClearance, knee.distanceTo(elbow));
        cases++;
      }
      assert(contacts >= 1);
    }
  }
}
console.log({ cases, maximum, minClearance });
for (const dt of [0.125, 0.05, 1 / 60, 1 / 120]) {
  const sim = race();
  sim.p.x = 0;
  sim.p.v = 5.5;
  sim.p.s = 61300;
  sim.power = 315;
  for (let i = 0; i < 4 / dt; i++) sim.tick(dt);
  assert.equal(sim.p.tops, 1);
  sim.power = 640;
  let saved, resumed;
  for (let i = 0; i < 1.5 / dt; i++) {
    sim.tick(dt);
    const q = sim.p;
    assert(!(q.tops && q.posture));
    if (resumed) {
      resumed.tick(dt);
      for (const key of [
        "sprintGrip",
        "posture",
        "stand",
        "phase",
        "rpm",
        "barLoad",
        "breathLoad",
        "breathPhase",
      ])
        assert.equal(resumed.p[key], q[key]);
    } else if (q.posture > 0 && q.posture < 0.5) {
      saved = sim.checkpoint();
      resumed = race(JSON.parse(saved));
    }
  }
  assert(saved && sim.p.sprintGrip && sim.p.posture === 1 && !sim.p.tuck);
  assert.equal(sim.p.watts, 640);
  assert.equal(resumed.p.posture, 1);
  for (const checkpoint of [saved, sim.checkpoint()]) {
    for (const code of ["KeyD", "KeyF"]) {
      const c = race(JSON.parse(checkpoint));
      c.food = c.water = 0.5;
      c.action(code);
      for (let i = 0; i < 1 / dt; i++) {
        c.tick(dt);
        if (feedPose(c.p).reach > 0) assert.equal(c.p.posture, 0);
      }
    }
  }
  // Switching to tuck caps power immediately, but lowering the hips takes time.
  resumed.action("KeyT");
  for (let i = 0; i < 1 / dt; i++) {
    const before = dragArea(resumed.p);
    resumed.tick(dt);
    const after = dragArea(resumed.p);
    assert(resumed.p.watts <= 220);
    assert(after <= before && before - after <= 0.5 * dt);
  }
  assert.equal(resumed.p.stand, 0);
  assert.equal(resumed.p.posture, 1);
  sim.brake = true;
  for (let i = 0; i < 0.6 / dt; i++) sim.tick(dt);
  assert.equal(sim.p.posture, 0);
  console.log({ dt, passed: true });
}
const r = { id: 0, mass: 70, v: 6, stand: 1, watts: 580 };
sprintGrip(r, 0.07, 0, false, 1);
assert(r.sprintGrip);
r.watts = 470;
sprintGrip(r, 0.07, 0, false, 1);
assert(r.sprintGrip);
sprintGrip(r, 0.07, 2.1, false, 1);
assert(!r.sprintGrip);
sprintGrip(r, 0.07, 0, false, 1);
assert(!r.sprintGrip);
