import assert from "node:assert/strict";
import { Line3, Quaternion, Vector3 } from "three";
import { grip, gripPitch } from "../../src/render/riders/cycling-motion.js";
import { steeringRig } from "../../src/render/bikes/steering.js";
import { glove } from "../../src/render/riders/gloves.js";

const bars = steeringRig();
const axis = new Vector3(1, 0, 0);
for (const low of [true, false]) {
  for (const side of [-1, 1]) {
    const g = glove(side, low);
    const { position, normal, color } = g.attributes;
    for (let i = 0; i < g.index.count; i += 3) {
      const ids = [...g.index.array.subarray(i, i + 3)];
      const [a, b, c] = ids.map(k => new Vector3().fromBufferAttribute(position, k));
      const mean = new Vector3();
      for (const k of ids) mean.add(new Vector3().fromBufferAttribute(normal, k));
      assert(b.sub(a).cross(c.sub(a)).dot(mean) > 0, "Folded glove triangle");
    }

    for (const yaw of [-0.36, 0, 0.36]) {
      bars.turn(yaw);
      // Player brake blade tapers from a 9 mm radius at the pivot.
      const x = 0.207 * side;
      const blade = new Line3(
        bars.point(new Vector3(x, 0.916, -0.618)),
        bars.point(new Vector3(x, 0.812, -0.637)),
      );
      const origin = bars.point(grip(new Vector3(), side, 0));
      let prior = Infinity;
      for (let i = 0; i <= 10; i++) {
        const pitch = gripPitch(0, 0, 0, i / 10);
        const rotation = bars.orient(new Quaternion().setFromAxisAngle(axis, pitch));
        let gap = Infinity;
        for (let k = 0; k < position.count; k++) {
          if (color.getX(k)) continue;
          const pad = new Vector3().fromBufferAttribute(position, k)
            .applyQuaternion(rotation).add(origin);
          gap = Math.min(gap, pad.distanceTo(blade.closestPointToPoint(pad, true, new Vector3())));
        }
        assert(gap < prior && gap >= 0.007, "Finger crossed the brake blade");
        prior = gap;
      }
      assert(prior < 0.009, "Finger missed the lever");
    }
  }
}
for (const pose of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
  assert.equal(gripPitch(...pose, 1), gripPitch(...pose, 0));
}
console.log("Glove winding, steering and brake contact passed");
