import assert from "node:assert/strict";
import { Vector3 } from "three";
import { steerBike } from "../../src/sim/handling.js";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import { steeringRig, forkYaw } from "../../src/render/bikes/steering.js";

const bars = steeringRig();
let reach = 0, rate = 0;
for (const hz of [12, 24, 60, 120]) {
  const dt = 1 / hz;
  for (const v of [3, 5, 8, 12, 18, 24]) {
    for (const sign of [-1, 1]) {
      const r = { id: 0, phase: 0, drive: 0, watts: 0, v, bank: 0, x: 0, crossSpeed: 0 };
      let previous = 0;
      for (let i = 0; i < 2 * hz; i++) {
        const steer = i < hz / 2 ? sign : i < hz ? -sign : 0;
        r.x = steerBike(r, steer, dt, -3, 3, 1, 0, 0, 0, dt, {});
        const pose = balance(r, 0, 0, 1, i * dt);
        const yaw = pose.turnYaw;
        rate = Math.max(rate, Math.abs(yaw - previous) * hz);
        previous = yaw;
        assert(Math.abs(yaw) <= 0.48);
        if (!i) assert(yaw * sign < 0);
        if (i === hz / 2 + Math.floor(hz / 6)) assert(yaw * sign > 0);
        assert(Math.abs(pose.twist - yaw * 0.1) < 1e-8);
        for (const tuck of [0, 0.25, 0.5, 0.75, 1]) {
          const b = balance(r, tuck, 0, 1, i * dt);
          const roll = r.bank + b.rock;
          bars.turn(forkYaw(r, 0), Math.sin(roll), Math.cos(roll));
          for (const side of [-1, 1]) {
            const half = 0.175 * side;
            const shoulder = new Vector3(
              b.sx + half * b.rightX,
              b.sy + half * b.rightY,
              b.sz + half * b.rightZ,
            );
            const hand = bars.point(grip(new Vector3(), side, tuck));
            reach = Math.max(reach, shoulder.distanceTo(hand));
          }
        }
      }
      assert(Math.abs(previous) < 0.001);
    }
  }
}
assert(reach < 0.619 && rate < 3.3);
console.log({ reach, rate });

// Course preview and lateral drift must not steer the manual pose.
// Reaching for a bottle or looking behind takes priority.
const rider = { id: 0, phase: 0, v: 9, bank: 0, steerLoad: 0, crossSpeed: 2 };
assert.equal(balance(rider, 0, 0, 1, 0, 0, -0.42).turnYaw, 0);
rider.bank = 0.43;
const looking = balance(rider, 0, 0, 1, 0).turnYaw;
assert(looking > 0.3);
assert.equal(balance(rider, 0, 1, 1, 0).turnYaw, 0);
assert.equal(balance(rider, 0, 0, 1, 0, -1).turnYaw, 0);
rider.v = 0;
assert.equal(balance(rider, 0, 0, 1, 0).turnYaw, 0);
