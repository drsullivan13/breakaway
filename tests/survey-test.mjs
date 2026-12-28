import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { surveys, loadSurvey } from "../survey.js";
import { surveyPhoto } from "../survey-photo.js";

let rawBytes = 0,
  packedBytes = 0;
const stream = globalThis.DecompressionStream;
for (const name of Object.keys(surveys)) {
  const source = readFileSync(name + ".bin");
  rawBytes += source.length;
  packedBytes += statSync(name + ".pack").size;
  for (const mode of ["gzip", "corrupt", "unsupported"]) {
    const paths = [];
    globalThis.DecompressionStream =
      mode === "unsupported" ? undefined : stream;
    globalThis.fetch = async (path) => {
      paths.push(path);
      return new Response(
        mode === "corrupt" && path.endsWith(".pack")
          ? new Uint8Array(30)
          : readFileSync(path),
      );
    };
    const warn = console.warn;
    let warned = false;
    console.warn = () => {
      warned = true;
    };
    try {
      assert(source.equals(Buffer.from(await loadSurvey(name))));
    } finally {
      console.warn = warn;
    }
    assert.equal(warned, mode === "corrupt");
    assert.equal(paths.at(-1), name + (mode === "gzip" ? ".pack" : ".bin"));
    assert.equal(paths.length, mode === "corrupt" ? 2 : 1);
  }
}
globalThis.DecompressionStream = stream;
assert(packedBytes < rawBytes * 0.36);
console.log({ rawBytes, packedBytes });
let full = 0,
  compact = 0,
  count = 0;
for (const [dir, dims] of [
  ["valley", "768x768"],
  ["ridges", "1024x1280"],
  ["d618", "1280x736"],
]) {
  const files = readdirSync(dir)
    .filter((p) => /\.(jpg|webp)$/.test(p))
    .map((p) => dir + "/" + p);
  const sizes = execFileSync(
    "identify",
    ["-ping", "-format", "%wx%h\n", ...files.map((f) => "compact/" + f)],
    { encoding: "utf8" },
  )
    .trim()
    .split("\n");
  assert.deepEqual(
    sizes,
    files.map(() => dims),
  );
  count += files.length;
  for (const f of files) {
    full += statSync(f).size;
    compact += statSync("compact/" + f).size;
  }
}
assert.equal(count, 128);
assert(compact < full * 0.56);
console.log({ count, full, compact });
for (const mode of ["high", "low", "missing", "cancel"]) {
  const controller = new AbortController();
  const seen = [];
  globalThis.fetch = async (path) => {
    seen.push(path);
    if (mode === "cancel") controller.abort();
    return new Response("image", {
      status: mode === "missing" && path.startsWith("compact/") ? 404 : 200,
    });
  };
  globalThis.createImageBitmap = async (blob, opts) => opts;
  const pending = surveyPhoto(
    "d618/0.webp",
    mode !== "high",
    controller.signal,
    1280,
    736,
  );
  if (mode === "cancel") await assert.rejects(pending);
  else {
    const options = await pending;
    assert.equal(options.resizeWidth, mode === "missing" ? 1280 : undefined);
  }
  assert.equal(seen.length, mode === "missing" ? 2 : 1);
  assert.equal(seen[0].startsWith("compact/"), mode !== "high");
}
console.log("Survey round trips, full-size fallback and cancellation passed");
