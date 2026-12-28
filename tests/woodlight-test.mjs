import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { woodMap } from "../alpine.js";

const bytes = readFileSync("woodlight.bin");
global.fetch = fetchAsset;
const map = await woodMap();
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
    const fallback = await woodMap();
    assert.equal(fallback.image.width, 1);
    assert.deepEqual([...fallback.image.data], [128]);
    fallback.dispose();
  }
} finally {
  console.warn = warn;
}
assert.equal(warnings, 3);
console.log("Canopy detail and neutral fallback passed", { mean, deviation });
// Wrapped neighbours should have comparable contrast to adjacent samples.
for (const stride of [1, 512]) {
  let seams = 0,
    middle = 0;
  for (let i = 0; i < 512; i++) {
    const start = i * (stride === 1 ? 512 : 1);
    seams += Math.abs(bytes[start] - bytes[start + 511 * stride]);
    for (let k = 1; k < 512; k++)
      middle += Math.abs(
        bytes[start + k * stride] - bytes[start + (k - 1) * stride],
      );
  }
  assert(seams < (1.45 * middle) / 511);
}
