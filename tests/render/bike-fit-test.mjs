import assert from "node:assert/strict";
import { Vector3 } from "three";
import { balance } from "../../src/render/riders/cycling-motion.js";
import { pedalStroke } from "../../src/render/riders/rider-leg.js";
import { saddleRise } from "../../src/sim/bike-fit.js";
import { cyclingShoe } from "../../src/render/riders/cycling-shoe.js";

const axis = new Vector3(1, 0, 0);
const shoe = cyclingShoe(false).attributes.position;
const sample = new Vector3();
let nearest = Infinity,
  maxLength = 0;
for (const stand of [0, 0.5, 1]) {
  const extrema = [];
  for (let id = 0; id < 176; id++) {
    let min = 180,
      max = 0,
      last;
    for (let i = 0; i <= 360; i++) {
      const phase = (i * Math.PI) / 180;
      const pose = balance(
        { id, v: 5, phase, stand, watts: 480, drive: 1 },
        0,
        0,
        1,
        0,
      );
      assert(pose.lift >= saddleRise);
      const {
        hip,
        knee,
        ankle,
        shoe: cleat,
        pedal,
        pitch,
      } = pedalStroke(phase, -1, pose.lift, pose.shift, pose.sway, 0, pose);
      assert.equal(cleat, pedal);
      const angle =
        (hip.clone().sub(knee).angleTo(ankle.clone().sub(knee)) * 180) /
        Math.PI;
      min = Math.min(min, angle);
      max = Math.max(max, angle);
      if (last) assert(Math.abs(pitch - last) < 0.005);
      last = pitch;
      if (i === 90) assert(pitch < 0.05 && pitch > -0.19);
      if (i === 180) assert(pitch < -0.15);
      if (i === 270) assert(pitch < -0.22);
      if (id === 0) {
        for (let j = 0; j < shoe.count; j++) {
          sample
            .fromBufferAttribute(shoe, j)
            .applyAxisAngle(axis, pitch)
            .add(cleat);
          nearest = Math.min(
            nearest,
            sample.y * Math.cos(pose.rock) + sample.x * Math.sin(pose.rock),
          );
        }
      }
      for (const drive of [0, 0.5]) {
        const q = balance(
          { id, v: 7, phase, stand, drive, watts: 0 },
          0,
          0,
          1,
          0,
        );
        const leg = pedalStroke(phase, -1, q.lift, q.shift, q.sway, 0, q);
        if (!drive && !stand) assert.equal(leg.pitch, -0.055);
        maxLength = Math.max(maxLength, leg.hip.distanceTo(leg.ankle));
      }
    }
    assert(min > 64 && max < 162);
    if (!stand) assert(max > 140 && max < 146);
    extrema.push(max);
    if (!id) console.log({ stand, min, max });
  }
  assert(Math.max(...extrema) - Math.min(...extrema) > 0.1);
}
console.log({ nearest, maxLength });
assert(nearest > 0.08 && maxLength < 0.88);
