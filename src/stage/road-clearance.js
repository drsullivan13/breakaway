import { at, road, length } from "../race.js";

// Each 40 m block contains eight straight route segments. Include both
// endpoints so every interpolated position is inside its block's bounds.
const span = 40;
const bounds = new Float32Array((length / span) * 4);
for (let i = 0; i < bounds.length; i += 4) {
  const first = (i / 4) * (span / 5) * 3;
  let x0 = road[first],
    x1 = x0,
    z0 = road[first + 1],
    z1 = z0;
  for (let j = first + 3; j <= first + (span / 5) * 3; j += 3) {
    x0 = Math.min(x0, road[j]);
    x1 = Math.max(x1, road[j]);
    z0 = Math.min(z0, road[j + 1]);
    z1 = Math.max(z1, road[j + 1]);
  }
  bounds[i] = x0;
  bounds[i + 1] = z0;
  bounds[i + 2] = x1;
  bounds[i + 3] = z1;
}

// Trees and meadows must leave room for a neighbouring arm of a hairpin.
// Keep the sampling phase relative to the plant, even at fractional stations.
function clearRoad(s, x, z, radius, step, skip, clip) {
  const origin = Math.floor(s / step) * step;
  const first = Math.floor((origin - 320) / span) * span;
  for (let block = first; block <= origin + 320; block += span) {
    // Tree placement samples the clamped route ends. Meadow checks stop
    // at the survey boundary, including the last sample at exactly 65 km.
    const i = Math.max(0, Math.min(bounds.length - 4, (block / span) * 4));
    if (
      x < bounds[i] - radius ||
      z < bounds[i + 1] - radius ||
      x > bounds[i + 2] + radius ||
      z > bounds[i + 3] + radius
    )
      continue;
    const end = Math.min(320, block - origin + span - step);
    for (let k = Math.max(-320, block - origin); k <= end; k += step) {
      if (Math.abs(k) < skip) continue;
      const station = s + k;
      if (clip && (station < 0 || station > length)) continue;
      const dx = x - at(station, 0),
        dz = z - at(station, 1);
      if (dx * dx + dz * dz < radius * radius) return false;
    }
  }
  return true;
}

export function clearTree(s, x, z) {
  return clearRoad(s, x, z, 7, 5, 15, false);
}

export function clearMeadow(s, x, z) {
  return clearRoad(s, x, z, 11, 10, 20, true);
}
