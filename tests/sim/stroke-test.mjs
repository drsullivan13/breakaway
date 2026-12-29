import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { Matrix4, Vector3 } from "three";
import { legSurface, pedalStroke } from "../../src/render/riders/rider-leg.js";
import { cyclingShoe } from "../../src/render/riders/cycling-shoe.js";
import { packShoe } from "../../src/render/riders/rider-kit.js";

const va = new Vector3(),
  vb = new Vector3(),
  vc = new Vector3(),
  vn = new Vector3();
const geo = {},
  materials = {};
packShoe(geo, materials);
assert(
  Math.max(...geo.packShoe.index.array) <
    geo.packShoe.attributes.position.count,
);
const frame = new Matrix4().makeRotationY(0.23).setPosition(43860, 1617, 13064);
for (const low of [false, true]) {
  for (const pack of [false, true]) {
    const shoe = cyclingShoe(low, pack);
    const { position, normal, color } = shoe.attributes;
    assert.equal(color.count, position.count);
    assert.equal(normal.count, position.count);
    assert(Math.max(...shoe.index.array) < position.count);
    for (let i = 0; i < normal.count; i++)
      assert(Math.abs(vn.fromBufferAttribute(normal, i).length() - 1) < 1e-4);
    shoe.computeBoundingBox();
    const { min, max } = shoe.boundingBox;
    assert(min.x > -0.057 && max.x < 0.057);
    assert(min.y >= -0.001 && min.y <= 0.006);
    assert(min.z < -0.14 && max.z > 0.123 && max.z - min.z < 0.29);
    if (!pack) assert(min.y <= 0);
    assert(
      shoe.index.count / 3 <= (pack ? (low ? 130 : 200) : low ? 450 : 1350),
    );
    shoe.dispose();
  }
  const legs = legSurface(low);
  let minAngle = 180,
    maxAngle = 0;
  for (let i = 0; i < 360; i++) {
    const phase = (i * Math.PI) / 180;
    for (const stand of [0, 0.5, 1]) {
      legs.reset();
      const lift = stand * 0.065;
      const sway = (0.005 + stand * 0.018) * Math.sin(phase + 0.23);
      let opposite = new Vector3();
      for (const side of [-1, 1]) {
        const stroke = pedalStroke(phase, side, lift, lift * 1.24, sway);
        const { hip, knee, ankle, pedal, pitch } = stroke;
        const angle =
          (hip.clone().sub(knee).angleTo(ankle.clone().sub(knee)) * 180) /
          Math.PI;
        minAngle = Math.min(minAngle, angle);
        maxAngle = Math.max(maxAngle, angle);
        assert(Math.abs(hip.distanceTo(knee) - 0.449) < 1e-7);
        assert(Math.abs(knee.distanceTo(ankle) - 0.439) < 1e-7);
        const crank = new Vector3(0.095 * side, 0.169 * side, 0)
          .applyAxisAngle(new Vector3(1, 0, 0), Math.PI - phase)
          .add(new Vector3(0, 0.32, 0.03));
        assert(crank.distanceTo(pedal) < 1e-8);
        const heel = new Vector3(0, 0.063, 0.065)
          .applyAxisAngle(new Vector3(1, 0, 0), pitch)
          .add(pedal);
        assert(heel.distanceTo(ankle) < 1e-8);
        opposite.add(pedal);
        legs.add(frame, stroke, side, 0xab7650, 0xffde10);
      }
      assert(opposite.distanceTo(new Vector3(0, 0.64, 0.06)) < 1e-8);
      legs.finish();
      const g = legs.mesh.geometry;
      assert(g.drawRange.count > 0 && g.drawRange.count <= g.index.count);
      for (let j = 0; j < g.drawRange.count; j += 3) {
        const q = g.index.array[j],
          u = g.index.array[j + 1],
          v = g.index.array[j + 2];
        const pos = g.attributes.position;
        va.fromBufferAttribute(pos, q);
        vb.fromBufferAttribute(pos, u).sub(va);
        vc.fromBufferAttribute(pos, v).sub(va);
        vn.fromBufferAttribute(g.attributes.normal, q);
        assert(vb.cross(vc).dot(vn) > 0, "Inverted surface on stroke " + i);
      }
      for (const a of Object.values(g.attributes)) {
        const n = a.updateRanges[0].count;
        assert(n > 0 && n <= a.array.length);
        assert(a.array.subarray(0, n).every(Number.isFinite));
      }
    }
  }
  console.log(
    low ? "Performance" : "High",
    "knee angle range",
    minAngle,
    maxAngle,
  );
}

// The release itself must not depend on a rendered frame.
const { race } = await import("../../src/race.js");
for (const key of ["Space", "ArrowLeft", "ArrowRight"]) {
  const r = race();
  r.action("KeyW");
  assert.notEqual(r.followId, null);
  r.action(key);
  assert.equal(r.followId, null);
  assert.equal(r.msg, "Wheel released");
}
const { cameraTraffic } = await import("../../src/render/camera/tracking-camera.js");
const sample = cameraTraffic();
const captain = { id: 0, s: 1432, x: -0.55 };
const pressureAt = (s, x) =>
  sample({ p: captain }, [captain, { id: 1, s: captain.s + s, x: captain.x + x }], false, true).pressure;
assert.equal(pressureAt(-1.3, 0.7), 1);
assert.equal(pressureAt(-1.3, -0.7), 0);
assert.equal(pressureAt(1, 0.7), 0);
assert.equal(pressureAt(-5, 0.7), 0);
for (let i = -500; i < 150; i++) {
  const change = pressureAt(i * 0.01, 0.7) - pressureAt((i - 1) * 0.01, 0.7);
  assert(Math.abs(change) < 0.015);
}
console.log("Quick steering, brake release and overtake camera passed");
