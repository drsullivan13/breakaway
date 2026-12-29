import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { dragArea } from "../../src/sim/handling.js";
import { sprintGrip, balance, grip } from "../../src/render/riders/cycling-motion.js";
import { feedPose, bendElbow, closePass } from "../../src/render/riders/rider-motion.js";
import { pedalStroke } from "../../src/render/riders/rider-leg.js";
const { race } = await import("../../src/race.js");
// Passing either shoulder affects only the facing arms. A second
// wheel on that side cannot override the closer one, even in rear view.
const arms = new Float32Array(2 * 176);
const player = { id: 0, x: -0.7 };
for (const side of [-1, 1]) {
  const near = { id: 175, x: player.x + side * 0.66 };
  const other = { id: 1, x: player.x - side * 0.66 };
  const weaker = { id: 9, x: player.x + side * 0.78 };
  const facing = side > 0 ? 1 : 0;
  for (const order of [[near, weaker], [weaker, near]]) {
    arms.fill(0);
    for (const q of order) closePass(arms, player, q, q === near ? 0 : 0.9);
    assert.equal(arms[facing], 1);
    assert.equal(arms[1 - facing], 0);
    assert.equal(arms[2 * near.id + 1 - facing], 1);
    assert.equal(arms[2 * near.id + facing], 0);
    closePass(arms, player, other, 0.8);
    assert.equal(arms[1 - facing], 0.5);
  }
  let previous = 1;
  for (let i = 0; i <= 150; i++) {
    arms.fill(0);
    closePass(arms, player, near, i / 100);
    assert(arms[facing] <= previous && previous - arms[facing] < 0.014);
    previous = arms[facing];
  }
  assert.equal(previous, 0);
}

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
    // A handoff, elbow signal or feed takes priority on the occupied arm.
    for (const action of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
      bendElbow(shoulder, hand, side, elbow, ...action);
      const free = elbow.clone();
      bendElbow(shoulder, hand, side, elbow, ...action, 0, 0, 1);
      assert.deepEqual(elbow, free);
    }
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
        const open = elbow.x;
        bendElbow(shoulder, hand, side, elbow, 0, 0, 0, b.footLoad, b.barPull, 1);
        assert(side * (open - elbow.x) > 0);
        assert(Math.abs(elbow.distanceTo(hand) - 0.315) < 1e-7);
        assert(Math.abs(elbow.distanceTo(shoulder) - 0.304) < 1e-7);
        minClearance = Math.min(minClearance, knee.distanceTo(elbow));
        cases++;
      }
      assert(contacts >= 1);
    }
  }
}
assert(minClearance > 0.16);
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
  assert(!sim.p.sprintGrip);
  sim.brake = false;
  sim.power = 0;
  for (let i = 0; i < 1 / dt; i++) sim.tick(dt);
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

// Launch from both a freewheeling tuck and a pedalling tuck.
for (const hz of [8, 30, 60, 144]) {
  for (const power of [0, 220]) {
    const sim = race();
    sim.group.splice(1);
    const p = sim.p;
    Object.assign(p, { s: 14610, v: 13, x: 0, watts: power, pedalPower: power });
    Object.assign(sim, { power, tuck: true, direct: true });
    for (let i = 0; i < 2 * hz; i++) sim.tick(1 / hz);
    assert.equal(p.posture, 1);
    assert.equal(p.stand, 0);
    sim.action("Sprint");
    sim.sprinting = true;
    for (let i = 0; i < 1.4 * hz; i++) {
      const before = dragArea(p);
      sim.tick(1 / hz);
      assert.equal(p.posture, 1);
      assert(dragArea(p) >= before && dragArea(p) <= 0.319001);
      if (!i) assert(!p.sprintGrip && p.watts < 720);
    }
    assert(p.sprintGrip && p.stand === 1 && p.watts === 720);
    sim.sprinting = false;
    for (let i = 0; i < 2 * hz; i++) sim.tick(1 / hz);
    assert.equal(p.posture, 0);
  }
}

for (const [state, grade, load, busy, target] of [
  [{}, 0, 0, true, 720],
  [{ feed: true }, 0, 0, false, 720],
  [{ v: 3 }, 0, 0, false, 720],
  [{}, 0.13, 0, false, 720],
  [{ posture: 0.6 }, 0, 1.6, false, 720],
  [{}, 0, 0, false, 220],
]) {
  const rider = { id: 0, mass: 70, v: 13, posture: 1, watts: 0, stand: 0, ...state };
  sprintGrip(rider, grade, load, busy, 0.1, target);
  assert(rider.posture < (state.posture ?? 1));
}

// Releasing a short sprint before standing must release the grip too.
const tap = { id: 0, mass: 70, v: 13, posture: 1, watts: 0, stand: 0 };
sprintGrip(tap, 0, 0, false, 1 / 60, 720);
assert.equal(tap.posture, 1);
assert.equal(tap.sprintGrip, false);
sprintGrip(tap, 0, 0, false, 1 / 60, 0);
assert(tap.posture < 1);

// Leave both palms on the levers as the rider sits down under braking.
// A release into another sprint should also avoid a trip to the hoods.
for (const hz of [8, 30, 60, 144]) {
  for (const attack of [true, false]) {
    const sim = race();
    sim.group.splice(1);
    const p = sim.p;
    Object.assign(p, { s: 14610, x: 0, v: 15 });
    Object.assign(sim, { direct: true, sprinting: true, power: 0 });
    for (let i = 0; i < 2 * hz; i++) sim.tick(1 / hz);
    assert(p.sprintGrip && p.stand === 1 && p.posture === 1);
    sim.sprinting = false;
    sim.brake = true;
    for (let i = 0; i < 0.75 * hz; i++) {
      sim.tick(1 / hz);
      assert.equal(p.posture, 1);
      assert(!p.sprintGrip);
    }
    assert(p.stand === 0 && p.brakeLoad > 0.95 && p.watts === 0);
    sim.brake = false;
    sim.sprinting = attack;
    for (let i = 0; i < 1.5 * hz; i++) {
      sim.tick(1 / hz);
      if (p.lever || attack) assert.equal(p.posture, 1);
    }
    assert.equal(p.posture, Number(attack));
    assert.equal(p.sprintGrip, attack);
  }
}

// Trail off the brake into a turn. Keep an established grip until exit.
for (const posture of [0, 1]) {
  const rider = { id: 0, mass: 70, v: 13, posture, watts: 0, stand: 0 };
  for (const load of [0, 1, 2, 4, 3, 2, 1.5]) {
    sprintGrip(rider, 0, load, false, 0.1, 0, load < 1.5);
    assert.equal(rider.posture, posture);
    assert.equal(rider.sprintGrip, false);
  }
  sprintGrip(rider, 0, 1, false, 0.1, 0, false);
  assert.equal(rider.posture, posture * 0.75);
}
