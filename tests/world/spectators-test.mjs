import assert from "node:assert/strict";
import { Matrix4, MeshBasicMaterial, Texture } from "three";
import { audienceMesh, crowdMaterial } from "../../src/render/scenery/spectators.js";
import { flagClock } from "../../src/render/scenery/flags.js";
import { animate, passing } from "../../src/render/scenery/placards.js";
const transform = new Matrix4();
const frame = (s) => transform.makeTranslation(0, 0, -s);
for (const variant of [0, 1]) {
  const material = new MeshBasicMaterial({
    map: new Texture(),
    alphaTest: 0.35,
  });
  const depth = crowdMaterial(material);
  for (const m of [material, depth]) {
    const shader = { uniforms: {}, vertexShader: "#include <begin_vertex>" };
    m.onBeforeCompile(shader);
    assert.equal(shader.uniforms.cheerTime, flagClock);
    assert.equal(shader.uniforms.cheersEnabled, animate);
    assert.equal(shader.uniforms.raceStation, passing);
    assert(shader.vertexShader.includes("transformed.y"));
  }
  const builder = audienceMesh(variant, material, depth, frame, () => 3.7);
  for (let s = 0; s < 160; s += 8) {
    for (const side of [-1, 1]) {
      builder.add(s, side, 0, s % 16 === 0, side === 1, s + side * 17);
      if (side < 0) builder.add(s, side, 1, s % 16 !== 0, false, s + 213);
    }
  }
  const mesh = builder.finish(),
    g = mesh.geometry;
  const { position, uv, reaction, relief } = g.attributes;
  for (const attr of Object.values(g.attributes)) {
    assert.equal(attr.count, position.count);
    assert(attr.array.every(Number.isFinite));
  }
  for (let i = 0; i < position.count; i++) {
    assert(Math.abs(position.getX(i)) > 3.7 - 0.24);
    assert(Math.abs(position.getX(i) + relief.getX(i)) > 3.7 - 0.24);
    assert(Math.abs(position.getZ(i) + reaction.getX(i)) < 0.0001);
    if (uv.getY(i) === 0) assert.equal(reaction.getZ(i), 0);
  }
  const check = (s) => {
    mesh.updateCrowd(s);
    const n = g.drawRange.count;
    assert(n > 0 && n <= g.index.count && n % 3 === 0);
    for (let i = 0; i < n; i += 3) {
      const slice = g.index.array.subarray(i, i + 3);
      assert(Math.max(...slice) < position.count);
      assert.equal(new Set(slice).size, 3);
      const stations = Array.from(slice, (k) => reaction.getX(k));
      assert(Math.max(...stations) - Math.min(...stations) < 1.6);
    }
    return n / 3;
  };
  const far = check(-100),
    near = check(80);
  assert.equal(far, 60 * 16);
  assert(near > far && near < 6000);
  const version = g.index.version;
  mesh.updateCrowd(87);
  assert.equal(g.index.version, version);
  assert.equal(check(360), far);
  const unchanged = g.index.version;
  assert.equal(check(420), far);
  assert.equal(g.index.version, unchanged);
  assert.equal(check(80), near);
  console.log({ variant, near, far });
}
