import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { pastureMap } from "../alpine.js";

const data = readFileSync("pasture.bin");
global.fetch = fetchAsset;
const map = await pastureMap();
assert.equal(map.format, T.RGFormat);
assert.equal(map.image.width, 512);
assert.equal(map.image.height, 512);
assert.equal(map.wrapS, T.RepeatWrapping);
assert.equal(map.wrapT, T.RepeatWrapping);
assert.equal(map.minFilter, T.LinearMipmapLinearFilter);
assert.equal(map.generateMipmaps, false);
assert.equal(map.mipmaps.length, 10);
assert.equal(map.mipmaps[0].data, map.image.data);
assert(data.equals(map.image.data));
for (const channel of [0, 1]) {
  const values = data.filter((_, i) => i % 2 === channel);
  const mean = values.reduce((sum, x) => sum + x, 0) / values.length;
  const rms = Math.sqrt(
    values.reduce((sum, x) => sum + (x - mean) ** 2, 0) / values.length,
  );
  assert(Math.abs(mean - 128) < 3 && rms > 36 && rms < 49);
  console.log(channel ? "Stone" : "Turf", mean, rms);
}
map.dispose();
const warn = console.warn;
let warnings = 0;
console.warn = () => warnings++;
try {
  for (const response of [
    () => new Response(data.subarray(0, 512)),
    () => new Response(data, { status: 404 }),
    () => Promise.reject(Error("Offline")),
  ]) {
    global.fetch = response;
    const fallback = await pastureMap();
    assert.equal(fallback.image.width, 1);
    assert.deepEqual([...fallback.image.data], [128, 128]);
    fallback.dispose();
  }
} finally {
  console.warn = warn;
}
assert.equal(warnings, 3);
console.log("Pasture texture and fallback passed");
