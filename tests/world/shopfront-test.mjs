import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { Group, MeshBasicMaterial } from "three";
import { readFileSync } from "node:fs";
import { canvasPatch, shopfront } from "../../src/render/scenery/shopfront.js";
import { village } from "../../src/render/scenery/village.js";
import { streets } from "../../src/render/road/street.js";
import { spectatorZone } from "../../src/stage/summit.js";
const { terrainHeight } = await import("../../src/render/scenery/woodland.js");
const { at, shoulder, places, roundabout, direction, verge, section } =
  await import("../../src/race.js");
const ground = terrainHeight(new Uint16Array(readFileSync("dist/near.bin").buffer));
const urban = (s) =>
  verge[section(s + 1) + 5] === 1 && !roundabout(s) && !spectatorZone(s);
const materials = {
  wall: new MeshBasicMaterial(),
  slate: new MeshBasicMaterial(),
};
const street = () =>
  streets({
    at,
    direction,
    shoulder,
    urban,
    homes: places.homes,
    ground,
    shade: () => 0,
  });
for (const soft of [true, false]) {
  let ends = 0,
    min = Infinity,
    height = Infinity,
    sections = 0;
  for (let n = 6; n < 407; n++) {
    const homes = places.homes[n];
    if (!homes?.length) continue;
    const batch = new Group();
    let seed = n + 814;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    village(batch, homes, rand, ground, at, materials, soft, street(), n * 160);
    const { position: p, uv } = batch.children[0].geometry.attributes;
    const patch = (i) =>
      Math.abs(uv.getX(i) - (2 + canvasPatch[1]) / 3) < 1e-6 &&
      Math.abs(uv.getY(i) - (2 + canvasPatch[2]) / 3) < 1e-6;
    let found = false;
    for (let i = 0; i < p.count; i++) {
      if (!patch(i)) continue;
      const triangle =
        Math.abs(
          uv.getX(i + 2) - (2 + (canvasPatch[1] + canvasPatch[3]) / 2) / 3,
        ) < 1e-6;
      if (triangle && p.getY(i + 2) > p.getY(i)) ends++;
      found = true;
      for (let j = i; j < i + (triangle ? 3 : 4); j++) {
        let nearest = Infinity,
          dy;
        for (let s = n * 160 - 60; s < n * 160 + 220; s += 0.5) {
          const d =
            Math.hypot(p.getX(j) - at(s, 0), p.getZ(j) - at(s, 1)) -
            shoulder(s);
          if (d < nearest) {
            nearest = d;
            dy = p.getY(j) - at(s);
          }
        }
        min = Math.min(min, nearest);
        height = Math.min(height, dy);
      }
    }
    if (found) sections++;
    if (n === 104) assert(found);
  }
  console.log({ soft, awnings: ends / 2, sections, min, height });
  assert(ends > 0 && ends % 2 === 0);
  assert(min > 0.35 && height > 2.1);
}
let faces = 0;
const draw = () => faces++;
const point = (u, y, z = 0) => [u, y, z];
for (const soft of [true, false]) {
  assert.equal(
    shopfront(draw, point, -4, 4, 0, 3, soft, 1, ([u]) => u < 3),
    false,
  );
  assert.equal(
    shopfront(draw, point, -4, 4, 0, 2, soft, 1, () => true),
    false,
  );
}
assert.equal(faces, 0);

// A single three-storey house on level ground and on a transverse slope.
// Check the centre of a ground floor panel and of an upper storey.
function sample(soft, slope, y) {
  const batch = new Group();
  village(
    batch,
    [[1000, 0, 0, 9, 9, 6, 0, 0]],
    () => 0.2,
    (x) => slope * x,
    () => 0,
    materials,
    soft,
  );
  const { position: p, uv } = batch.children[0].geometry.attributes;
  const idx = batch.children[0].geometry.index.array;
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = idx.subarray(i, i + 3);
    if ([a, b, c].some((j) => p.getZ(j) !== 3)) continue;
    if (
      Math.min(p.getY(a), p.getY(b), p.getY(c)) >= y ||
      Math.max(p.getY(a), p.getY(b), p.getY(c)) <= y
    )
      continue;
    return Math.floor(3 * uv.getX(a)) + 3 * (2 - Math.floor(3 * uv.getY(a)));
  }
  assert.fail("Missing wall at " + y);
}
for (const low of [true, false]) {
  const flat = sample(low, 0, 1.3);
  assert.notEqual(flat, 3);
  assert.equal(sample(low, 0.55, 1.3), 3);
  assert.equal(sample(low, 0.55, 4.3), flat);
  assert.equal(sample(low, -0.55, 1.3), 3);
}
