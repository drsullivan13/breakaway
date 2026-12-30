import assert from "node:assert/strict";
import * as T from "three";
import { armKit } from "../../src/render/riders/arm-kit.js";
import {
  jerseyShell,
  sleeveRotation,
} from "../../src/render/riders/tailoring.js";
import { legSurface } from "../../src/render/riders/rider-leg.js";
import { armSurface } from "../../src/render/riders/rider-arm.js";
import { limbFinish, fabricFinish } from "../../src/render/riders/racewear.js";

const q = new T.Quaternion(),
  axis = new T.Vector3(),
  up = new T.Vector3(0, 1, 0);
for (const side of [-1, 1]) {
  let previous;
  for (let i = -400; i <= 400; i++) {
    axis.set(side * 0.0001, -1, i / 500).normalize();
    sleeveRotation(q, axis);
    assert(up.clone().applyQuaternion(q).distanceTo(axis) < 1e-7);
    const patch = new T.Vector3(side, 0, 0).applyQuaternion(q);
    assert(patch.x * side > 0.999);
    if (previous) assert(q.angleTo(previous) < 0.003);
    previous = q.clone();
  }
}
const climate = { value: 0 };
const programs = new Set();
for (const low of [true, false]) {
  const legs = legSurface(low);
  const band = legs.mesh.geometry.userData.bareBand;
  assert.equal(
    band.rows * band.sides * 2 * (legs.rivals + 1),
    legs.mesh.geometry.attributes.position.count,
  );
  assert(band.first > 0 && band.last < band.rows - 1 && band.last > band.first);
  for (const item of [legs, armSurface(low, 2)]) {
    const shader = { ...T.ShaderLib.phong, uniforms: {} };
    limbFinish(item.mesh, climate);
    const m = item.mesh.material;
    m.onBeforeCompile(shader);
    assert.equal(shader.uniforms.riderWeather, climate);
    assert(shader.fragmentShader.includes("float wetSkin"));
    assert.equal(shader.vertexShader.includes("gl_VertexID"), item === legs);
    programs.add(m.customProgramCacheKey());
  }
}
assert.equal(programs.size, 3);
for (const type of ["standard", "lambert", "phong"]) {
  const m = {
    isMeshStandardMaterial: type === "standard",
    customProgramCacheKey: () => "atlas4x6",
    onBeforeCompile(s) {
      s.vertexShader = "attribute float tile;\n" + s.vertexShader;
    },
  };
  const shader = { ...T.ShaderLib[type], uniforms: {} };
  fabricFinish(m, climate);
  m.onBeforeCompile(shader);
  assert(shader.vertexShader.includes("attribute float tile;"));
  assert(shader.fragmentShader.includes("float nap"));
  assert.equal(shader.vertexShader.includes("shoulderFinish ="), type === "standard");
  assert.equal(shader.fragmentShader.includes("roughnessFactor -="), type === "standard");
  assert(!shader.fragmentShader.includes("texture2D("));
  assert.equal(shader.uniforms.fabricWeather, climate);
  assert.notEqual(m.customProgramCacheKey(), "atlas4x6");
}
console.log("Sleeve rotation, skin and kit shader setup passed");

function checkWrap(mesh, stride, offset) {
  const { position, normal } = mesh.attributes;
  for (const attr of [position, normal]) {
    assert(attr.array.every(Number.isFinite));
    for (let i = 0; i + offset < attr.count; i += stride) {
      const a = new T.Vector3().fromBufferAttribute(attr, i);
      const b = new T.Vector3().fromBufferAttribute(attr, i + offset);
      assert(a.distanceTo(b) < 1e-6, "discontinuous garment wrap");
    }
  }
}
for (const low of [true, false]) {
  const geo = {};
  armKit(geo, {}, low);
  const { sleeve } = geo;
  checkWrap(
    sleeve,
    1,
    sleeve.parameters.points.length * sleeve.parameters.segments,
  );
  const jersey = jerseyShell(low);
  checkWrap(jersey, jersey.userData.segments + 1, jersey.userData.segments);
}
