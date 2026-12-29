import { roadStrip } from "../../stage/verge-height.js";
import { railProximity } from "../../stage/summit.js";

// Project the edges of the loaded two-metre road ribbon into the lens
// frame. At fraction t of the way from bike to camera, a lateral move of
// the lens shifts the sightline by t times that move. Each straight edge
// therefore constrains the offset at its endpoints and at the lens plane.
function edgeLimit(chunks, s, origin, sin, cos, back, side, margin) {
  const stride = roadStrip.length * 3;
  const edge = side > 0 ? stride - 3 : 0;
  const step = back > 0 ? -2 : 2;
  const first = 2 * Math.round(s / 2) - step * 2;
  let lastT, lastX, section, positions;
  let limit = Infinity;
  for (let i = 0; i < 10; i++) {
    const row = first + i * step;
    const n = Math.max(0, Math.floor(row / 160));
    if (section !== n) {
      section = n;
      positions = chunks.get(n)?.road.geometry.attributes.position.array;
    }
    const index = (row - (n * 160 || -32)) * (stride / 2) + edge;
    if (!positions || index < 0 || index >= positions.length) continue;
    const dx = positions[index] - origin.x;
    const dz = positions[index + 2] - origin.z;
    const t = (dx * sin + dz * cos) / back;
    // Allow for the inset rail, its drape and the near clipping plane.
    const x = side * (dx * cos - dz * sin) - 0.29 - margin * t;
    if (t >= 1 && lastT < 1) {
      const atLens = lastX + ((x - lastX) * (1 - lastT)) / (t - lastT);
      return Math.min(limit, atLens);
    }
    if (t > 0 && t < 1) limit = Math.min(limit, x / t);
    lastT = t;
    lastX = x;
  }
  return limit;
}

export function cameraOffset(chunks, s, origin, sin, cos, back, offset) {
  const rails = railProximity(s, back);
  const margin = 0.06 + 0.3 * rails;
  const right = edgeLimit(chunks, s, origin, sin, cos, back, 1, margin);
  const left = edgeLimit(chunks, s, origin, sin, cos, back, -1, margin);
  // A very tight switchback can curl away from the lens entirely.
  // Bound extra yaw instead of swinging the camera across the hairpin.
  const limit = Math.abs(back) * (0.22 + 0.24 * rails);
  const safe = Math.max(-left, Math.min(right, offset));
  return Math.max(
    Math.min(-limit, offset),
    Math.min(Math.max(limit, offset), safe),
  );
}
