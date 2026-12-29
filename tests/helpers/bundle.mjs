import { build } from "esbuild";
import { resolve } from "node:path";

// Instrument a temporary renderer while sharing the live race with the app.
export async function bundleScript(contents, options = {}) {
  const src = resolve("src");
  const { outputFiles } = await build({
    absWorkingDir: src,
    stdin: { contents, resolveDir: src },
    bundle: true,
    external: ["./race.js"],
    format: "esm",
    write: false,
    ...options,
  });
  return outputFiles[0].text;
}
