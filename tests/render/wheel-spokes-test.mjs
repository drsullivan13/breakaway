import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { equipment } from "../../src/render/bikes/equipment.js";
import { Matrix4, Vector3 } from "three";
import {
  spokeLayer,
  spokeTravel,
} from "../../src/render/bikes/wheel-spokes.js";
import { advanceCranks } from "../../src/render/riders/cycling-motion.js";
import { wheelRadius } from "../../src/sim/gearing.js";
import { buildBike } from "../../src/render/bikes/player-bike.js";
const tau = Math.PI * 2;
for (const count of [20, 24]) {
  for (const fps of [20, 30, 60, 90, 120]) {
    const limit = (tau * wheelRadius * fps) / (2 * count);
    assert.equal(spokeTravel(0, 1 / fps, count), 0);
    assert(Math.abs(spokeTravel(limit * 0.5, 1 / fps, count) - 0.25) < 1e-7);
    assert.equal(spokeTravel(limit * 1.01, 1 / fps, count), 0.5);
  }
}
for (const low of [true, false]) {
  const { mesh, reset, add, finish } = spokeLayer(low);
  const uniforms = mesh.geometry.attributes.spokeParams;
  const M = new Matrix4().makeRotationX(0.515).setPosition(7, 4, 2);
  reset(1);
  finish();
  assert(!mesh.visible);
  for (const i of [1, 1.1, 1.1, 0]) {
    reset(i);
    for (let j = 0; j < 128; j++) add(M, j === 0 ? 1 : 19, j < 4);
    finish();
    assert(mesh.visible && mesh.count === 128);
    assert.equal(uniforms.getY(0), 24);
    assert.equal(uniforms.getY(127), 20);
    assert.equal(uniforms.getZ(127), 0.5);
    assert(
      Math.abs(
        uniforms.getZ(0) - spokeTravel(1, i === 1.1 ? 0.1 : 1 / 60, 24),
      ) < 1e-6,
    );
    assert.deepEqual(
      Array.from(mesh.instanceMatrix.array.slice(-16)),
      Array.from(new Float32Array(M.elements)),
    );
  }
  const g = {};
  buildBike(g, {}, low);
  const { position, normal } = g.carbonWheel.attributes;
  const faces = new Set();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      r = Math.hypot(position.getY(i), position.getZ(i));
    if (Math.abs(r - 0.08) < 1e-6) {
      assert(Math.abs(Math.abs(x + 0.034) - 0.0009) < 1e-6);
      assert((x + 0.034) * normal.getX(i) > 0);
      faces.add(Math.sign(normal.getX(i)));
    }
  }
  assert.equal(faces.size, 2);
}
// Race wheels share exposure and rim data per bike. Steering still changes
// the front transform independently. Simulate Three consuming each upload.
for (const low of [true, false]) {
  const { mesh, reset, add, finish } = spokeLayer(low, 2);
  const params = mesh.geometry.attributes.spokeParams;
  const front = new Matrix4()
    .makeRotationY(0.08)
    .setPosition(0, wheelRadius, -0.51);
  const rear = new Matrix4().makeTranslation(0, wheelRadius, 0.51);
  assert.equal(params.meshPerAttribute, 2);
  assert.equal(params.count * 2, mesh.instanceMatrix.count);
  function frame(time, speed, carbon, bikes = 64) {
    reset(time);
    for (let i = 0; i < bikes; i++) {
      const v = i === 5 ? speed : 12;
      const type = i === 5 && carbon;
      add(front, v, type);
      add(rear, v, type);
    }
    finish();
    assert.equal(mesh.count, 2 * bikes);
    assert.equal(mesh.visible, bikes > 0);
    if (bikes) {
      assert.deepEqual(
        mesh.instanceMatrix.array.slice(0, 16),
        new Float32Array(front.elements),
      );
      assert.deepEqual(
        mesh.instanceMatrix.array.slice(16, 32),
        new Float32Array(rear.elements),
      );
    }
    mesh.instanceMatrix.clearUpdateRanges();
  }
  frame(0, 10, true);
  assert.deepEqual(params.updateRanges, [{ start: 0, count: 64 * 3 }]);
  params.clearUpdateRanges();
  const version = params.version;
  frame(1 / 60, 15, true);
  frame(2 / 60, 15, true, 0);
  frame(3 / 60, 15, true);
  assert.equal(params.version, version);
  assert.equal(params.updateRanges.length, 0);
  frame(4 / 60, 1, true);
  assert.deepEqual(params.updateRanges, [{ start: 15, count: 3 }]);
  assert.equal(params.getZ(5), Math.fround(spokeTravel(1, 1 / 60, 24)));
  params.clearUpdateRanges();
  frame(5 / 60, 1, false);
  assert.deepEqual(params.updateRanges, [{ start: 15, count: 3 }]);
  assert.equal(params.getX(5), Math.fround(0.282));
  assert.equal(params.getY(5), 20);
  assert.equal(params.getZ(5), Math.fround(spokeTravel(1, 1 / 60, 20)));
}
for (const id of [0, 8, 23, 175]) {
  const r = { id, watts: 0, v: 8, s: 8000, phase: 0, wheelAngle: 0 };
  let distance = 0;
  for (let i = 0; i < 600; i++) {
    r.s += 12; // Station is intentionally unrelated to actual wheel travel.
    r.v = 8 + 6 * Math.sin(i / 50);
    r.watts = i < 250 ? 310 : 0;
    advanceCranks(r, 1 / 60, 0.05, 0);
    distance += r.v / 60;
    assert(
      Math.abs(Math.sin((r.wheelAngle - distance / wheelRadius) / 2)) < 1e-8,
    );
  }
}
const { race } = await import("../../src/race.js");
const sim = race();
for (let i = 0; i < 30; i++) sim.tick(0.05);
const checkpoint = JSON.parse(sim.checkpoint());
const copy = race(JSON.parse(sim.checkpoint()));
for (let i = 0; i < 20; i++) {
  sim.tick(0.05);
  copy.tick(0.05);
  const angles = new Map(sim.group.map((q) => [q.id, q.wheelAngle]));
  for (const q of copy.group) assert.equal(q.wheelAngle, angles.get(q.id));
}
for (const q of checkpoint.riders) delete q.wheelAngle;
const old = race(checkpoint);
old.tick(0.05);
assert(old.group.every((q) => Number.isFinite(q.wheelAngle)));
console.log(
  "Spoke exposure, transforms, rotor faces, coasting and 176 wheel checkpoints passed",
);

