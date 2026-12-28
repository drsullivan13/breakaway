import { fetchAsset } from "./assets.mjs";
import * as T from "three";
import assert from "node:assert/strict";
import { vergeHeight } from "../verge-height.js";
const saved = global.fetch;
global.fetch = fetchAsset;
const { vergeSeeds, closeGrass } = await import("../verge-grass.js");
global.fetch = saved;
for (const low of [false, true]) {
  const chunks = new Map();
  let roots = 0;
  for (let start = 0; start < 480; start += 160) {
    const seeds = vergeSeeds(start, low),
      copy = vergeSeeds(start, low);
    assert.equal(seeds.rows, undefined);
    for (const side of [-1, 1]) {
      const pos = [];
      for (let s = start; s <= start + 160; s += 2) {
        for (let j = 0; j < 6; j++)
          pos.push(
            side * (3.65 + 0.5 * j),
            1 - 0.12 * j + 0.24 * Math.sin(s * 0.05 + j * 0.33),
            -s,
          );
        if (s < start + 160) {
          seeds.allow(s, side);
          copy.allow(s, side);
        }
      }
      const sample = vergeHeight(pos, 6, start);
      const colors = new Float32Array(pos.length).fill(1);
      seeds.scatter(side, start, 6, pos, colors);
      copy.scatter(side, start, 6, pos, colors.fill(0.5));
      const rows = seeds.rows;
      for (let k = 0; k < rows.length; k += 8) {
        if (rows[k] * side <= 0) continue;
        const x = rows[k],
          y = rows[k + 1],
          z = rows[k + 2];
        const h = sample(Math.floor(-z / 2) * 2, x, z);
        assert(Math.abs(y - h) < 1e-5);
        assert(Math.abs(x) >= 3.86 && Math.abs(x) <= 5.16);
        assert(Math.abs(Math.hypot(rows[k + 4], rows[k + 5]) - 1) < 1e-6);
        for (let j = 0; j < 8; j++)
          assert.equal(rows[k + j], copy.rows[k + j] * (j === 6 ? 2 : 1));
        roots++;
      }
    }
    chunks.set(start / 160, {
      grassRows: seeds.rows,
      grassBounds: seeds.bounds,
    });
  }
  const { mesh, update } = closeGrass(low);
  const g = mesh.geometry,
    buffer = g.attributes.root.data;
  const capacity = (low ? 12 : 16) * 2 * (low ? 14 : 32);
  assert.equal(buffer.count, capacity);
  assert.equal(g.index.count / 3, low ? 21 : 39);
  assert(Math.max(...g.index.array) < g.attributes.position.count);
  for (const rear of [false, true]) {
    for (let s = 140; s <= 340; s += 2) {
      update(chunks, s, rear);
      assert.equal(g.instanceCount, capacity);
      assert.equal(buffer.updateRanges[0].count, capacity * 8);
      const v = buffer.version;
      update(chunks, s + 1.99, rear);
      assert.equal(buffer.version, v);
      for (let j = 0; j < capacity; j++) {
        const delta = (-buffer.array[j * 8 + 2] - s) * (rear ? -1 : 1);
        assert(delta >= -12 && delta <= (low ? 14 : 22));
      }
    }
  }
  // Bound every rotated vertex at the limits of gust, wind and fade. Snow
  // scales height towards the root, which is already inside this interval.
  const pos = g.attributes.position;
  const t = g.attributes.leaf;
  const count = low ? 14 : 32;
  for (const { grassRows: rows, grassBounds: box } of chunks.values()) {
    for (let k = 0; k < rows.length; k += 8) {
      const j = Math.floor(k / (8 * count)) * 6;
      const h = rows[k + 3],
        cos = rows[k + 4],
        sin = rows[k + 5];
      for (let v = 0; v < pos.count; v++) {
        const x = rows[k] + h * (cos * pos.getX(v) - sin * pos.getZ(v));
        const z = rows[k + 2] + h * (sin * pos.getX(v) + cos * pos.getZ(v));
        const reach = h * 0.305 * t.getX(v) ** 2;
        assert(x - reach >= box[j] - 1e-4 && x + reach <= box[j + 3] + 1e-4);
        assert(z >= box[j + 2] - 1e-4 && z <= box[j + 5] + 1e-4);
        assert(rows[k + 1] - 0.095 * h >= box[j + 1] - 1e-4);
        assert(rows[k + 1] + (pos.getY(v) - 0.095) * h <= box[j + 4] + 1e-4);
      }
    }
  }
  // At a section seam, switch the visible side without moving the rider.
  const plane = new T.Plane(new T.Vector3(1, 0, 0), 0);
  const volume = { planes: [plane] };
  for (const sign of [1, -1, 1]) {
    plane.normal.x = sign;
    update(chunks, 160, false, volume);
    assert.equal(g.instanceCount, capacity / 2);
    for (let i = 0; i < g.instanceCount; i++)
      assert(buffer.array[8 * i] * sign > 0);
    const version = buffer.version;
    update(chunks, 160.5, false, volume);
    assert.equal(buffer.version, version);
  }
  plane.constant = -100;
  update(chunks, 160, false, volume);
  assert(!mesh.visible && g.instanceCount === 0);
  plane.constant = 100;
  update(chunks, 160, false, volume);
  assert(mesh.visible && g.instanceCount === capacity);

  update(chunks, 1000, false);
  assert.equal(mesh.visible, false);
  update(chunks, 160, false);
  assert.equal(mesh.visible, true);
  const first = buffer.array[2];
  update(chunks, 160, true);
  assert.notEqual(buffer.array[2], first);
  console.log({
    low,
    roots,
    maxTriangles: (g.index.count / 3) * capacity,
    uploadBytes: buffer.array.byteLength,
  });
}
