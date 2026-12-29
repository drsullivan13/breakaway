import assert from "node:assert/strict";
import { Euler, Vector3 } from "three";
import { steeringRig } from "../../src/render/bikes/steering.js";
import { carbonTyre, raceTyre } from "../../src/sim/bike-fit.js";
import { wheelRadius } from "../../src/sim/gearing.js";

const rig = steeringRig();
const scratch = rig.contact(0, 1, carbonTyre);
let gap = 0,
  offset = 0,
  uncorrected = 0;
for (const tube of [carbonTyre, raceTyre]) {
  for (let i = -13; i <= 13; i++) {
    const bank = i * 0.05;
    for (let j = -12; j <= 12; j++) {
      rig.turn(j * 0.03);
      const patch = rig.contact(Math.sin(bank), Math.cos(bank), tube);
      assert.equal(patch, scratch);
      // Independently sample the tyre centreline through the full fork
      // and frame transforms, then subtract the circular cross section.
      const frame = new Euler(patch.pitch, 0, bank, "YXZ");
      for (const front of [true, false]) {
        const point = new Vector3();
        const bottom = new Vector3(0, Infinity, 0);
        const z = front ? -0.51 : 0.51;
        for (let k = 0; k < 4096; k++) {
          const a = (k * Math.PI) / 2048;
          const radius = wheelRadius - tube;
          point.set(
            0,
            wheelRadius - radius * Math.cos(a),
            z + radius * Math.sin(a),
          );
          if (front) rig.point(point);
          point.applyEuler(frame);
          if (point.y < bottom.y) bottom.copy(point);
        }
        gap = Math.max(gap, Math.abs(bottom.y + patch.lift - tube));
        offset = Math.max(
          offset,
          Math.hypot(
            bottom.x - (front ? patch.x : patch.rearX),
            bottom.z - (front ? patch.z : patch.rearZ),
          ),
        );
        if (front) {
          const axle = new Vector3(1, 0, 0).applyQuaternion(rig.rotation);
          axle.applyAxisAngle(new Vector3(0, 0, 1), bank);
          const tilted = axle
            .clone()
            .applyAxisAngle(new Vector3(1, 0, 0), patch.pitch);
          assert(
            Math.abs(
              tilted.x * Math.sin(patch.yaw) + tilted.z * Math.cos(patch.yaw),
            ) < 1e-10,
          );
          uncorrected = Math.max(
            uncorrected,
            Math.abs(
              wheelRadius * Math.cos(bank) -
                (wheelRadius - tube) * Math.hypot(axle.x, axle.z) -
                tube,
            ),
          );
        }
      }
    }
  }
}
console.log(
  "Maximum tyre clearance error before/after and shadow offset (m)",
  uncorrected,
  gap,
  offset,
);
assert(gap < 0.0001);
assert(offset < 0.002);
