import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { surveys, loadSurvey } from "../../src/render/terrain/survey.js";

const stream = globalThis.DecompressionStream;
const fetch = globalThis.fetch;
const warn = console.warn;
let rawBytes = 0,
  packedBytes = 0;
try {
  for (const [name, { pack }] of Object.entries(surveys)) {
    const raw = name + ".bin";
    const source = readFileSync("dist/" + raw);
    const packed = readFileSync("dist/" + pack);
    rawBytes += source.length;
    packedBytes += packed.length;
    // A valid gzip stream of the wrong length must fail before in-place decoding.
    for (const [mode, body, expected] of [
      ["gzip", packed, [pack]],
      ["corrupt", packed.subarray(0, 30), [pack, raw]],
      ["short", gzipSync(new Uint8Array(30)), [pack, raw]],
      ["unsupported", null, [raw]],
    ]) {
      const paths = [];
      let warnings = 0;
      globalThis.DecompressionStream =
        mode === "unsupported" ? undefined : stream;
      globalThis.fetch = async (path) => {
        paths.push(path);
        return new Response(path === pack ? body : source);
      };
      console.warn = () => warnings++;
      assert(
        source.equals(Buffer.from(await loadSurvey(name))),
        name + " " + mode,
      );
      assert.deepEqual(paths, expected);
      assert.equal(warnings, expected.length - 1);
    }
  }
} finally {
  globalThis.DecompressionStream = stream;
  globalThis.fetch = fetch;
  console.warn = warn;
}
assert(packedBytes < rawBytes * 0.33);
console.log({ rawBytes, packedBytes });
