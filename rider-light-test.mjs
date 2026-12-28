import fs from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { sunFrame, riderLight } = await import("./rider-light.js");
const { at, direction, roadSlope } = await import("./race.js");
const { sunVector } = await import("./woodland.js");
const sun = new T.Vector3(...sunVector);
const projected = new T.Vector3(),
  frame = new T.Matrix4();
for (let s = 0; s <= 65000; s += 5) {
  sunFrame(s, frame);
  const d = direction(s);
  for (const x of [-2.68, 0, 2.68]) {
    const along = x * 0.75;
    projected.set(
      at(s, 0) + x * Math.cos(d) - along * Math.sin(d),
      at(s) + along * roadSlope(s),
      at(s, 1) - x * Math.sin(d) - along * Math.cos(d),
    );
    projected
      .addScaledVector(sun, (1.6 + 0.15 * x) / sun.y)
      .applyMatrix4(frame);
    assert(
      Math.abs(projected.x - x) < 1e-8 && Math.abs(projected.y - along) < 1e-8,
    );
  }
}
for (const low of [false, true]) {
  const texture = new T.Texture();
  const lighting = riderLight(texture, low);
  for (const [type, material] of [
    ["standard", new T.MeshStandardMaterial()],
    ["lambert", new T.MeshLambertMaterial()],
    ["phong", new T.MeshPhongMaterial()],
  ]) {
    const { vertexShader, fragmentShader } = T.ShaderLib[type];
    const shader = { uniforms: {}, vertexShader, fragmentShader };
    lighting.attach(material);
    lighting.attach(material);
    material.onBeforeCompile(shader);
    assert.equal(shader.uniforms.leafMap.value, texture);
    assert.equal(shader.fragmentShader.split("min(treeLight,").length, 2);
    assert(shader.fragmentShader.includes("directLight.color *= treeLight;"));
    assert.equal(shader.vertexShader.includes("leafOffsets[9]"), !low);
    for (const s of [0, 159.999, 160, 639.99, 640, 16737, 64999, 65000]) {
      lighting.update(s, 0);
      const u = shader.uniforms;
      assert.equal(u.leafCentre.value, s);
      assert(u.leafOffsets.value.every(Number.isFinite));
      const strength = u.leafStrength.value;
      lighting.update(s, 1);
      assert(u.leafStrength.value < strength);
    }
  }
}
console.log("39,003 sun projections and both shader paths passed");
