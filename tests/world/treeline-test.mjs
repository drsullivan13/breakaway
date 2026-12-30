import { ShaderLib } from "three";
import { crown, crownMaterial, groveBuilder, leafRects, leafShell, roadsideLeafLight } from "../../src/render/scenery/treeline.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const card = {};
roadsideLeafLight(card);
const cardShader = { ...ShaderLib.basic };
card.onBeforeCompile(cardShader);
assert(cardShader.vertexShader.includes("vec2 across"));
assert.equal(cardShader.fragmentShader, ShaderLib.basic.fragmentShader);

// The folded silhouette and the shadow bake share the same UV bounds.
// Sum projected triangle areas to catch flipped faces and excess fill.
for (let kind = 0; kind < 4; kind++) {
  const g = leafShell(kind);
  const { position, uv, color } = g.attributes;
  const [lo, hi] = leafRects[kind];
  assert.equal(position.count, color.count);
  assert(g.index.count <= 8 * 3);
  assert(position.getZ(0) > 0.2);
  for (let i = 0; i < position.count; i++) {
    const u = (uv.getX(i) - lo) / (hi - lo);
    assert(Math.abs(u - position.getX(i) - 0.5) < 1e-6);
    assert(Math.abs(uv.getY(i) - position.getY(i) - 0.5) < 1e-6);
    if (uv.getY(i) === 0) assert.equal(position.getZ(i), 0);
  }
  let area = 0;
  for (let i = 0; i < g.index.count; i += 3) {
    const [a, b, c] = g.index.array.subarray(i, i + 3);
    const x = (j) => position.getX(j) - position.getX(a);
    const y = (j) => position.getY(j) - position.getY(a);
    const face = (x(b) * y(c) - x(c) * y(b)) / 2;
    assert(face > 0);
    area += face;
  }
  assert(area > 0.8 && area < (kind < 2 ? 1 : 0.9));
}

// Compare the compact perpendicular axis against the survey convention.
for (const sign of [-1, 1]) {
  const grove = groveBuilder([-20, 15, 14]);
  for (let i = 0; i < 32; i++) {
    const turn = sign * i * 0.13;
    grove.add(15, 100, 8, 3, 7, turn, i % 4, i % 2 === 1, 0.9, 0.25, sign);
    for (let j = 0; j < 2; j++) {
      const theta = turn + sign * j * Math.PI / 2;
      const k = i * 8 + j * 4;
      const base = (k + 3) * 3;
      assert(Math.abs(grove.positions[base] - 15 - 3 * Math.cos(theta)) < 1e-6);
      assert(Math.abs(grove.positions[base + 2] - 8 - 3 * Math.sin(theta)) < 1e-6);
      assert.equal(grove.uv[k * 2], leafRects[i % 4][i % 2]);
      assert.equal(grove.positions[k * 3 + 1], 107);
    }
    assert.equal(grove.indices.length, (i + 1) * 12);
    assert(grove.indices.slice(-12).every((v) => v >= i * 8 && v < i * 8 + 8));
  }
  assert(grove.colors.every((v) => v > 0 && Number.isFinite(v)));
}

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
