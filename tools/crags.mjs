// Bake the sun-facing component of the Poly Haven normal and occlusion maps
// into a single linear channel. The runtime uses RedFormat with mipmaps.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
function channel(name, format) {
  const src =
    "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/rock_face_03/rock_face_03_" +
    name +
    "_1k.jpg";
  const input = execFileSync("curl", ["-fsSL", src], { maxBuffer: 4 << 20 });
  return execFileSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      "pipe:0",
      "-vf",
      "scale=512:512:flags=area",
      "-f",
      "rawvideo",
      "-pix_fmt",
      format,
      "pipe:1",
    ],
    { input },
  );
}
const normal = channel("nor_gl", "rgb24"),
  ao = channel("ao", "gray");
const result = new Uint8ClampedArray(512 * 512);
if (ao.length !== result.length || normal.length !== 3 * result.length)
  throw new Error("Invalid rock scan");
for (let i = 0; i < result.length; i++) {
  const east = normal[i * 3] - 130;
  const up = normal[i * 3 + 1] - 127;
  const face = normal[i * 3 + 2] - 244;
  result[i] =
    128 - east * 1.35 + up * 1.52 + face * 0.63 + (ao[i] - 233) * 1.38;
}
writeFileSync("assets/stage/crags.bin", result);
