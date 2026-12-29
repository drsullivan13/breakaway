import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { loadRoute } from "../../src/stage/stage-route.js";

const files = ["road.bin", "verge.bin", "places.json"];
const [road, verge, places] = files.map((path) => readFileSync("dist/" + path));
const packed = readFileSync("dist/route.pack");
assert(packed.length < (road.length + verge.length + places.length) * 0.35);

const { fetch, DecompressionStream } = globalThis;
const warn = console.warn;
try {
  for (const mode of [
    "normal",
    "unsupported",
    "missing",
    "corrupt",
    "short",
    "failed",
  ]) {
    const requests = [];
    let warnings = 0;
    console.warn = () => warnings++;
    globalThis.DecompressionStream =
      mode === "unsupported" ? undefined : DecompressionStream;
    globalThis.fetch = async (path) => {
      requests.push(path);
      if (mode === "failed") return new Response(null, { status: 503 });
      if (path === "route.pack") {
        if (mode === "missing") return new Response(null, { status: 404 });
        if (mode === "corrupt") return new Response(packed.subarray(0, 500));
        if (mode === "short") return new Response(gzipSync(road));
      }
      return new Response(readFileSync("dist/" + path));
    };
    if (mode === "failed") {
      await assert.rejects(loadRoute(), /download 503/);
    } else {
      const result = await loadRoute();
      assert(road.equals(Buffer.from(result.road.buffer)));
      assert(verge.equals(Buffer.from(result.verge.buffer)));
      assert.deepEqual(result.places, JSON.parse(places));
    }
    const expected = mode === "unsupported" ? [] : ["route.pack"];
    if (mode !== "normal") expected.push(...files);
    assert.deepEqual(requests, expected);
    assert.equal(warnings, mode === "normal" || mode === "unsupported" ? 0 : 1);
  }
} finally {
  globalThis.fetch = fetch;
  globalThis.DecompressionStream = DecompressionStream;
  console.warn = warn;
}
console.log(
  "Stage samples, roadside records and route download recovery passed",
);
