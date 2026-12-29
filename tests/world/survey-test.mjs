import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import "./survey-pack-test.mjs";
import { surveyPhoto } from "../../src/render/terrain/survey-photo.js";

let full = 0,
  compact = 0,
  count = 0;
for (const [dir, dims] of [
  ["valley", "768x768"],
  ["ridges", "1024x1280"],
  ["d618", "1280x736"],
]) {
  const files = readdirSync("dist/" + dir)
    .filter((p) => /\.(jpg|webp)$/.test(p))
    .map((p) => dir + "/" + p);
  const sizes = execFileSync(
    "identify",
    ["-ping", "-format", "%wx%h\n", ...files.map((f) => "dist/compact/" + f)],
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
    full += statSync("dist/" + f).size;
    compact += statSync("dist/compact/" + f).size;
  }
}
assert.equal(count, 113);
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
