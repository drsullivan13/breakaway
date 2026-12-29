import assert from "node:assert/strict";
import { glove } from "../../src/render/riders/gloves.js";
import { facialSurface, portraitPaint } from "../../src/render/riders/portrait.js";
import { raceKit } from "../../src/render/riders/rider-kit.js";
import { ShaderLib, Texture, Vector3 } from "three";
function check(g) {
  const p = g.attributes.position,
    n = g.attributes.normal,
    ids = g.index.array;
  assert(ids.every((i) => i < p.count));
  assert(p.array.every(Number.isFinite));
  for (let i = 0; i < n.count; i++)
    assert(
      Math.abs(new Vector3().fromBufferAttribute(n, i).length() - 1) < 0.001,
    );
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3();
  for (let i = 0; i < ids.length; i += 3) {
    a.fromBufferAttribute(p, ids[i]);
    b.fromBufferAttribute(p, ids[i + 1]);
    c.fromBufferAttribute(p, ids[i + 2]);
    assert(b.sub(a).cross(c.sub(a)).length() > 1e-9);
  }
}
for (const low of [true, false]) {
  const left = glove(-1, low),
    right = glove(1, low);
  check(left);
  check(right);
  assert(left.index.count / 3 < 330);
  for (const attr of ["normal", "position"]) {
    const a = left.attributes[attr],
      b = right.attributes[attr];
    for (let i = 0; i < a.count; i++) {
      assert(Math.abs(a.getX(i) + b.getX(i)) < 0.00001);
      assert(Math.abs(a.getY(i) - b.getY(i)) < 0.00001);
      assert(Math.abs(a.getZ(i) - b.getZ(i)) < 0.00001);
    }
  }
  for (const compact of [true, false]) {
    const g = facialSurface(compact, low);
    check(g);
    const { position, normal } = g.attributes;
    let nose = 0;
    for (let i = 1; i < position.count; i++)
      if (position.getZ(i) < position.getZ(nose)) nose = i;
    assert(normal.getZ(nose) < -0.95);
    assert(Math.abs(position.getX(nose)) < 1e-6);
    assert(position.getZ(nose) < -0.12 && position.getZ(nose) > -0.135);
    const paint = portraitPaint(g, [g]);
    assert(g.attributes.region.array.every((x) => x === 1));
    assert(g.attributes.bib.isInstancedBufferAttribute);
    paint.dispose();
  }
}
console.log("Both glove meshes and all four facial surfaces passed");

// Compile the same hooks Three uses. Weather changes must reach every
// reflective material without rebuilding a shader or loading another sky.
for (const low of [true, false]) {
  const geometry = {},
    materials = {},
    sky = new Texture(),
    weather = { value: 0 };
  raceKit(geometry, materials, low, sky, weather);
  for (const name of ["head", "packHead", "shell", "helmet"]) {
    const m = materials[name];
    const shader = {
      ...(m.isMeshPhysicalMaterial ? ShaderLib.physical : ShaderLib.phong),
      uniforms: {},
    };
    m.onBeforeCompile(shader);
    const coated = name !== "helmet" && !(low && name === "shell");
    assert.equal(shader.uniforms.stageSky?.value, coated ? sky : undefined);
    assert.equal(shader.uniforms.stageWeather, coated ? weather : undefined);
    assert.equal(shader.fragmentShader.includes("reflectedSky("), coated);
    assert.equal(
      shader.fragmentShader.split("#include <opaque_fragment>").length,
      2,
    );
  }
}
console.log("Shared sky and weather bindings passed in both detail modes");
