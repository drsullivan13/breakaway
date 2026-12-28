import { at, direction, length, roundabout, section, shoulder, verge } from "./race.js";
import { spectatorZone } from "./summit.js";
import { smoothEdges } from "./road-edge.js";

export const urban = (s) =>
  verge[section(s + 1) + 5] === 1 &&
  !spectatorZone(s) &&
  !roundabout(s) &&
  (s < 512 || s >= 816);

export const edgeShift = smoothEdges(at, direction, shoulder, urban, length);
