import { build } from "esbuild";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Match the existing asset URLs. Offline inputs stay out of the deployment.
rmSync("dist", { recursive: true, force: true });
for (const dir of ["public", "assets/stage", "assets/textures"])
  cpSync(dir, "dist", {
    recursive: true,
    // Keep the licensed reference photographs offline, alongside their bake.
    filter: (path) => !path.endsWith(".webp") || !path.includes("/d618/"),
  });
for (const pack of ["route-pack", "survey", "relief-mips", "pavement"])
  await import("./" + pack + ".mjs");

// Share one instance of each module used by both the app and the renderer.
// The worker is referenced via new URL(), outside the app's import graph.
const options = {
  absWorkingDir: resolve("src"),
  bundle: true,
  format: "esm",
  write: false,
};
const { metafile } = await build({
  ...options,
  entryPoints: ["app.js", "finish-worker.js"],
  external: ["./engine.js"],
  outdir: "out",
  metafile: true,
});
const modules = Object.keys(metafile.inputs);
// Leave the app entry readable for timing probes and frame-by-frame replays.
cpSync("src/app.js", "dist/app.js");
await build({
  absWorkingDir: options.absWorkingDir,
  entryPoints: modules.filter((file) => file !== "app.js"),
  format: "esm",
  minify: true,
  outdir: "../dist",
});
const { outputFiles } = await build({
  ...options,
  entryPoints: ["view.js"],
  external: modules.map((file) => "./" + file),
  minify: true,
  outfile: "engine.js",
});
writeFileSync("dist/engine.js", outputFiles[0].contents);

for (const doc of ["docs/credits.md", "docs/peyragudes.jpg"])
  cpSync(doc, "dist/" + doc);
const readme = readFileSync("README.md", "utf8").replace(
  /\]\(docs\/(?!credits\.md|peyragudes\.jpg)/g,
  "](https://github.com/drsullivan13/breakaway/blob/main/docs/",
);
writeFileSync("dist/README.md", readme);

// A real 404 lets clients retry missing assets at another resolution.
writeFileSync(
  "dist/404.html",
  '<!doctype html><title>Breakaway</title><a href="/">Back to Breakaway</a>\n',
);
