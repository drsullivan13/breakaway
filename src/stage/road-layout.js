import { at, direction, length, roadXZ, roundabout, section, shoulder, verge } from "../race.js";
import { spectatorZone } from "./summit.js";
import { smoothEdges } from "./road-edge.js";

export const urban = (s) =>
  verge[section(s + 1) + 5] === 1 &&
  !spectatorZone(s) &&
  !roundabout(s) &&
  (s < 512 || s >= 816);

export const edgeShift = smoothEdges(at, direction, shoulder, urban, length);

// Kerbs on a street share a curve, including at streamed section joins.
// Carry that correction through the centre stripe. A one-sided repair
// on the inside of a folded bend must never move the centre.
export function pavementShift(s, side) {
  const shift = edgeShift.get((side || 1) * s);
  if (side || (s > 0 && shift?.street)) return shift;
}

// Place the rendered bike on the same two-metre chords as the stripe.
// The map, race distances and grip still use the original route survey.
export function pavementCentre(s, out) {
  const a = 2 * Math.floor(s / 2);
  const from = pavementShift(a, 0), to = pavementShift(a + 2, 0);
  if (!from && !to) return roadXZ(s, out);
  roadXZ(a, out);
  const x = out.x + (from?.x ?? 0), z = out.z + (from?.z ?? 0);
  const t = (s - a) * 0.5;
  roadXZ(a + 2, out);
  out.x = x + (out.x + (to?.x ?? 0) - x) * t;
  out.z = z + (out.z + (to?.z ?? 0) - z) * t;
  return out;
}

// Red-banded markers on the exposed side of the Peyragudes descent.
// Call only on pavement rows. Streetlights take priority on the right.
export function delineatorAt(s, side) {
  return s >= 16608 && s < 17040 && s % 12 === 0 &&
    verge[section(s) + (side > 0 ? 3 : 1)] < -12;
}
