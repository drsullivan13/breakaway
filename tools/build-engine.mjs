import { build } from "esbuild";

// app.js is served as ES modules. Keep its local modules external in the
// renderer so both entry points use the browser's same module instances.
const { metafile } = await build({
  entryPoints: ["app.js"],
  external: ["./engine.js"],
  bundle: true,
  format: "esm",
  metafile: true,
  write: false,
});
const external = Object.keys(metafile.inputs)
  .filter((path) => !path.startsWith("node_modules/"))
  .map((path) => "./" + path);

await build({
  entryPoints: ["view.js"],
  external,
  bundle: true,
  minify: true,
  format: "esm",
  outfile: "engine.js",
  logLevel: "info",
});

if (process.argv.includes("--pages")) {
  const { publishFiles } = await import("./pages.mjs");
  publishFiles(external);
}
