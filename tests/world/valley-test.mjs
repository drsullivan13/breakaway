import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { setImmediate as settle } from "node:timers/promises";
import { createValley, size } from "../../src/render/terrain/valley.js";
import { bankGround } from "../../src/render/road/road-bank.js";
import { blocks } from "../../src/render/terrain/valley-blocks.js";
const { at, direction, shoulder } = await import("../../src/race.js");
for (const key of blocks) {
  const file = fs.readFileSync(
    "dist/valley/" + Math.floor(key / 1000) + "-" + (key % 1000) + ".jpg",
  );
  assert.equal(file.readUInt16BE(0), 0xffd8);
  assert.equal(file.readUInt16BE(file.length - 2), 0xffd9);
}
const data = new Uint16Array(fs.readFileSync("dist/near.bin").buffer);
const offsets = new Map(),
  edges = new Map();
for (let i = 0; i < data.length; i += 2403) {
  const a = data[i],
    b = data[i + 1];
  offsets.set(1000 * a + b, i + 2);
  assert(blocks.includes(Math.floor(a / 4) * 1000 + Math.floor(b / 4)));
  for (let j = 0; j <= 48; j++)
    for (const [x, z] of [
      [0, j],
      [48, j],
      [j, 0],
      [j, 48],
    ]) {
      const key = (a * 48 + x) * 10000 + (b * 48 + z),
        y = data[i + 2 + 49 * z + x];
      if (edges.has(key)) assert.equal(edges.get(key), y);
      edges.set(key, y);
    }
}
function surface(x, z, step) {
  const a = Math.floor(x / 192),
    b = Math.floor(z / 192),
    u = (x - a * 192) / (4 * step),
    v = (z - b * 192) / (4 * step);
  const k =
    offsets.get(1000 * a + b) + step * (Math.floor(u) + 49 * Math.floor(v));
  const p = u % 1,
    q = v % 1;
  return (
    ((1 - Math.max(p, q)) * data[k] +
      Math.min(p, q) * data[k + 50 * step] +
      Math.max(0, p - q) * data[k + step] +
      Math.max(0, q - p) * data[k + 49 * step]) /
    20
  );
}
let live = new Set(),
  pending = [];
global.fetch = async (url, { signal }) => {
  pending.push(signal);
  return { ok: true, blob: async () => url };
};
global.createImageBitmap = async (url, opts) => {
  const image = {
    url,
    opts,
    close() {
      assert(live.delete(image));
    },
  };
  live.add(image);
  return image;
};
for (const soft of [true, false]) {
  const sample = bankGround(data, offsets, soft);
  const { update, uniforms } = createValley({}, soft);
  update(at(65000, 0), at(65000, 1), 0.1);
  update(at(0, 0), at(0, 1), 0.1);
  await settle();
  assert(pending[0].aborted);
  let min = 100,
    atMin,
    requests = 0;
  for (let s = 0; s <= 65000; s++) {
    const x = at(s, 0),
      z = at(s, 1),
      dir = direction(s);
    update(x, z, 1);
    if (requests !== pending.length) {
      await settle();
      update(x, z, 1);
      requests = pending.length;
    }
    assert(live.size <= 4);
    const i = (Math.floor(x / size) & 1) + 2 * (Math.floor(z / size) & 1);
    const rect = uniforms["valleyRect" + i].value;
    assert(
      rect.z === 1 &&
        x >= rect.x &&
        x < rect.x + size &&
        z >= rect.y &&
        z < rect.y + size,
    );
    assert.equal(
      uniforms["valleyMap" + i].value.image.url.startsWith("compact/"),
      soft,
    );
    for (const side of [-1, 1]) {
      const d = side * (shoulder(s) + 2.87);
      const a = x + d * Math.cos(dir),
        b = z - d * Math.sin(dir);
      assert.equal(sample(a, b), surface(a, b, soft ? 2 : 1));
    }
    for (const side of [-1, -0.5, 0, 0.5, 1]) {
      const d = side * shoulder(s);
      const delta =
        at(s) -
        surface(x + d * Math.cos(dir), z - d * Math.sin(dir), soft ? 2 : 1);
      assert(Number.isFinite(delta));
      if (delta < min) {
        min = delta;
        atMin = s;
      }
    }
  }
  update(-5000, -5000, 1);
  assert.equal(live.size, 0);
  console.log({ soft, min, atMin, requests });
  assert(min > 0.06);
  pending = [];
}