// Both quality levels must keep a continuous tyre and spoke bed. Check
// the actual merged wheels so the draw and shadow ranges agree.
for (const low of [true, false]) {
  const geo = {};
  buildBike(geo, {}, low);
  equipment(geo, {}, low);
  for (const [wheel, segments, rings] of [
    [geo.carbonWheel, low ? 24 : 48, low ? 8 : 10],
    [geo.raceWheel, low ? 16 : 28, low ? 4 : 8],
  ]) {
    const { position, normal, color } = wheel.attributes;
    const count = segments * rings;
    const edges = new Map();
    let bottom = Infinity;
    for (let i = 0; i < count; i++) {
      const r = Math.hypot(position.getY(i), position.getZ(i));
      assert(r <= wheelRadius + 1e-6);
      bottom = Math.min(bottom, position.getY(i));
      assert(
        Math.abs(new Vector3().fromBufferAttribute(normal, i).length() - 1) <
          1e-6,
      );
      if (r > 0.342) assert(color.getX(i) < 0.05);
    }
    assert(Math.abs(bottom + wheelRadius) < 1e-6);
    for (let i = 0; i < count * 6; i += 3) {
      const ids = wheel.index.array.subarray(i, i + 3);
      const [a, b, c] = Array.from(ids, (id) =>
        new Vector3().fromBufferAttribute(position, id),
      );
      const face = b.sub(a).cross(c.sub(a));
      const n = new Vector3();
      for (let j = 0; j < 3; j++) {
        const u = ids[j],
          v = ids[(j + 1) % 3];
        assert(u < count);
        n.add(new Vector3().fromBufferAttribute(normal, u));
        const edge = Math.min(u, v) * count + Math.max(u, v);
        edges.set(edge, (edges.get(edge) || 0) + 1);
      }
      assert(face.dot(n) > 0);
    }
    assert([...edges.values()].every((n) => n === 2));
  }
}
