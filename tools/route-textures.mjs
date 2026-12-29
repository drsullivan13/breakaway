// Bake only the angular window visible to the race camera. The second survey
// faces the other way so the forward window crosses the equirectangular seam.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";
const root = fileURLToPath(new URL("../public/d618/", import.meta.url));
const dir = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), "route-"));
for (const line of fs
  .readFileSync(root + "credits.txt", "utf8")
  .trim()
  .split("\n")
  .filter((row) => /^\d+ https:/.test(row))) {
  const [id, url] = line.split(" ");
  const source = path.join(dir, id + ".jpg");
  if (!fs.existsSync(source))
    execFileSync("curl", ["-fsSL", "--retry", "2", url, "-o", source]);
  const window =
    +id > 275
      ? "split[a][b];[a]crop=1280:1472:4480:544[left];[b]crop=1280:1472:0:544[right];[left][right]hstack"
      : "crop=2560:1472:1600:544";
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-i",
    source,
    "-filter_complex",
    window + ",scale=2048:1178:flags=lanczos",
    "-c:v",
    "libwebp",
    "-quality",
    "86",
    "-compression_level",
    "4",
    "-frames:v",
    "1",
    root + id + ".webp",
  ]);
}
