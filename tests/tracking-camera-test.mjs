import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { Matrix4, PerspectiveCamera, Vector3 } from "three";
global.fetch = fetchAsset;
const { at, direction, shoulder } = await import("../race.js");
const { trackingCamera } = await import("../tracking-camera.js");
for (const aspect of [390 / 844, 1, 16 / 9]) {
  const cam = new PerspectiveCamera(aspect < 1 ? 70 : 54, aspect, 0.1, 9000);
  const p = { s: 0, x: 0 },
    r = { p, group: [p], camera: "track" };
  let maximum = 0,
    worst,
    vertical = 0;
  const v = new Vector3();
  for (const lane of [-1, 0, 1]) {
    const track = trackingCamera();
    for (let s = 0; s <= 65000; s += 2) {
      p.s = s;
      p.x = lane * Math.min(2.68, shoulder(s) - 0.61);
      const side = track(cam, r, 0.12);
      assert(side === 1 || side === -1);
      cam.updateMatrixWorld();
      const d = direction(s),
        sn = Math.sin(d),
        cs = Math.cos(d);
      for (const [y, z] of [
        [0.34, 0.81],
        [0.34, -0.83],
        [1.65, -0.32],
        [0, 0.48],
        [0, -0.47],
      ]) {
        v.set(
          at(s, 0) + p.x * cs + z * sn,
          at(s) + y,
          at(s, 1) - p.x * sn + z * cs,
        ).project(cam);
        assert(Number.isFinite(v.x) && v.z > 0 && v.z < 1);
        if (Math.abs(v.x) > maximum) {
          maximum = Math.abs(v.x);
          worst = { s, lane, y, z };
        }
        if (Math.abs(v.y) > vertical) {
          vertical = Math.abs(v.y);
          worst = {
            s,
            lane,
            y,
            z,
            cam: cam.position.toArray(),
            rider: [at(s, 0) + p.x * cs, at(s), at(s, 1) - p.x * sn],
          };
        }
      }
    }
  }
  console.log({ aspect, maximum, vertical, worst });
  assert(maximum < 1 && vertical < 1);
  const track = trackingCamera();
  p.x = 0;
  p.s = 64700;
  let reads = 0;
  const q = { get s() { reads++; return p.s; }, x: 1.25 };
  r.group.push(q);
  assert.equal(track(cam, r, 1), -1);
  assert.equal(reads, 1, "camera entry must scan the field once");
  const original = cam.position.clone();
  q.x = -1.25;
  for (let i = 0; i < 60; i++) assert.equal(track(cam, r, 0.016), -1);
  assert(cam.position.y - original.y > 1);
  r.rear = true;
  const held = cam.position.clone();
  assert.equal(track(cam, r, 0.1), 0);
  assert(held.equals(cam.position));
  r.rear = false;
  r.camera = "chase";
  assert.equal(track(cam, r, 0.1), 0);
  r.camera = "track";
  assert.equal(track(cam, r, 0.1), 1);
}
const { trackingFlow } = await import("../effects.js");
const camera = new PerspectiveCamera(54, 1.6, 0.1, 1000);
const flow = new Vector3();
const projectionView = new Matrix4();
const rearward = new Vector3(0, 0, 1);
for (const side of [-1, 1]) {
  camera.position.set(side * 3, 0, 0);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  projectionView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  trackingFlow(flow, projectionView, rearward);
  assert(Math.abs(flow.z) < 1e-6 && Math.abs(flow.y) < 1e-6);
  assert(flow.x * side < -0.5);
}
// Compare the flow field against a fixed point seen from two camera
// positions one centimetre apart. Include lane changes, a high chase
// camera, reverse view and banked portrait and landscape projections.
let worstFlow = 0;
for (const aspect of [390 / 844, 16 / 9]) {
  camera.aspect = aspect;
  camera.fov = aspect < 1 ? 81 : 68;
  camera.updateProjectionMatrix();
  for (const yaw of [0, 0.17, Math.PI - 0.25]) {
    for (const pitch of [-0.5, -0.12, 0.08]) {
      camera.rotation.set(pitch, yaw, 0.02, "YXZ");
      for (const cross of [-0.38, 0, 0.38]) {
        camera.position.set(3821, 1278, -14205);
        camera.updateMatrixWorld();
        projectionView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
        rearward.set(cross, -0.08, Math.sqrt(1 - cross * cross)).normalize();
        trackingFlow(flow, projectionView, rearward);
        const world = camera.localToWorld(new Vector3(-1.2, -1.1, -7));
        const before = world.clone().project(camera);
        camera.position.addScaledVector(rearward, -0.01);
        camera.updateMatrixWorld();
        const after = world.clone().project(camera);
        const depth = -camera.worldToLocal(world).z;
        for (const axis of ["x", "y"]) {
          const measured = (after[axis] - before[axis]) * 0.5 * depth / 0.01;
          const prediction = flow[axis] + before[axis] * 0.5 * flow.z;
          worstFlow = Math.max(worstFlow, Math.abs(measured - prediction));
        }
      }
    }
  }
}
assert(worstFlow < 1e-8);
console.log({ worstFlow });
trackingFlow(flow, null);
assert.deepEqual(flow.toArray(), [0, 0, 1]);
console.log("Lateral tracking blur and radial chase reset passed");

