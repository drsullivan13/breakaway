// Bake one byte of irradiance per DEM cell. The source is the ungraded
// survey so the road cut does not cast a second shadow on valley walls.
import { readFileSync, writeFileSync } from "node:fs";
import { basinSampler, spurSampler } from "./basin.mjs";
const dem = new Int16Array(readFileSync("assets/source/dem.bin").buffer);
const w = 2048,
  h = 1024,
  pitch = 28.06;
const result = new Uint8Array(w * h);
const clamp = (t) => Math.min(1, Math.max(0, t));
const height = (x, y) => dem[Math.max(0, Math.min(1279, y)) * 2560 + x + 256];
const exposure = basinSampler(height, pitch);
const spur = spurSampler(height, pitch);
const rays = Array.from({ length: 8 }, (_, i) => {
  const angle = (i * Math.PI) / 4;
  return [1, 3, 7, 14, 25, 44, 78].map((d) => {
    const dx = Math.round(d * Math.cos(angle)),
      dy = Math.round(d * Math.sin(angle));
    return [dx, dy, 1 / (pitch * Math.hypot(dx, dy))];
  });
});
const sun = [-20, 15, 14],
  norm = Math.hypot(...sun);
const beam = [];
for (let i = 1; i <= 150; i += Math.max(1, Math.floor(i * 0.12)))
  beam.push([-i, Math.floor(i * 0.7), (i * 0.7) % 1, 1 / (pitch * i)]);
for (let y = 0; y < h; y++)
  for (let x = 0; x < w; x++) {
    const a = height(x, y);
    let horizon = 0,
      occlusion = 0;
    for (const [dx, dy, frac, inv] of beam) {
      // Follow the sun at its true azimuth even on the first few cells.
      const lo = height(x + dx, y + dy);
      const hi = height(x + dx, y + dy + 1);
      horizon = Math.max(horizon, (lo + (hi - lo) * frac - a) * inv);
    }
    for (const ray of rays) {
      let slope = 0;
      for (const [dx, dy, inv] of ray)
        slope = Math.max(slope, (height(x + dx, y + dy) - a) * inv);
      occlusion += slope / Math.sqrt(1 + slope * slope);
    }
    const nx = (height(x - 1, y) - height(x + 1, y)) / (2 * pitch),
      nz = (height(x, y - 1) - height(x, y + 1)) / (2 * pitch);
    const diffuse = clamp(
      (nx * sun[0] + sun[1] + nz * sun[2]) / (norm * Math.hypot(nx, 1, nz)),
    );
    const visibility = clamp((0.84 - horizon) / 0.18);
    const sky = 1 - occlusion / 8;
    const open = exposure(x, y, a);
    const light =
      0.1 + 0.5 * sky * open + 0.92 * diffuse * visibility * (0.5 + 0.5 * open);
    // Bring out secondary spurs in the shaded valleys. Roll off the
    // correction on bright faces to leave headroom for sunlit rock.
    const detail = spur(x, y, a);
    const energy = light + detail * light * (1 - light / 1.6);
    // Keep one-code steps in dark gullies where a change in irradiance
    // is most visible. Sunlit slopes retain the compact two-code steps.
    const value = 254 * clamp(energy / 1.6);
    result[y * w + x] = value < 84 ? Math.round(value) : 2 * Math.round(value / 2);
  }
writeFileSync("assets/stage/relief.bin", result);
