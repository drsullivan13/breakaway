import assert from "node:assert/strict";
import { Vector3 as V, Quaternion } from "three";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import { feedHand, feedPose, bendElbow, feedingGlove } from "../../src/render/riders/rider-motion.js";
for (const [drink, slot] of [
  [true, 0],
  [true, 1],
  [false, 0],
  [false, 1],
  [false, 2],
]) {
  let max = 0,
    swing = 0,
    minimum = Infinity,
    when = 0;
  for (const posture of [0, 0.5, 1])
    for (const stand of [0, 1])
      for (const offset of [0, 1.2, 3.8, 5]) {
        let last, lastRotation;
        for (let i = 0; i <= 1000; i++) {
          const pose = feedPose({
            feed: { drink, slot, elapsed: i, duration: 1000 },
          });
          const phase = offset + i * 0.037;
          const tuck = posture * (1 - pose.reach) + pose.lean;
          const b = balance(
            { id: 0, v: 7, phase, stand, watts: 470 },
            tuck,
            pose.reach,
            1,
            i * 0.004,
          );
          const hand = grip(new V(), 1, posture * (1 - pose.reach)),
            elbow = new V();
          const shoulder = new V(
            b.sx + 0.175 * b.rightX,
            b.sy + 0.175 * b.rightY,
            b.sz + 0.175 * b.rightZ,
          );
          const objects = [];
          feedHand(
            hand,
            pose,
            slot,
            (key, color, x, y, z, w, h, d, angle) =>
              objects.push({ key, x, y, z, angle }),
            b.sy + 0.036,
            b.sz,
            b.headX,
            b.headRoll,
            b,
          );
          bendElbow(shoulder, hand, 1, elbow, 0, 0, pose.reach);
          assert(Math.abs(shoulder.distanceTo(elbow) - 0.304) < 1e-7);
          assert(Math.abs(hand.distanceTo(elbow) - 0.315) < 1e-7);
          const d = shoulder.distanceTo(hand);
          if (d > max) {
            max = d;
            when = i;
          }
          minimum = Math.min(minimum, d);
          if (last) swing = Math.max(swing, last.distanceTo(elbow));
          last = elbow;
          const palm = drink ? 0 : pose.reach;
          const drop = Math.min(1, Math.max(0, (0.958 - hand.y) / 0.117)) * (1 - pose.reach);
          const rotation = new Quaternion().setFromEuler(
            feedingGlove(hand, elbow, pose.reach, -0.32 * drop, 0.2 * palm,
              0.18 * drop + 1.14 * palm, drink),
          );
          if (pose.reach === 1) {
            assert(
              new V(0, 0, 1)
                .applyQuaternion(rotation)
                .distanceTo(elbow.clone().sub(hand).normalize()) < 1e-6,
            );
            if (drink) assert(new V(0, 1, 0).applyQuaternion(rotation).x > 0.55);
          }
          if (lastRotation) assert(rotation.angleTo(lastRotation) < 0.14);
          lastRotation = rotation;
          if (pose.drink) assert.equal(objects.length, slot + 1);
          if (i >= 470 && i <= 530) {
            const item = objects.at(-1);
            const extent = drink ? 0.105 : 0.054;
            const tip = new V(
              item.x,
              item.y + extent * Math.cos(item.angle),
              item.z + extent * Math.sin(item.angle),
            );
            const lip = new V(0, -0.075, -0.106)
              .applyAxisAngle(new V(0, 0, 1), b.headRoll)
              .applyAxisAngle(new V(1, 0, 0), 0.06)
              .add(new V(b.headX, b.sy + 0.117, b.sz - 0.122));
            assert(tip.distanceTo(lip) < 1e-7);
          }
        }
      }
  assert(swing < 0.02);
  assert(minimum > 0.23 && max < 0.619);
  console.log({ drink, slot, max, minimum, swing, when });
}
import { Matrix4 } from "three";
import { armSurface } from "../../src/render/riders/rider-arm.js";
for (const low of [true, false]) {
  const capacity = low ? 8 : 22;
  const arms = armSurface(low, capacity),
    g = arms.mesh.geometry;
  const origin = new V(51591, 1660, 13811);
  const frame = new Matrix4().makeTranslation(...origin.toArray());
  for (const angle of [0, 0.05, 0.3, 0.6, 1.3, 1.8, 2.25, 2.38]) {
    arms.reset();
    const wrist = new V(0, -0.315 * Math.cos(angle), -0.315 * Math.sin(angle));
    for (let i = 0; i < capacity; i++)
      arms.add(frame, new V(0, 0.304, 0), new V(), wrist, 0xc38359, 1);
    arms.finish();
    const { position: p, normal: n } = g.attributes;
    assert.equal(g.drawRange.count, low ? g.index.count : 336 * 3 * capacity);
    assert(arms.mesh.position.equals(origin));
    for (let i = 0; i < p.count; i++) {
      assert(new V().fromBufferAttribute(p, i).length() < 0.34);
      assert(Math.abs(new V().fromBufferAttribute(n, i).length() - 1) < 1e-5);
    }
    for (let i = 0; i < g.drawRange.count / capacity; i += 3) {
      const [a, b, c] = [0, 1, 2].map((j) =>
        new V().fromBufferAttribute(p, g.index.getX(i + j)),
      );
      const face = b.sub(a).cross(c.sub(a));
      assert(face.length() > 1e-7);
      const mean = new V();
      for (let j = 0; j < 3; j++)
        mean.add(new V().fromBufferAttribute(n, g.index.getX(i + j)));
      assert(face.dot(mean) > 0, "inverted triangle " + i + " at " + angle);
    }
  }
  arms.reset();
  arms.finish();
  assert.equal(g.drawRange.count, 0);
  console.log(capacity, "arms, elbow flexion and winding passed");
}
