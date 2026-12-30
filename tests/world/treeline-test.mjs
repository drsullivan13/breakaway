import { ShaderLib } from "three";
import { crown, crownMaterial, roadsideLeafLight } from "../../src/render/scenery/treeline.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const card = {};
roadsideLeafLight(card);
const cardShader = { ...ShaderLib.basic };
card.onBeforeCompile(cardShader);
assert(cardShader.vertexShader.includes("vec2 across"));
assert.equal(cardShader.fragmentShader, ShaderLib.basic.fragmentShader);

const tex = readFileSync("dist/branches.ktx2");
assert.equal(tex.readUInt32LE(20), 1024);
assert.equal(tex.readUInt32LE(24), 1024);
assert.equal(tex.readUInt32LE(40), 11);
for (const low of [true, false]) {
  const shader = { ...ShaderLib.basic, uniforms: {} };
  crownMaterial(null, low).onBeforeCompile(shader);
  const declaration = shader.vertexShader.indexOf("vec2 habit =");
  assert(declaration >= 0 && declaration < shader.vertexShader.indexOf("float age ="));
  assert.equal(shader.vertexShader.includes("uniform float treeTime"), !low);
  assert.equal(shader.fragmentShader, ShaderLib.basic.fragmentShader);
  let bytes = 0;
  for (let kind = 0; kind < 4; kind++) {
    const g = crown(kind, low),
      { position, normal, uv, color } = g.attributes;
    const { growth } = g.attributes;
    bytes += growth.array.byteLength;
    assert(growth.normalized && growth.array instanceof Int8Array);
    assert.equal(growth.count, position.count);
    assert.deepEqual(growth.array, crown(kind, low).attributes.growth.array);
    const tips = new Map();
    const { center, radius } = g.boundingSphere;
    for (let i = 0; i < position.count; i++) {
      const offset = 4 * i;
      const [x, y, z, key] = growth.array.subarray(offset, offset + 4);
      const leaf = uv.getX(i) < 0.5 || uv.getY(i) > 0.5;
      if (!key || (leaf && uv.getY(i) % 0.5 < 0.25)) {
        assert(x === 0 && y === 0 && z === 0);
      } else if (leaf) {
        assert(y > 0);
        if (!tips.has(key)) tips.set(key, [x, y, z]);
        assert.deepEqual([x, y, z], tips.get(key));
      }
      // Bound both extrema of the shader offset at the maximum width
      // used by treeAt. Include the full wind envelope in High.
      const h = position.getY(i);
      const t = Math.max(0, Math.min(1, (h - 0.18) / 0.76));
      const top = t * t * (3 - 2 * t);
      const wind = low ? 0 : (0.6 + h) * 0.013;
      const bound = (a, delta, c) =>
        (kind < 2 ? 0.65 : 0.78) *
        ((Math.max(Math.abs(a), Math.abs(a + 0.25 * delta)) + wind) *
          (1 + 0.185 * top) +
          0.0725 * top * top +
          Math.abs(c));
      assert(
        Math.hypot(
          bound(position.getX(i), growth.getX(i), center.x),
          Math.abs(h - center.y) + 0.25 * growth.getY(i),
          bound(position.getZ(i), growth.getZ(i), center.z),
        ) <= radius,
      );
    }
    assert.equal(tips.size, kind < 2 ? (low ? 36 : 55) : low ? 30 : 46);
    for (const attr of [position, normal, uv, color]) {
      assert.equal(attr.count, position.count);
      assert(attr.array.every(Number.isFinite));
    }
    assert(uv.array.every((x) => x > 0 && x < 1));
    assert(g.index.array.every((i) => i < position.count));
    assert(g.index.count / 3 <= (low ? 180 : 400));
    for (let i = 0; i < normal.count; i++)
      assert(
        Math.abs(
          Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) - 1,
        ) < 1e-5,
      );
    g.computeBoundingBox();
    const { min, max } = g.boundingBox;
    assert(min.y < 0 && max.y > 0.88);
    assert(max.x - min.x > 0.65 && max.z - min.z > 0.65);
    assert.deepEqual(
      position.array,
      crown(kind, low).attributes.position.array,
    );
    console.log(low ? "performance" : "high", kind, g.index.count / 3);
  }
  assert(bytes <= (low ? 4608 : 9552));
}
