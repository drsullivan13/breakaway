// Prepare distribution sizes for the same texture dimensions as the
// Performance renderer. Keep the original surveys intact for High detail.
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { promisify } from "node:util";
import { execFile } from "node:child_process";
const convert = promisify(execFile);
mkdirSync("public/compact", { recursive: true });
// Preserve all the texels in the near-field scans. The regional imagery
// lies behind the higher resolution ridge and valley photographs.
const jobs = [
  ["assets/source/hero.png", "public/hero.webp", null, 85],
  ["assets/textures/france.jpg", "public/compact/france.webp", "3072x1536", 84],
  ["assets/textures/sky.jpg", "public/compact/sky.webp", "2048x1024", 91],
  ...["granite", "grass_path_2", "rocky_terrain_02"].map((name) => [
    "assets/textures/" + name + ".jpg",
    "public/compact/" + name + ".webp",
    null,
    90,
  ]),
];
if (!process.argv.includes("--base"))
  for (const [dir, dimensions] of [
    ["d618", "1280x736"],
    ["ridges", "1024x1280"],
    ["valley", "768x768"],
  ]) {
    mkdirSync("public/compact/" + dir, { recursive: true });
    for (const name of readdirSync("public/" + dir).filter((n) =>
      /\.(jpg|webp)$/.test(n),
    )) {
      const file = dir + "/" + name;
      jobs.push(["public/" + file, "public/compact/" + file, dimensions, 90]);
    }
  }
let source = 0,
  output = 0;
async function worker() {
  while (jobs.length) {
    const [file, dest, size, q] = jobs.shift();
    const options = size ? ["-filter", "Lanczos", "-resize", size + "!"] : [];
    await convert("convert", [
      "-limit",
      "thread",
      "1",
      file,
      ...options,
      "-quality",
      String(q),
      dest,
    ]);
    source += statSync(file).size;
    output += statSync(dest).size;
  }
}
await Promise.all([worker(), worker(), worker()]);
console.log({ source, output });
