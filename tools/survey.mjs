import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { surveys, restoreSurvey } from "../survey.js";
for (const [name, { Type, stride, size }] of Object.entries(surveys)) {
  const src = readFileSync(name + ".bin");
  const values = new Type(src.buffer, src.byteOffset, size);
  assert.equal(src.length, values.byteLength);
  const delta = new Type(size);
  for (let i = 0; i < size; i++) {
    delta[i] =
      values[i] -
      (values[i - 1] ?? 0) -
      (values[i - stride] ?? 0) +
      (values[i - stride - 1] ?? 0);
  }
  const packed = gzipSync(delta, { level: 9 });
  const decoded = Uint8Array.from(gunzipSync(packed));
  assert(src.equals(Buffer.from(restoreSurvey(name, decoded.buffer))));
  writeFileSync(name + ".pack", packed);
  console.log(name, src.length, packed.length);
}
