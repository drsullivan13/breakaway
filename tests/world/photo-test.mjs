import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as T from "three";
import { cutting, cliffMaterial } from "../../src/render/road/cutting.js";
const { shoulder } = await import("../../src/race.js");
// The village, cutting and valley all use the same terrain as the rest of the route.
for (const dir of ["dist/d618", "dist/compact/d618"]) {
  if (fs.existsSync(dir))
    assert(!fs.readdirSync(dir).some((f) => f.endsWith(".webp")));
}
for (const soft of [true, false]) {
  let prev = null;
  const row = (soft ? 7 : 13) * 3;
  const fractures = { value: new T.Texture() };
  const material = cliffMaterial(new T.Texture(), fractures);
  const shader = {
    uniforms: {},
    fragmentShader: T.ShaderLib.lambert.fragmentShader,
  };
  material.onBeforeCompile(shader);
  assert.equal(shader.uniforms.cragMap, fractures);
  assert(shader.fragmentShader.includes("dFdx(heightField)"));
  for (const start of [480, 640, 800]) {
    const batch = new T.Group();
    cutting(
      batch,
      start,
      (s) => new T.Matrix4().makeTranslation(0, 0, -s),
      shoulder,
      material,
      soft,
    );
    const g = batch.children[0].geometry;
    const p = g.attributes.position.array;
    assert(p.every(Number.isFinite));
    for (let i = 0; i < p.length; i += 3)
      assert(p[i] - shoulder(-p[i + 2]) > 0.8);
    if (prev) assert.deepEqual(prev, p.slice(0, row));
    prev = p.slice(-row);
  }
}
console.log("Continuous 3D opening, cliff seams and clearance passed");
