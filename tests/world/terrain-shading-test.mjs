import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import {
  woodMap,
  cragMap,
  pastureMap,
} from "../../src/render/terrain/alpine.js";

async function checkMap(name, load, channels) {
  const bytes = readFileSync("dist/" + name + ".bin");
  const map = await load();
  assert.equal(map.format, channels === 1 ? T.RedFormat : T.RGFormat);
  assert.equal(map.minFilter, T.LinearMipmapLinearFilter);
  assert.equal(map.wrapS, T.RepeatWrapping);
  assert.equal(map.wrapT, T.RepeatWrapping);
  assert.equal(map.generateMipmaps, false);
  assert.equal(map.mipmaps.length, 10);
  assert.equal(map.mipmaps[0].data, map.image.data);
  assert.equal(map.image.width, 512);
  assert.equal(map.image.height, 512);
  assert(bytes.equals(map.image.data));
  for (let i = 0; i < channels; i++) {
    const values =
      channels === 1 ? bytes : bytes.filter((_, index) => index % 2 === i);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const deviation = Math.sqrt(
      values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length,
    );
    if (channels === 2)
      assert(Math.abs(mean - 128) < 3 && deviation > 36 && deviation < 49);
    else assert(Math.abs(mean - 128) < 8 && deviation > 30 && deviation < 78);
    console.log(name, i, { mean, deviation });
  }
  map.dispose();
  const fetch = global.fetch;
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
      const fallback = await load();
      assert.equal(fallback.image.width, 1);
      assert.deepEqual([...fallback.image.data], Array(channels).fill(128));
      fallback.dispose();
    }
  } finally {
    global.fetch = fetch;
    console.warn = warn;
  }
  assert.equal(warnings, 3);
  return bytes;
}

await checkMap("crags", cragMap, 1);
await checkMap("pasture", pastureMap, 2);
const bytes = await checkMap("woodlight", woodMap, 1);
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
