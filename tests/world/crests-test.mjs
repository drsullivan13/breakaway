import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { readCrests, refineCrests } from "../../src/render/terrain/crests.js";
import { contour } from "../../src/render/terrain/alpine.js";
import { alignFaces, offsets, routeCells } from "../../src/render/terrain/mountain-blend.js";
import { skyline } from "../../src/render/terrain/skyline.js";
const tiles = readCrests(readFileSync("dist/crests.bin").buffer);
const terrain = new Int16Array(readFileSync("dist/terrain.bin").buffer);
const road = new Float32Array(readFileSync("dist/road.bin").buffer);
const protectedCell = routeCells(road, 56.12);
let count = 0,
  maxError = 0;
for (const [key, samples] of tiles) {
  const x = (key % 32) * 128,
    z = (key >> 5) * 128;
  const g = new T.BufferGeometry(),
    pos = [],
    indices = [],
    h = [];
  for (let v = 0; v <= 128; v += 2)
    for (let u = 0; u <= 128; u += 2) {
      const y = terrain[(z + v) * 640 + (x + u) / 2],
        i = h.length;
      h.push(y);
      pos.push(u, y, v);
      if (v && u) indices.push(i - 66, i - 1, i, i - 66, i, i - 65);
    }
  const mid = contour(new Float32Array(h), 65)(12);
  alignFaces(indices, mid, 65, x / 2, z / 2, protectedCell);
  const delta = offsets(h, 65, mid, skyline(new Float32Array(h), 65));
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("ridgeDelta", new T.BufferAttribute(delta, 2));
  g.setIndex(indices);
  refineCrests(g, tiles, x, z);
  const { position: p, ridgeDelta: d } = g.attributes;
  const edges = new Map();
  let area = 0;
  for (let k = 0; k < g.index.count; k += 3) {
    const [a, b, c] = g.index.array.subarray(k, k + 3);
    const cross =
      (p.getZ(b) - p.getZ(a)) * (p.getX(c) - p.getX(a)) -
      (p.getX(b) - p.getX(a)) * (p.getZ(c) - p.getZ(a));
    assert(cross > 0);
    area += cross;
    for (const [s, t] of [
      [a, b],
      [b, c],
      [c, a],
    ]) {
      const rev = t * 65536 + s;
      if (edges.has(rev)) edges.delete(rev);
      else {
        assert(!edges.has(s * 65536 + t));
        edges.set(s * 65536 + t, [s, t]);
      }
    }
  }
  assert.equal(area, 2 * 128 * 128);
  assert.equal(edges.size, 256);
  for (const [a, b] of edges.values()) assert(a < 4225 && b < 4225);
  for (let k = 0; k < samples.length; k++) {
    const i = 4225 + k,
      u = p.getX(i),
      v = p.getZ(i);
    assert.equal(u, samples[k] & 127);
    assert.equal(v, (samples[k] >>> 12) & 127);
    const cell = Math.floor(u / 2) + Math.floor(v / 2) * 65;
    const a = cell + (u % 2 && v % 2 && cell % 2 ? 1 : 0),
      b = 2 * ((u + v * 65) / 2) - a;
    const target = (h[a] + h[b]) / 2 + (delta[2 * a] + delta[2 * b]) / 32;
    const error = Math.abs(p.getY(i) + d.getX(i) / 16 - target);
    maxError = Math.max(maxError, error);
    assert(error <= 1 / 32);
    count++;
  }
}
console.log({ tiles: tiles.size, count, maxError });
