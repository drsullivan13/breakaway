import assert from "node:assert/strict";
import { setImmediate as settle } from "node:timers/promises";
import { terrainTiles } from "../../src/render/terrain/terrain-tiles.js";

// Decode completion can be out of order even after the fetch is aborted.
const pending = new Map();
const signals = new Map();
const closed = [];
global.fetch = async (path, { signal }) => {
  signals.set(path, signal);
  return { ok: true, blob: async () => path };
};
global.createImageBitmap = (path) =>
  new Promise((resolve) =>
    pending.set(path, () => resolve({ close: () => closed.push(path) })),
  );

const base = {};
const { slots, uniforms, replace, fade } = terrainTiles(
  base,
  false,
  "ridge",
  2,
  1024,
  1280,
);
const slot = slots[0];
const old = replace(slot, 1, "old", 10, 20);
await settle();
const next = replace(slot, 2, "next", 30, 40);
assert(signals.get("old").aborted);
await settle();
pending.get("next")();
await next;
const texture = uniforms.ridgeMap0.value;
let disposed = 0;
texture.addEventListener("dispose", () => disposed++);
assert.equal(slot.request, null);
pending.get("old")();
await old;
assert.deepEqual(closed, ["old"]);
assert.equal(slot.map.value, texture);
fade(slot, 0.25);
assert.deepEqual(uniforms.ridgeRect0.value.toArray(), [30, 40, 0.25]);
fade(slot, 1);
assert.equal(slot.rect.value.z, 1);

const last = replace(slot, 3, "last", 50, 60);
assert.equal(disposed, 1);
await settle();
await replace(slot, -1);
pending.get("last")();
await last;
fade(slot, 1);
assert.deepEqual(closed, ["old", "next", "last"]);
assert.equal(disposed, 1);
assert.equal(slot.map.value, base);
assert.deepEqual(slot.rect.value.toArray(), [0, 0, 0]);
console.log(
  "Terrain texture eviction, interrupted decode and out-of-order completion passed",
);
