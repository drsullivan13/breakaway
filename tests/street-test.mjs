import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { streets, frontage } from "../street.js";
import { spectatorZone } from "../summit.js";
global.fetch = fetchAsset;
const { roundabout, at, direction, shoulder, section, verge, places } =
  await import("../race.js");
const { terrainHeight } = await import("../woodland.js");
const ground = terrainHeight(
  new Uint16Array(fs.readFileSync("near.bin").buffer),
);
const block = { x: 10, z: 0, c: 1, t: 0, w: 2, d: 3 };
assert.equal(frontage(0, 0, 1, 0, [block]), 8);
assert.equal(frontage(0, 4, 1, 0, [block]), Infinity);
assert.equal(frontage(0, 0, 1, 0, [{ ...block, c: 0, t: 1 }]), 7);
assert.equal(frontage(0, 0, -1, 0, [block]), Infinity);
const urban = (s) =>
  !roundabout(s) &&
  verge[section(s + 1) + 5] === 1 &&
  !spectatorZone(s) &&
  (s < 512 || s >= 816);
let min = Infinity,
  atMin,
  sections = 0,
  wallFaces = 0,
  drives = 0,
  largest = 0,
  prev;
for (let n = 6; n < 407; n++) {
  const street = streets({
    at,
    direction,
    shoulder,
    urban,
    homes: places.homes,
    ground,
    shade: () => 0,
  });
  const start = n * 160;
  let faces = 0;
  street.build(start, (points, tint, tex, light) => {
    assert(points.flat().every(Number.isFinite));
    assert(light.every((v) => v >= 0 && v <= 1));
    faces++;
  });
  if (faces) sections++;
  largest = Math.max(largest, faces);
  wallFaces += faces;
  for (let side of [-1, 1]) {
    if (prev)
      assert.equal(
        prev.width(start, side),
        street.width(start, side),
        "seam at " + start,
      );
    for (let s = start; s < start + 160; s += 2) {
      const width = street.width(s, side);
      if (!width) continue;
      if (width > 1.76) drives++;
      const dx = side * Math.cos(direction(s)),
        dz = -side * Math.sin(direction(s));
      for (const offset of [1.31, Math.max(width, 2.06)]) {
        const x = at(s, 0) + dx * (shoulder(s) + offset),
          z = at(s, 1) + dz * (shoulder(s) + offset);
        for (
          let q = Math.max(s - 600, 0);
          q < Math.min(s + 600, 65000);
          q += 2
        ) {
          if (Math.abs(at(q) - at(s)) > 2) continue;
          const margin = Math.hypot(x - at(q, 0), z - at(q, 1)) - shoulder(q);
          if (margin < min) {
            min = margin;
            atMin = [s, q, side, offset];
          }
        }
      }
    }
  }
  prev = street;
}
console.log({ sections, wallFaces, drives, largest, min, atMin });

assert(min > 0.5 && drives > 0 && wallFaces > 0 && largest < 600);
const lane = streets({
  at: (s, k) => (k === 0 ? 0 : k === 1 ? -s : 100 + s / 20),
  direction: () => 0,
  shoulder: () => 3.7,
  urban: () => true,
});
assert.equal(lane.threshold(52, 6, -50, 101, 109), 102.575);
assert.equal(lane.threshold(52, 21, -50, 101, 109), 101);
assert.equal(lane.threshold(52, 6, -50, 110, 115), 110);
