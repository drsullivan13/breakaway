import { steeringRig } from "../../src/render/bikes/steering.js";
import assert from "node:assert/strict";
import * as T from "three";
import { mirrorBatch, reflections } from "../../src/render/riders/rider-reflection.js";
import { shadowField } from "../../src/render/riders/rider-shadow.js";
import { balance } from "../../src/render/riders/cycling-motion.js";
const b = mirrorBatch(),
  shadow = shadowField([-20, 15, 14]);
const cam = new T.PerspectiveCamera(58, 1, 0.09, 13400);
const front = steeringRig();
const origin = new T.Vector3(33700, 1920, -14678);
const body = balance({ id: 0, phase: 1.4, v: 6, stand: 0.8 }, 0, 0, 1, 0);
let cases = 0;
for (const grade of [-0.16, 0, 0.16])
  for (let i = 0; i < 36; i++)
    for (const roll of [-0.48, 0, 0.48]) {
      const yaw = (i * Math.PI) / 18;
      const frame = new T.Matrix4()
        .makeRotationFromEuler(new T.Euler(Math.atan(grade), yaw, 0, "YXZ"))
        .setPosition(origin);
      const bike = frame.clone().multiply(new T.Matrix4().makeRotationZ(roll));
      cam.position.set(0.7, 1.5, 5).applyMatrix4(frame);
      cam.lookAt(origin);
      cam.updateMatrixWorld();
      b.reset(cam);
      shadow.reset(...origin.toArray());
      b.select(roll, 0xffcf00, 0x996644, 0, shadow);
      front.turn(0.08);
      b.bike(bike, front, body);
      assert.equal(b.count, 42);
      assert.equal(shadow.count, b.count);
      const point = new T.Vector3(0.13, 1.2, -0.4);
      b.limb(point, point, 0.05, true);
      assert.equal(shadow.count, b.count);
      const sample = new T.Vector3().fromArray(b.data.array, 42 * 10);
      const expected = point
        .clone()
        .applyMatrix4(new T.Matrix4().makeRotationZ(roll));
      expected.y *= -1;
      expected.applyMatrix4(frame).applyMatrix4(cam.matrixWorldInverse);
      assert(sample.distanceTo(expected) < 0.00001);
      for (const z of [-0.51, 0.51]) {
        const contact = new T.Vector3(0, 0, z);
        b.limb(contact, contact, 0.02);
        const got = new T.Vector3().fromArray(b.data.array, (b.count - 1) * 10);
        assert(
          got.distanceTo(
            contact.applyMatrix4(bike).applyMatrix4(cam.matrixWorldInverse),
          ) < 0.00001,
        );
      }
      cases++;
    }
// The bike is behind the camera but still on the sunlit road. Clipping
// the reflection must not remove any bike or limb segments from its shadow.
const behind = new T.Matrix4().makeTranslation(0, 0, 4);
const dry = shadowField([-20, 15, 14]);
const joint = new T.Vector3(0.2, 1.2, 0.15);
front.turn(-0.12);
dry.reset(0, 0, 4);
dry.bike(behind, front, body);
dry.limb(joint, joint, 0.04);
shadow.reset(0, 0, 4);
b.reset(new T.PerspectiveCamera());
b.select(0, 0xffcc00, 0x996644, 0, shadow);
let points = 0;
b.bike(
  behind,
  {
    point(p) {
      points++;
      return front.point(p);
    },
  },
  body,
);
b.limb(joint, joint, 0.04);
assert.equal(points, 17 + 4, "One rim and two handlebar segments");
assert.equal(b.count, 0);
assert.equal(shadow.count, dry.count);
const used = dry.count * dry.data.stride;
assert.deepEqual(
  shadow.data.array.subarray(0, used),
  dry.data.array.subarray(0, used),
);
b.reset(cam);
for (let i = 0; i < 65; i++) {
  b.select(0, 0xffcc00, 0x996644, 0);
  front.turn(0);
  b.bike(new T.Matrix4().setPosition(origin), front, body);
  for (let k = 0; k < 12; k++) b.limb(new T.Vector3(), new T.Vector3(), 0.06);
}
assert.equal(b.count, 65 * 54);
assert(b.data.array.every(Number.isFinite));
for (const soft of [true, false]) {
  const wet = reflections(soft);
  let current = null,
    alpha = 1,
    draws = 0;
  const renderer = {
    getRenderTarget: () => current,
    getClearAlpha: () => alpha,
    setRenderTarget: (t) => (current = t),
    setClearAlpha: (a) => (alpha = a),
    render(scene, camera) {
      assert.equal(alpha, 0);
      assert.equal(current.width < current.height, camera.aspect < 1);
      assert.equal(scene.children.length, 1);
      assert.equal(scene.children[0].geometry.instanceCount, 0);
      draws++;
    },
  };
  for (const aspect of [1.5, 0.46, 2]) {
    cam.aspect = aspect;
    wet.render(renderer, cam);
    assert.equal(alpha, 1);
    assert.equal(current, null);
  }
  assert.equal(draws, 3);
}
console.log({ cases, segments: b.count });
