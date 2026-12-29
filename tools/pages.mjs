import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

// The renderer is bundled. Use esbuild's module list for the unbundled
// app, plus the separate module worker referenced via new URL().
export function publishFiles(modules) {
  const files = [
    "index.html", "style.css", "engine.js", "finish-worker.js", ...modules,
    "places.json", "README.md",
  ];
  const tracked = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" });
  for (const file of tracked.split("\0")) {
    if (/^(basis|compact|d618|ridges|valley|licenses)\//.test(file) ||
        /^[\w-]+\.(bin|jpg|ktx2|mip|mp3|pack|png|wasm|webp|woff2)$/.test(file))
      files.push(file);
  }

  rmSync("dist", { recursive: true, force: true });
  mkdirSync("dist");
  for (const file of files) cpSync(file, "dist/" + file);
  // Disable the Pages SPA fallback. Missing assets must return a 404
  // so the game can retry with its lower-resolution or unpacked version.
  writeFileSync("dist/404.html",
    '<!doctype html><title>Breakaway</title><a href="/">Back to Breakaway</a>\n');
}