// An aligned wheel or a close pass raises the chase view equally on
// both sides. It should stay low on an open road and ignore finishers.
const { chaseClearance, chaseRearLimit } = await import("../tracking-camera.js");
const p = { x: 0, v: 16, s: 14610, previous: 14609.6 };
const scene = { p };
const wheel = (gap, x) => ({ s: p.s + gap, v: p.v, x, previous: p.s + gap - 0.4 });
for (const side of [-1, 1]) {
  const q = wheel(-1, side * 0.66);
  const follow = chaseClearance();
  assert.equal(follow(scene, [p, q], 0.01, 1), 1);
  assert.equal(follow(scene, [p, q], 0.01, 0.5), 0.5);
  assert.equal(follow(scene, [p, q], 0.01, 0), 0);
  assert.equal(follow(scene, [p], 0.01, 1), 0);
  for (const rider of [wheel(-4, 0), wheel(7, 0), wheel(0, side * 1.45),
    { ...wheel(2.25, 0), finish: 15 }])
    assert.equal(follow(scene, [p, rider], 0.05, 1), 0);
}

// Holding a wheel just out of sight must leave the lens at road height.
for (const gap of [-2.2, -chaseRearLimit - 0.01]) {
  for (const closing of [-2, 0]) {
    const follower = { ...wheel(gap, 0), v: p.v + closing };
    assert.equal(chaseClearance()(scene, [p, follower], 0.1, 1), 0);
  }
}

// A pass on either side should already be lifting the lens when the
// approaching rider first becomes visible, including at low frame rates.
for (const hz of [8, 24, 60, 120]) {
  for (const closing of [2, 4, 6]) {
    for (const side of [-0.66, 0.66]) {
      const camera = chaseClearance();
      let height = 0;
      for (let step = -hz; step <= 0; step++) {
        const rider = wheel(-chaseRearLimit + closing * step / hz, side);
        rider.v += closing;
        const next = camera(scene, [p, rider], 1 / hz, 1);
        if (step / hz <= -0.4) assert(next < 1e-12);
        assert(next >= height && next <= 1);
        height = next;
      }
      assert(height > 0.55);
    }
  }
}

// Test the analytic spring at the same elapsed times, including a
// half-second opening in the line that should not drop the camera fully.
for (const hz of [8, 24, 60, 120]) {
  const follow = chaseClearance(), dt = 1 / hz;
  const group = [wheel(2.4, 0), p];
  follow(scene, [p], dt, 1);
  let height = 0;
  for (let i = 1; i <= 4 * hz; i++) {
    const next = follow(scene, group, dt, 1);
    assert(next >= height && next <= 1);
    if (i === hz / 2) assert(Math.abs(next - (1 - 5 * Math.exp(-4))) < 1e-9);
    height = next;
  }
  for (let i = 1; i <= 5 * hz; i++) {
    const next = follow(scene, [p], dt, 1);
    assert(next <= height && next >= 0);
    if (i === hz / 2) assert(Math.abs(next - 2.5 * Math.exp(-1.5)) < 1e-9);
    height = next;
  }
  assert.equal(height, 0);
}

// Use sorted prior stations to skip a distant peloton. Include a rider
// whose advance brought them across the back boundary in the last step.
const group = Array.from({ length: 175 }, (_, i) => wheel(800 - i * 10, 2));
const passing = { ...wheel(-1, 0.66), previous: p.s - 5 };
group.splice(81, 0, passing);
let reads = 0;
const counted = new Proxy(group, {
  get(array, prop) {
    if (prop !== "length") reads++;
    return array[prop];
  },
});
const follow = chaseClearance();
assert.equal(follow({ p, maxAdvance: 4 }, counted, 0.1, 0), 0);
assert.equal(reads, 0);
assert.equal(follow({ p, maxAdvance: 4 }, counted, 0.1, 1), 1);
assert(reads < 16);
console.log("Chase lift, camera return, frame rates and field window passed", { reads });
