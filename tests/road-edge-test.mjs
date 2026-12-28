import assert from "node:assert/strict";
import { smoothEdges } from "../road-edge.js";
import { spectatorZone } from "../summit.js";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { at, direction, shoulder, roundabout, length } = await import("../race.js");
const shifts = smoothEdges(at, direction, shoulder);

// Check the same diagonal and Float32 positions as the asphalt mesh.
function area(a, b, c) {
  return (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x);
}
let minArea = Infinity, peak = 0, prior = 0, triangles = 0;
for (const side of [-1, 1]) {
  let last, lastCentre, lastYaw, lastOriginal, lastHeading;
  for (let s = 0; s <= length; s += 2) {
    const d = direction(s), w = side * shoulder(s);
    const x = at(s, 0), z = at(s, 1);
    const centre = { x: Math.fround(x), z: Math.fround(z) };
    const original = { x: x + w * Math.cos(d), z: z - w * Math.sin(d) };
    const shift = shifts.get(side * s);
    const edge = {
      x: Math.fround(original.x + (shift?.x ?? 0)),
      z: Math.fround(original.z + (shift?.z ?? 0)),
    };
    if (shift) {
      assert(!spectatorZone(s) && !roundabout(s));
      assert(Math.hypot(shift.x, shift.z) < 0.65);
    }
    if (last) {
      const a = side < 0 ? last : lastCentre;
      const b = side < 0 ? edge : centre;
      const c = side < 0 ? centre : edge;
      const e = side < 0 ? lastCentre : last;
      minArea = Math.min(minArea, area(a, b, c), area(a, c, e));
      triangles += 2;
      const yaw = Math.atan2(edge.z - last.z, edge.x - last.x);
      const heading = Math.atan2(original.z - lastOriginal.z, original.x - lastOriginal.x);
      if (lastYaw != null && !spectatorZone(s - 2) && !roundabout(s - 2)) {
        peak = Math.max(peak, Math.acos(Math.cos(yaw - lastYaw)));
        prior = Math.max(prior, Math.acos(Math.cos(heading - lastHeading)));
      }
      lastYaw = yaw;
      lastHeading = heading;
    }
    last = edge;
    lastCentre = centre;
    lastOriginal = original;
  }
}
const degrees = 180 / Math.PI;
console.log({ triangles, minArea, prior: prior * degrees, peak: peak * degrees, shifts: shifts.size });
assert(minArea > 0);
assert(peak * degrees < 51);
