import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { cragMap } from "../alpine.js";

const bytes = readFileSync("crags.bin");
global.fetch = fetchAsset;
const map = await cragMap();
assert.equal(map.format, T.RedFormat);
assert.equal(map.wrapS, T.RepeatWrapping);
assert.equal(map.wrapT, T.RepeatWrapping);
assert.equal(map.generateMipmaps, false);
assert.equal(map.mipmaps.length, 10);
assert.equal(map.mipmaps[0].data, map.image.data);
assert.equal(map.image.width, 512);
assert.equal(map.image.height, 512);
assert(bytes.equals(map.image.data));
const mean = bytes.reduce((a, b) => a + b, 0) / bytes.length;
const deviation = Math.sqrt(
  bytes.reduce((a, b) => a + (b - mean) ** 2, 0) / bytes.length,
);
assert(Math.abs(mean - 128) < 8 && deviation > 30 && deviation < 78);
map.dispose();
const warn = console.warn;
let warnings = 0;
console.warn = () => warnings++;
try {
  for (const response of [
    () => new Response(bytes.slice(0, 512)),
    () => new Response(bytes, { status: 404 }),
    () => Promise.reject(new Error("Offline")),
  ]) {
    global.fetch = response;
    const fallback = await cragMap();
    assert.equal(fallback.image.width, 1);
    assert.deepEqual([...fallback.image.data], [128]);
    fallback.dispose();
  }
} finally {
  console.warn = warn;
}
assert.equal(warnings, 3);
console.log("Cliff shading and neutral fallback passed", { mean, deviation });
