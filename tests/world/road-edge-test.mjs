import assert from "node:assert/strict";
import { spectatorZone } from "../../src/stage/summit.js";
import "../../tools/node-stage.mjs";

const { at, direction, shoulder, roundabout, length } = await import("../../src/race.js");
const { edgeShift: shifts, pavementCentre } = await import("../../src/stage/road-layout.js");

// Check the same diagonal and Float32 positions as the asphalt mesh.
function area(a, b, c) {
  return (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x);
}
let oldTurn = 0, newTurn = 0, reversals = 0;
let minArea = Infinity, peak = 0, prior = 0, triangles = 0;
for (const side of [-1, 1]) {
  let last, lastCentre, lastYaw, lastOriginal, lastHeading;
  for (let s = 0; s <= length; s += 2) {
    const d = direction(s), w = side * shoulder(s);
    const x = at(s, 0), z = at(s, 1);
    const row = pavementCentre(s, {});
    const centre = { x: Math.fround(row.x), z: Math.fround(row.z) };
    const original = { x: x + w * Math.cos(d), z: z - w * Math.sin(d) };
    const shift = shifts.get(side * s);
    const edge = {
      x: Math.fround(original.x + (shift?.x ?? 0)),
      z: Math.fround(original.z + (shift?.z ?? 0)),
    };
    if (shift?.street) {
      assert(s % 5 && shifts.get(-side * s) === shift);
      assert(Math.hypot(shift.x, shift.z) <= 0.200001);
    }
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
        if (side === 1 && s >= 16734 && s <= 16770) {
          const turn = Math.atan2(Math.sin(yaw - lastYaw), Math.cos(yaw - lastYaw));
          if (turn < 0) reversals++;
          oldTurn = Math.max(oldTurn, Math.acos(Math.cos(heading - lastHeading)));
          newTurn = Math.max(newTurn, Math.abs(turn));
        }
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
console.log({ oldTurn: oldTurn * degrees, newTurn: newTurn * degrees, reversals });
assert.equal(reversals, 0);
assert(newTurn < oldTurn * 0.6);

// The centre stripe used to jump through a much tighter turn than the
// kerbs. Compare headings at the very same two-metre rows on the descent.
function peakChange(point) {
  let previous, heading, peak = 0;
  for (let s = 16722; s <= 16770; s += 2) {
    const p = point(s);
    if (previous) {
      const yaw = Math.atan2(p.z - previous.z, p.x - previous.x);
      if (heading != null) peak = Math.max(peak, Math.acos(Math.cos(yaw - heading)));
      heading = yaw;
    }
    previous = p;
  }
  return peak * degrees;
}
const raw = peakChange(s => ({ x: at(s, 0), z: at(s, 1) }));
const street = peakChange(s => pavementCentre(s, {}));
console.log({ raw, street });
assert(street < raw * 0.6);
