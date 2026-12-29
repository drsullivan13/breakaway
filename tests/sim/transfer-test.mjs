import assert from "node:assert/strict";
import { Vector3 } from "three";
import {
  balance,
  grip,
  ridingStance,
  sprintGrip,
  climbingGrip,
} from "../../src/render/riders/cycling-motion.js";
import { pedalStroke, legBuffer } from "../../src/render/riders/rider-leg.js";
import { saddleRise } from "../../src/sim/bike-fit.js";

let cases = 0,
  longest = 0,
  legReach = 0,
  fastest = 0;
const arm = new Vector3(),
  hand = new Vector3(),
  leg = legBuffer();
for (let id = 0; id < 176; id++) {
  const breadth = id ? 0.925 + ((id * 37) % 15) * 0.01 : 1;
  const size = id ? 0.955 + ((id * 11) % 10) * 0.01 : 1;
  for (const tops of [0, 1])
    for (const dt of [1 / 8, 1 / 60]) {
      const r = {
        id,
        phase: id * 2.4,
        mass: 70,
        v: 6,
        watts: 620,
        drive: 1,
        stand: 0,
        tops,
      };
      let prior = 0;
      for (let i = 1; i <= 3 / dt; i++) {
        const t = i * dt;
        if (t > 1.5) r.watts = 290;
        ridingStance(r, 0.085, dt);
        sprintGrip(r, 0.085, 0, false, dt);
        climbingGrip(r, 0.085, false, dt);
        r.phase += dt * (7 + (id % 5));
        const b = balance(r, r.posture, 0, size, t);
        if (r.tops === 1) assert.equal(b.shift, 0);
        if (r.tops >= 0.5) assert.equal(b.lift, saddleRise);
        if (t <= 1.5) assert(b.shift >= prior);
        else assert(b.shift <= prior);
        fastest = Math.max(fastest, Math.abs(b.shift - prior) / dt);
        prior = b.shift;
        if (t === 1.5) assert(b.shift > 0.12);
        if (t === 3) assert.equal(b.shift, 0);
        for (const side of [-1, 1]) {
          const w = 0.175 * breadth * side;
          arm.set(
            b.sx + w * b.rightX,
            b.sy + w * b.rightY,
            b.sz + w * b.rightZ,
          );
          grip(hand, side, r.posture - r.tops);
          longest = Math.max(longest, hand.distanceTo(arm));
          pedalStroke(
            r.phase,
            side,
            b.lift,
            b.shift,
            b.sway,
            b.kneeOpen,
            b,
            leg,
          );
          legReach = Math.max(legReach, leg.hip.distanceTo(leg.ankle));
          assert(Math.abs(leg.knee.distanceTo(leg.ankle) - 0.439) < 1e-7);
          assert(Math.abs(leg.knee.distanceTo(leg.hip) - 0.449) < 1e-7);
          cases++;
        }
      }
    }
}
console.log({ cases, longest, legReach, fastest });
assert(longest < 0.619);
assert(legReach < 0.888);
assert(fastest < 0.55);

// A near-threshold climbing effort must still release the tops, even
// though standing is briefly delayed while the first hand moves.
for (const hz of [8, 20, 60, 120]) {
  const r = {
    id: 0,
    phase: 0,
    mass: 70,
    v: 5,
    watts: 375,
    rpm: 65,
    tops: 1,
    stand: 0,
  };
  for (let i = 1; i <= hz; i++) {
    ridingStance(r, 0.11, 1 / hz);
    climbingGrip(r, 0.11, false, 1 / hz);
    assert(
      Math.abs(r.stand - Math.max(0, Math.min(1, 2 * (i / hz - 0.1)))) < 1e-9,
    );
    if (i === Math.ceil(hz * 0.3)) {
      const aborted = { ...r, watts: 0 };
      for (let j = 0; j < hz; j++) {
        const before = aborted.stand;
        ridingStance(aborted, 0.11, 1 / hz);
        climbingGrip(aborted, 0.11, false, 1 / hz);
        assert(aborted.stand <= before);
      }
      assert.equal(aborted.stand, 0);
    }
  }
}
