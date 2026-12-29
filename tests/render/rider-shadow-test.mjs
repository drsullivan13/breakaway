import { steeringRig } from "../../src/render/bikes/steering.js";
import * as T from "three";
import assert from "node:assert/strict";
import { shadowField } from "../../src/render/riders/rider-shadow.js";
import { balance } from "../../src/render/riders/cycling-motion.js";
import { pedalStroke } from "../../src/render/riders/rider-leg.js";
const light = [-20, 15, 14],
  field = shadowField(light);
const front = steeringRig();
const origin = new T.Vector3(43110, 1637, 16524);
const step = 16 / 512;
for (const grade of [-0.16, 0, 0.16])
  for (let i = 0; i < 36; i++) {
    field.reset(...origin.toArray());
    const pose = new T.Matrix4()
      .makeRotationFromEuler(
        new T.Euler(Math.atan(grade), (i * Math.PI) / 18, 0, "YXZ"),
      )
      .setPosition(origin);
    const body = balance({ phase: 0, id: 0, v: 9 }, 0, 0, 1, 0);
    front.turn(0);
    field.bike(pose, front, body);
    for (const [wheel, z] of [-0.51, 0.51].entries()) {
      // The bottom of the rim must cover the tyre's road contact point.
      const point = new T.Vector3(0, 0, z)
        .applyMatrix4(pose)
        .applyMatrix4(field.field);
      const offset = (16 * wheel + 12) * 5,
        a = field.data.array;
      assert(
        Math.hypot(a[offset] - point.x, a[offset + 1] - point.y) <
          a[offset + 4],
      );
    }
    const test = origin.clone().add(new T.Vector3(0, 1.5, 0));
    const p = test.clone().applyMatrix4(field.field);
    const q = test
      .clone()
      .addScaledVector(new T.Vector3(...light), -0.1)
      .applyMatrix4(field.field);
    assert(Math.hypot(q.x - p.x, q.y - p.y) < 1e-8);
    field.reset(origin.x + 0.37, origin.y, origin.z);
    const snapped = test.applyMatrix4(field.field);
    for (const axis of ["x", "y"]) {
      const delta = (snapped[axis] - p[axis]) / step;
      assert(Math.abs(delta - Math.round(delta)) < 1e-7);
    }
  }
field.reset(...origin.toArray());
for (let id = 0; id < 65; id++) {
  const body = balance({ phase: id, id, v: 9 }, 0, 0, 1, 0);
  front.turn(0.12);
  field.bike(new T.Matrix4().setPosition(origin), front, body);
  for (const side of [-1, 1]) {
    const { hip, knee, ankle, pedal } = pedalStroke(
      id,
      side,
      body.lift,
      body.shift,
    );
    field.limb(hip, knee, 0.08);
    field.limb(knee, ankle, 0.05);
    field.limb(ankle, pedal, 0.05);
    for (let j = 0; j < 3; j++) field.limb(hip, knee, 0.04);
  }
}
assert.equal(field.count, 65 * 54);
assert(field.count <= field.data.count);
assert(field.data.array.every(Number.isFinite));
console.log(
  "Tyre contact, sun alignment, texel stability and full capacity passed",
);
