import { carbonTyre, raceTyre } from "../../src/sim/bike-fit.js";
import { steerBike } from "../../src/sim/handling.js";
import { forkYaw, steeringRig } from "../../src/render/bikes/steering.js";
import { grip, balance } from "../../src/render/riders/cycling-motion.js";
import { Vector3, Quaternion } from "three";
import assert from "node:assert/strict";
import { feedHand, feedPose } from "../../src/render/riders/rider-motion.js";
import { buildBike } from "../../src/render/bikes/player-bike.js";
import { equipment } from "../../src/render/bikes/equipment.js";
for (const low of [true, false]) {
  const g = {},
    m = {};
  buildBike(g, m, low);
  equipment(g, m, low);
  for (const key of ["carbonFork", "raceFork"]) {
    g[key].computeBoundingBox();
    const box = g[key].boundingBox;
    assert(box.min.y < 0.35 && box.max.y > 0.94 && box.max.z < -0.3);
    assert(box.min.x < -0.2 && box.max.x > 0.2);
    assert(g[key].attributes.teamPaint.array.includes(1));
  }
  for (const key of ["carbonFrame", "frameset"]) {
    g[key].computeBoundingBox();
    assert(g[key].boundingBox.min.z > -0.51);
  }
}
const rig = steeringRig();
// Include opposite signs during steering reversals. After the fork
// turns, fitting the tyre to the road introduces a small pitch change.
let worst = 0;
const axle = new Vector3();
for (let roll = -60; roll <= 60; roll++) {
  const sin = Math.sin(roll / 100), cos = Math.cos(roll / 100);
  for (let i = -36; i <= 36; i++) {
    const yaw = i / 100;
    rig.turn(yaw, sin, cos);
    axle.set(1, 0, 0).applyQuaternion(rig.rotation);
    const heading = Math.atan2(-axle.z, cos * axle.x - sin * axle.y);
    assert(Math.abs(heading - yaw) < 1e-12);
    for (const tube of [carbonTyre, raceTyre]) {
      const patch = rig.contact(sin, cos, tube);
      worst = Math.max(worst, Math.abs(patch.yaw - yaw));
    }
  }
}
console.log("Peak fitted heading error in degrees", worst * 180 / Math.PI);
assert(worst < 0.01);
for (const yaw of [0, 0.085, 0.15, 0.23, 0.36]) {
  let max = 0,
    where,
    travel = 0;
  for (const sign of [-1, 1]) {
    const angle = sign * yaw;
    rig.turn(angle);
    for (const point of [
      new Vector3(0, 0.344, -0.51),
      new Vector3(0, 0.868, -0.395),
    ])
      assert(point.distanceTo(rig.point(point.clone())) < 1e-12);
    for (let i = 0; i < 24; i++) {
      const wheel = rig.orient(
        new Quaternion().setFromAxisAngle(
          new Vector3(1, 0, 0),
          (i * Math.PI) / 12,
        ),
      );
      const axle = new Vector3(1, 0, 0).applyQuaternion(wheel);
      assert(Math.abs(Math.atan2(-axle.z, axle.x) - angle) < 1e-12);
    }
    for (const slot of [0, 1]) {
      const rest = rig.point(grip(new Vector3(), 1, 0));
      for (const elapsed of [0, 0.5, 1]) {
        const pose = feedPose({
          feed: { elapsed, duration: 1, drink: true, slot },
        });
        const hand = rest.clone();
        feedHand(hand, pose, 0, () => {}, 1.35, -0.29);
        if (elapsed === 0.5) assert(hand.distanceTo(rest) > 0.3);
        else assert(hand.distanceTo(rest) < 1e-12);
      }
    }
    for (const lean of [0, sign * 0.48, -sign * 0.48])
      for (let id = 0; id < 176; id++) {
        const breadth = id ? 0.925 + ((id * 37) % 15) * 0.01 : 1,
          size = id ? 0.955 + ((id * 11) % 10) * 0.01 : 1;
        for (const tuck of [0, 0.125, 0.25, 0.375, 0.45, 0.5, 0.625, 0.75, 0.875, 1]) {
          const b = balance(
            { id, v: 8, phase: 0, drive: 0, watts: 0 },
            tuck,
            0,
            size,
            2,
            0,
            lean,
          );
          const roll = lean + b.rock;
          rig.turn(angle, Math.sin(roll), Math.cos(roll));
          for (const side of [-1, 1]) {
            const half = side * 0.175 * breadth;
            const shoulder = new Vector3(
              b.sx + half * b.rightX,
              b.sy + half * b.rightY,
              b.sz + half * b.rightZ,
            );
            const wrist = grip(new Vector3(), side, tuck);
            const hand = rig.point(wrist.clone());
            travel = Math.max(travel, wrist.distanceTo(hand));
            if (shoulder.distanceTo(hand) > max) {
              max = shoulder.distanceTo(hand);
              where = { side, id, tuck, sign };
            }
          }
        }
      }
  }
  assert(max < 0.619);
  if (yaw > 0) assert(travel > 0.02);
  console.log({ yaw, max, where, travel });
}

// The fork changes direction while the frame is still rolling back.
// The neutral position must also be independent of the road underneath.
for (const hz of [12, 24, 60, 120]) {
  const dt = 1 / hz;
  for (const sign of [-1, 1]) {
    const r = { v: 8, bank: 0, x: 0, crossSpeed: 0 };
    const contact = {};
    const step = (input) => {
      r.x = steerBike(r, input, dt, -3, 3, 1, 0, 0, 0, dt, contact);
      return forkYaw(r, 0);
    };
    for (let i = 0; i < hz / 2; i++) assert(step(sign) * sign < 0);
    const reverse = step(-sign);
    assert(reverse * sign > 0);
    assert(r.bank * sign < 0);
    assert.equal(forkYaw(r, 0.07), reverse);
    for (let i = 0; i < hz; i++) step(0);
    assert.equal(Math.abs(forkYaw(r, 0.07)), 0);
  }
}
assert.equal(forkYaw({ v: 1, bank: 0, steerLoad: 7.8 }, 0), 0.36);
assert.equal(forkYaw({ v: 8, bank: 0 }, -0.08), Math.atan(-0.08 * 1.02));
console.log("Fork reversal, release, steering stops and assisted cornering passed");
