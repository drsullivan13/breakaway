import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { surveys, restoreSurvey, blockSize } from "../src/render/terrain/survey.js";
for (const [name, { Type, stride, size, pack }] of Object.entries(surveys)) {
  const src = readFileSync("assets/stage/" + name + ".bin");
  const values = new Type(src.buffer, src.byteOffset, size);
  assert.equal(src.length, values.byteLength);
  const words = Type.BYTES_PER_ELEMENT === 2;
  const bytes = new Uint8Array(src.length);
  for (let start = 0; start < size; start += blockSize) {
    const end = Math.min(start + blockSize, size);
    for (let i = start; i < end; i++) {
      const delta =
        values[i] -
        (values[i - 1] ?? 0) -
        (values[i - stride] ?? 0) +
        (values[i - stride - 1] ?? 0);
      if (words) {
        // Both planes are indexed relative to the same source sample.
        const value = delta + 128;
        bytes[start + i] = value;
        bytes[end + i] = value >> 8;
      } else bytes[i] = delta;
    }
  }
  const packed = gzipSync(bytes, { level: 9 });
  const decoded = Uint8Array.from(gunzipSync(packed));
  assert(src.equals(Buffer.from(restoreSurvey(name, decoded.buffer))));
  writeFileSync("dist/" + pack, packed);
  console.log(name, src.length, packed.length);
}
