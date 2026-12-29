import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import * as T from "three";
import { pavementField, loadPavement } from "../../src/render/road/road-surface.js";
const bytes = readFileSync("dist/pavement.pack");
assert(bytes.length < 128 * 1024);
let calls = 0;
global.fetch = async (path) => {
  calls++;
  assert.equal(path, "pavement.pack");
  return new Response(bytes);
};
await loadPavement();
const map = pavementField.value;
await loadPavement();
assert.equal(calls, 1);
assert.equal(map.format, T.RGFormat);
assert.equal(map.wrapT, T.RepeatWrapping);
assert(map.generateMipmaps);
assert.equal(map.image.width, 256);
assert.equal(map.image.height, 2048);
const raw = map.image.data;
assert(Buffer.from(raw).equals(gunzipSync(bytes)));
let repairs = 0,
  low = 0;
for (let k = 0; k < raw.length; k += 2) {
  if (raw[k] > 0) repairs++;
  if (raw[k + 1] > 170) low++;
}
for (let i = 0; i < 512; i += 2) {
  assert.equal(raw[i], 0);
  assert.equal(raw[raw.length - 512 + i], 0);
  assert(Math.abs(raw[i + 1] - raw[raw.length - 511 + i]) <= 51);
}
assert(repairs > 16000 && repairs < 40000);
assert(low > 25000 && low < 65000);
for (const failure of [
  () => Promise.reject(new Error("offline")),
  () => new Response(bytes.subarray(0, 130)),
]) {
  pavementField.value = null;
  global.fetch = failure;
  await loadPavement();
  assert.deepEqual([...pavementField.value.image.data], [0, 128]);
}
console.log({ bytes: bytes.length, repairs, low });
