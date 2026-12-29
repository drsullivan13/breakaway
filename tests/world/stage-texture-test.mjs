import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { TextureLoader } from "three";
import { stageTexture } from "../../src/render/stage-texture.js";

const dims = {
  france: [3072, 1536],
  sky: [2048, 1024],
  granite: [1024, 1024],
  grass_path_2: [1024, 1024],
  rocky_terrain_02: [1024, 1024],
};
function dimensions(file) {
  return execFileSync("identify", ["-ping", "-format", "%w %h", "dist/" + file], {
    encoding: "utf8",
  })
    .split(" ")
    .map(Number);
}
let before = 0,
  after = 0,
  saved = 0;
const load = TextureLoader.prototype.loadAsync;
const warn = console.warn;
try {
  for (const [name, [w, h]] of Object.entries(dims)) {
    const original = name + ".jpg";
    const compact = "compact/" + name + ".webp";
    assert.deepEqual(dimensions(compact), [w, h]);
    const [ow, oh] = dimensions(original);
    before += statSync("dist/" + original).size;
    after += statSync("dist/" + compact).size;
    saved += ow * oh - w * h;
    for (const mode of ["high", "performance", "missing", "failed"]) {
      const requests = [];
      TextureLoader.prototype.loadAsync = async (path) => {
        requests.push(path);
        if (mode === "failed" || (mode === "missing" && path === compact))
          throw Error("unavailable");
        return path;
      };
      console.warn = () => {};
      if (mode === "failed")
        await assert.rejects(stageTexture(name, true), /unavailable/);
      else
        assert.equal(
          await stageTexture(name, mode !== "high"),
          mode === "performance" ? compact : original,
        );
      assert.deepEqual(
        requests,
        mode === "high"
          ? [original]
          : mode === "performance"
            ? [compact]
            : [compact, original],
      );
    }
  }
} finally {
  TextureLoader.prototype.loadAsync = load;
  console.warn = warn;
}
assert(after < before * 0.5);
assert(saved === 9961472);
console.log({ before, after, savedTexels: saved });
