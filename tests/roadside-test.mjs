import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import * as T from "three";
global.fetch = fetchAsset;
const { understory, rails, granite } = await import("../roadside.js");
const frame = new T.Matrix4(),
  mat = new T.MeshBasicMaterial();
// The GPU/browser tests exercise the actual image loader.
T.TextureLoader.prototype.loadAsync = async () => new T.Texture();
for (const soft of [false, true]) {
  const geo = {},
    materials = {};
  await granite(geo, materials, soft);
  for (const key of ["scan0", "scan1", "scan2"]) {
    const g = geo[key];
    assert.equal(g.index.count / 3, soft ? 64 : 360);
    assert(Math.max(...g.index.array) < g.attributes.position.count);
    assert(g.attributes.position.data.array.every(Number.isFinite));
    assert.equal(materials[key], materials.stone);
    const { position } = g.attributes;
    assert.equal(position.data.stride, 6);
    assert(g.index.array instanceof Uint16Array);
    assert.equal(g.index.array.buffer, position.data.array.buffer);
    // Most of the underside is buried. Preserve enough of the visible
    // crown to avoid a single spike above the grass on uphill banks.
    let crown = 0;
    for (let i = 0; i < position.count; i++)
      if (position.getY(i) > 0.25) crown++;
    assert(crown >= position.count / 3);
    // The welded surface should be closed and consistently wound.
    const edges = new Set();
    const indices = g.index.array;
    for (let i = 0; i < indices.length; i++) {
      const a = indices[i], b = indices[i % 3 === 2 ? i - 2 : i + 1];
      assert.notEqual(a, b);
      edges.add(a * position.count + b);
    }
    assert.equal(edges.size, indices.length);
    for (const edge of edges) {
      const a = Math.floor(edge / position.count), b = edge % position.count;
      assert(edges.has(b * position.count + a));
    }
  }
  const chunk = new T.Group(),
    plants = understory(160, soft);
  for (let s = 160; s < 320; s += 2) {
    plants.mark();
    if (s < 178 || s > 250) continue;
    plants.add(frame.makeTranslation(0, 0, -s), s, 1, 3.7, 2, -0.3);
  }
  plants.finish(chunk, mat);
  for (let s = 0; s < 470; s++) {
    chunk.updatePlants(s);
    const [m] = chunk.children;
    if (s === 180) assert(m.visible);
    if (s < 80 || s > 321) assert(!m.visible);
    if (!m.visible) continue;
    const { start, count } = m.geometry.drawRange;
    assert(
      start >= 0 &&
        count > 0 &&
        count % 6 === 0 &&
        start + count <= m.geometry.index.count,
    );
  }
}
const batch = new T.Group(),
  guard = rails();
for (const side of [-1, 1])
  for (let s = 0; s <= 160; s += 2)
    guard.add(side, s, frame.makeTranslation(0, 0, -s), 3.7, s !== 0);
guard.finish(batch);
const g = batch.children[0].geometry;
assert(g.attributes.normal.array.every(Number.isFinite));
assert(Math.max(...g.index.array) < g.attributes.position.count);
assert.equal(g.index.count / 3, 2 * 80 * 7 * 2);
console.log("Scan indices, vegetation ranges and both guardrails passed");

// A hillside tuft follows both ends of a sloping base, including instances
// whose centre is several metres above the road. Missing samples omit it.
for (const soft of [true, false]) {
  for (const missing of [false, true]) {
    const section = new T.Group(),
      plants = understory(14080, soft);
    const height = (x, z) => (missing ? null : 12 + 0.31 * x - 0.13 * z);
    const frame = new T.Matrix4().makeRotationY(0.55);
    for (let s = 14080; s < 14100; s += 2) {
      plants.mark();
      plants.add(frame, s, 1, 3.7, 0, 0.35, height);
    }
    plants.finish(section, mat);
    assert.equal(section.children.length, 1);
    const p = section.children[0].geometry.attributes.position;
    let outer = 0;
    for (let i = 0; i < p.count; i += 4) {
      if (p.getY(i) < 4) continue;
      outer++;
      for (let k = i; k < i + 2; k++) {
        const y = height(p.getX(k), p.getZ(k));
        const h = p.getY(k + 2) - p.getY(k);
        assert(h > 0);
        assert(Math.abs(p.getY(k) + 0.19 * h - y) < 0.00001);
      }
    }
    assert.equal(outer > 0, !missing);
  }
}
console.log("Outer tufts follow the hillside in both graphics modes");

// Canopy shading should only change existing vertex colours. A missing
// shadow map behaves like an open sky, with no extra draws or attributes.
for (const soft of [false, true]) {
  function strip(shade) {
    const plants = understory(160, soft, shade);
    const group = new T.Group();
    for (let s = 160; s < 320; s += 2) {
      plants.mark();
      for (const side of [-1, 1])
        plants.add(frame.makeTranslation(0, 0, -s), s, side, 3.3, 2, 0);
    }
    plants.finish(group, mat);
    assert.equal(group.children.length, 1);
    return group.children[0].geometry;
  }
  const open = strip(),
    dark = strip(() => 1),
    clear = strip(() => 0);
  assert.deepEqual(
    open.attributes.position.array,
    dark.attributes.position.array,
  );
  assert.deepEqual(open.index.array, dark.index.array);
  assert.deepEqual(open.attributes.color.array, clear.attributes.color.array);
  for (const [i, n] of dark.attributes.color.array.entries()) {
    const ratio = n / open.attributes.color.array[i];
    assert(Math.abs(ratio - [0.42, 0.51, 0.68][i % 3]) < 1e-6);
  }
}
console.log("Shade, fallback and vegetation draw budgets passed");
