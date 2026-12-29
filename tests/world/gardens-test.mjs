import "../../tools/node-stage.mjs";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { gardenTrees, loadGardens, gardenWindow } from "../../src/render/scenery/gardens.js";
const { terrainHeight } = await import("../../src/render/scenery/woodland.js");
const road = new Float32Array(readFileSync("dist/road.bin").buffer);
const surface = terrainHeight(new Uint16Array(readFileSync("dist/near.bin").buffer));
const homes = Object.values(
  JSON.parse(readFileSync("dist/places.json")).homes,
).flat();
const bytes = await loadGardens();
const blocks = gardenTrees(bytes, surface);
const points = [...blocks.values()].flat();
assert(points.length > 250 && points.length === bytes.byteLength / 8);
let roadMargin = Infinity,
  wallMargin = Infinity;
for (const [key, group] of blocks) {
  for (const t of group) {
    assert.equal(key, Math.floor(t.x / 192) * 1000 + Math.floor(t.z / 192));
    assert(t.y < surface(t.x, t.z) && t.height > 3 && t.height <= 26);
    assert(t.kind === 2 || t.kind === 3);
    const i = (3 * t.s) / 5;
    assert(i > 0 && i < road.length - 3);
    for (let j = 3; j < road.length; j += 3) {
      const x = t.x - road[j - 3],
        z = t.z - road[j - 2];
      if (Math.abs(x) > 32 || Math.abs(z) > 32) continue;
      const u = road[j] - road[j - 3],
        v = road[j + 1] - road[j - 2];
      const f = Math.min(
        1,
        Math.max(0, (x * u + z * v) / (u * u + v * v || 1)),
      );
      roadMargin = Math.min(
        roadMargin,
        Math.hypot(x - u * f, z - v * f) - t.width * 0.5,
      );
    }
    for (const [, x, z, , w, d, yaw] of homes) {
      const dx = t.x - x,
        dz = t.z - z;
      if (Math.abs(dx) > 55 || Math.abs(dz) > 55) continue;
      const c = Math.cos(yaw),
        s = Math.sin(yaw);
      const gap = Math.hypot(
        Math.max(0, Math.abs(dx * c - dz * s) - w / 2),
        Math.max(0, Math.abs(dx * s + dz * c) - d / 2),
      );
      wallMargin = Math.min(wallMargin, gap - t.width * 0.38);
    }
  }
}
console.log({
  trees: points.length,
  blocks: blocks.size,
  roadMargin,
  wallMargin,
});
assert(roadMargin > 8.5 && wallMargin > 0.95);
assert.throws(() => gardenTrees(new ArrayBuffer(7), surface));
global.fetch = async () => new Response("", { status: 404 });
const warn = console.warn;
let warnings = 0;
console.warn = () => warnings++;
try {
  assert.equal((await loadGardens()).byteLength, 0);
} finally {
  console.warn = warn;
}
assert.equal(warnings, 1);
const groveBytes = readFileSync("dist/groves.bin"),
  groves = new Set();
for (let i = 0; i < groveBytes.length;) {
  const n = groveBytes.readUInt16LE(i + 4);
  if (n)
    groves.add(
      groveBytes.readUInt16LE(i) * 1000 + groveBytes.readUInt16LE(i + 2),
    );
  i += 6 + n * 3;
}
const geometry = new T.BufferGeometry(),
  mesh = { geometry };
let items;
const select = gardenWindow(blocks, groves, (trees) => {
  items = trees;
  geometry.setIndex(
    new T.Uint16BufferAttribute(
      Uint16Array.from({ length: trees.length * 12 }, (_, i) =>
        Math.floor(i / 12),
      ),
      1,
    ),
  );
  return mesh;
});
let peak = 0;
for (let i = 0; i < road.length; i += 3) {
  const x = Math.floor(road[i] / 192),
    z = Math.floor(road[i + 1] / 192);
  select(x, z);
  const expected = items.filter(
    (t) =>
      Math.abs(Math.floor(t.x / 192) - x) <= 2 &&
      Math.abs(Math.floor(t.z / 192) - z) <= 2,
  );
  peak = Math.max(peak, expected.length);
  assert.equal(mesh.visible, !!expected.length);
  assert.equal(geometry.drawRange.count, expected.length * 12);
  for (let j = 0; j < expected.length; j++)
    assert.equal(items[geometry.index.getX(j * 12)], expected[j]);
}
console.log(
  "Single draw for",
  items.length,
  "trees outside existing groves, maximum",
  peak,
  "active",
);
