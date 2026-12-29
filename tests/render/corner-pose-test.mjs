import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import { bendElbow } from "../../src/render/riders/rider-motion.js";
import { pedalStroke } from "../../src/render/riders/rider-leg.js";

let maxInside = 0, maxOutside = 0;
function checkArms(shoulder, hand, side, load) {
  const rest = new Vector3(), bent = new Vector3();
  const wrist = hand.clone();
  bendElbow(shoulder, hand, side, rest);
  bendElbow(shoulder, hand, side, bent, 0, 0, 0, load);
  assert(hand.equals(wrist));
  assert(Math.abs(bent.distanceTo(shoulder) - 0.304) < 1e-8);
  assert(Math.abs(bent.distanceTo(hand) - 0.315) < 1e-8);
  const shift = (rest.x - bent.x) * Math.sign(load);
  assert(shift > 0);
  if (side * load < 0) maxInside = Math.max(maxInside, shift);
  else maxOutside = Math.max(maxOutside, shift);
  bendElbow(shoulder, hand, side, rest, 0, 1);
  bendElbow(shoulder, hand, side, bent, 0, 1, 0, load);
  assert(rest.equals(bent));
}

let maxReach = 0,
  maxOpen = 0;
for (let id = 0; id < 176; id++) {
  const breadth = id ? 0.925 + ((id * 37) % 15) * 0.01 : 1;
  const size = id ? 0.955 + ((id * 11) % 10) * 0.01 : 1;
  for (const sign of [-1, 1]) {
    const lean = sign * 0.48;
    const r = { id, phase: sign > 0 ? 0 : Math.PI, drive: 0, v: 12, watts: 0 };
    for (const tuck of [0, 0.25, 0.5, 0.75, 1]) {
      const b = balance(r, tuck, 0, size, 2, 0, lean);
      assert(Math.abs(b.headRoll + lean) < 0.4 * Math.abs(lean));
      assert(Math.sign(b.headRoll + lean) === sign);
      assert.equal(balance(r, tuck, 1, size, 2, 0, lean).kneeOpen, sign < 0 ? -0 : 0);
      for (const side of [-1, 1]) {
        const half = side * 0.175 * breadth;
        const anchor = new Vector3(
          b.sx + half * b.rightX,
          b.sy + half * b.rightY,
          b.sz + half * b.rightZ,
        );
        const hand = grip(new Vector3(), side, tuck);
        checkArms(anchor, hand, side, b.footLoad);
        maxReach = Math.max(maxReach, anchor.distanceTo(hand));
        const plain = pedalStroke(r.phase, side, 0, 0);
        const leg = pedalStroke(r.phase, side, 0, 0, 0, b.kneeOpen);
        assert(leg.pedal.equals(plain.pedal));
        assert(Math.abs(leg.hip.distanceTo(leg.knee) - 0.449) < 1e-6);
        assert(Math.abs(leg.ankle.distanceTo(leg.knee) - 0.439) < 1e-6);
        const open = (leg.knee.x - plain.knee.x) * side;
        if (sign === side) assert(Math.abs(open) < 1e-6);
        else assert(open > 0.04);
        maxOpen = Math.max(maxOpen, open);
      }
    }
  }
}
console.log({ maxReach, maxOpen, maxInside, maxOutside });
assert(maxInside > 0.025 && maxInside < 0.045);
assert(maxOutside > 0.01 && maxOutside < maxInside);
assert(maxReach < 0.619);

// On the Peyragudes descent check that the player lifts the inside foot before
// committing to the right turn and holds it while the bunch leans over.
import { doubleFile, hairpinKeys, hairpinBrake } from "../helpers/descent-scenario.mjs";
const { race, roadBend } = await import("../../src/race.js");
for (const rate of [8, 24, 60, 120]) {
  const r = doubleFile(race);
  let early = false,
    apex = false;
  while (r.time < 50 && r.p.s < 16760) {
    r.tick(1 / rate);
    const p = r.p;
    const acceleration = roadBend(p.s) * p.v * p.v;
    if (
      p.s > 16705 &&
      p.s < 16717 &&
      acceleration > -1.55 &&
      p.coastSide === -1
    )
      early = true;
    if (p.s > 16721 && p.s < 16759) {
      apex = true;
      assert(Math.cos(p.phase) < -0.99);
      assert.equal(p.rpm, 0);
    }
  }
  assert(early && apex);
}
console.log("Pedal anticipation and outside-foot loading passed");

// In direct control the course contributes zero lean to the pose. Replay
// a player-steered turn and verify the body follows the banked frame.
import { descentPractice } from "../../src/practice/descent-practice.js";
import { forkYaw, steeringRig } from "../../src/render/bikes/steering.js";
const sim = descentPractice(race());
const bars = steeringRig();
for (let i = 0; i <= 210; i++) {
  sim.steer = hairpinKeys[i] ?? sim.steer;
  sim.brake = hairpinBrake[i] ?? sim.brake;
  sim.tick(1 / 48);
  sim.tick(1 / 48);
  if (i >= 95 && i <= 116) {
    assert(sim.p.lever > 0.99);
    assert(Math.abs(Math.cos(sim.p.phase)) < 1e-6);
  }
  if (i === 144) {
    const upright = balance(sim.p, 0, 0, 1, sim.time);
    assert(Math.abs(upright.turnYaw) < 0.001);
  }
  if (i < 165) continue;
  const p = sim.p;
  const b = balance(p, 0, 0, 1, sim.time, 0, 0);
  assert(p.bank < -0.4 && b.kneeOpen < -0.18);
  assert(b.turnYaw < -0.25 && b.twist < 0);
  if (i === 195) {
    const saved = race(JSON.parse(sim.checkpoint()));
    assert.equal(balance(saved.p, 0, 0, 1, saved.time).turnYaw, b.turnYaw);
  }
  assert(Math.abs(p.bank + b.headRoll) < Math.abs(p.bank) * 0.45);
  assert(Math.cos(p.phase) < -0.99);
  const roll = p.bank + b.rock;
  bars.turn(forkYaw(p, 0), Math.sin(roll), Math.cos(roll));
  for (const side of [-1, 1]) {
    const shoulder = new Vector3(b.sx, b.sy, b.sz).addScaledVector(
      new Vector3(b.rightX, b.rightY, b.rightZ), side * 0.175,
    );
    const hand = bars.point(grip(new Vector3(), side, 0));
    assert(shoulder.distanceTo(hand) < 0.619);
    checkArms(shoulder, hand, side, b.footLoad);
  }
}
