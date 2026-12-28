import fs from "node:fs";
import assert from "node:assert/strict";
import { Matrix4 } from "three";
import { spokeLayer, spokeTravel } from "./wheel-spokes.js";
import { advanceCranks } from "./cycling-motion.js";
import { wheelRadius } from "./gearing.js";
import { buildBike } from "./player-bike.js";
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
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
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
