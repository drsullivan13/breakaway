import { at, direction, length, roundabout, section, shoulder, verge } from "./race.js";
import { spectatorZone } from "./summit.js";
import { smoothEdges } from "./road-edge.js";

export const urban = (s) =>
  verge[section(s + 1) + 5] === 1 &&
  !spectatorZone(s) &&
  !roundabout(s) &&
  (s < 512 || s >= 816);

export const edgeShift = smoothEdges(at, direction, shoulder, urban, length);

// Red-banded markers on the exposed side of the Peyragudes descent.
// Call only on pavement rows. Streetlights take priority on the right.
export function delineatorAt(s, side) {
  return s >= 16608 && s < 17040 && s % 12 === 0 &&
    verge[section(s) + (side > 0 ? 3 : 1)] < -12;
}
