// Extract local canopy illumination from IGN orthophotography. Remove
// regional shading, already supplied by the DEM, and crossfade the edges.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const size = 512,
  overlap = 64,
  width = size + overlap;
const scan = execFileSync("ffmpeg", [
  "-v",
  "error",
  "-i",
  "public/valley/41-16.jpg",
  "-vf",
  "crop=576:576:160:291",
  "-pix_fmt",
  "gray",
  "-f",
  "rawvideo",
  "pipe:1",
]);
if (scan.length !== width * width) throw Error("Unexpected IGN dimensions");
const blend = (t) => 0.5 + 0.5 * Math.cos(Math.PI * Math.min(t / overlap, 1));
const wrap = (t) => (t < width ? t : 0);
const field = new Float32Array(size * size);
for (let y = 0; y < size; y++)
  for (let x = 0; x < size; x++) {
    const sample = (row) =>
      scan[row * width + x] * (1 - blend(x)) +
      scan[row * width + wrap(x + size)] * blend(x);
    field[y * size + x] =
      sample(y) * (1 - blend(y)) + sample(wrap(y + size)) * blend(y);
  }
function low(input, stride) {
  const result = new Float32Array(input.length);
  for (let i = 0; i < field.length; i++) {
    let sum = 0;
    for (let j = -24; j <= 24; j++) {
      const k = i + j * stride;
      sum += input[stride === 1 ? (i & ~511) + (k & 511) : k & 262143];
    }
    result[i] = sum / 49;
  }
  return result;
}
const base = low(low(field, 1), size);
const detail = field.map((v, i) => (v - base[i]) / Math.max(24, base[i]));
const rms = Math.sqrt(detail.reduce((a, v) => a + v * v, 0) / detail.length);
const result = Uint8ClampedArray.from(detail, (v) => 128 + (v * 47) / rms);
writeFileSync("assets/stage/woodlight.bin", result);
