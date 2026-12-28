// Time rider preparation separately from rasterization. Instrument an in-memory
// build so the production draw loop never pays for benchmark hooks.
import { build } from "esbuild";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { launchBrowser } from "./browser.mjs";

const args = process.argv.slice(2);
const mode = args.includes("--performance") ? "performance" : "high";
const source = readFileSync(
  args.find((arg) => !arg.startsWith("--")) ?? "view.js",
  "utf8",
);
const start = source.indexOf("    if (shadows) shadows.batch.reset(");
const end = source.indexOf("    if (shadows) shadows.render(", start);
assert(start > 0 && end > start);
const contents =
  source.slice(0, start) +
  `
const costs = [];
let versions;
for (let pass = 0; pass < 41; pass++) {
  const begin = performance.now();
  for (let repeat = 0; repeat < 5; repeat++) {
    bikes.reset();
    bikes.spokes.reset(race.time);
    legs.reset();
    arms.reset();
    ` +
  source.slice(start, end) +
  `
  }
  if (pass >= 10) costs.push((performance.now() - begin) / 5);
  if (pass === 39) {
    bikes.finish();
    versions = bikes.children.map(m => m.instanceColor?.version);
  }
}
costs.sort((a, b) => a - b);
const matrices = [], colors = [];
bikes.finish();
let repeatedColorBytes = 0;
for (const [i, mesh] of bikes.children.entries()) {
  if (mesh.instanceColor) {
    colors.push(...mesh.instanceColor.array.subarray(0, mesh.count * 3));
    if (mesh.instanceColor.version !== versions[i]) repeatedColorBytes += mesh.count * 12;
  }
  if (mesh.isInstancedMesh)
    matrices.push(...mesh.instanceMatrix.array.subarray(0, mesh.count * 16));
}
window.profileRiders = {
  count: visibleRiders.length,
  medianMs: costs[15],
  p95Ms: costs[29],
  matrices, colors, repeatedColorBytes,
};
` +
  source.slice(end);
const built = await build({
  stdin: { contents, resolveDir: process.cwd() },
  bundle: true,
  format: "esm",
  external: ["./race.js"],
  minify: true,
  write: false,
});
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 610 } });
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: built.outputFiles[0].text,
    }),
  );
  await page.goto("http://localhost:3000");
  console.log(
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js");
      const { race } = await import("./race.js");
      const draw = await create(mode, 3420);
      const r = race();
      for (const q of r.group) q.s += 3420;
      draw(r, 1 / 60, false);
      const { matrices, colors, ...result } = window.profileRiders;
      async function checksum(values) {
        const bytes = await crypto.subtle.digest(
          "SHA-256",
          new Float32Array(values),
        );
        return Array.from(new Uint8Array(bytes), (n) =>
          n.toString(16).padStart(2, "0"),
        ).join("");
      }
      result.checksum = await checksum(matrices);
      result.colors = await checksum(colors);
      if (!matrices.length || result.count < 2)
        throw new Error("Missing rider instances");
      return { mode, ...result };
    }, mode),
  );
} finally {
  await browser.close();
}
