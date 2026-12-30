import { leafRects } from "../src/render/scenery/treeline.js";
import { gardenTrees } from "../src/render/scenery/gardens.js";
import { shadeVillage } from "./building-shade.mjs";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import "./node-stage.mjs";
const {
  treeAt,
  sunVector,
  terrainHeight,
  cols,
  rows,
  span,
  sections,
} = await import("../src/render/scenery/woodland.js");
const { at, direction } = await import("../src/race.js");
const terrain = new Uint16Array(fs.readFileSync("assets/stage/near.bin").buffer);
const heights = terrainHeight(terrain);
const occlusion = new Map();
// Measured on the shared 4 m terrain lattice. Samples on two adjacent
// tiles must be identical, even when the tree is across the tile boundary.
function crown(x, z, radius) {
  for (
    let i = Math.floor((x - radius) / 4);
    i <= Math.ceil((x + radius) / 4);
    i++
  ) {
    for (
      let j = Math.floor((z - radius) / 4);
      j <= Math.ceil((z + radius) / 4);
      j++
    ) {
      const t = 1 - ((i * 4 - x) ** 2 + (j * 4 - z) ** 2) / (radius * radius);
      if (t <= 0) continue;
      const id = i * 10000 + j;
      const strength = t * t * (3 - 2 * t);
      occlusion.set(
        id,
        1 - (1 - (occlusion.get(id) || 0)) * (1 - 0.75 * strength),
      );
    }
  }
}
const forest = fs.readFileSync("assets/stage/groves.bin");
for (let i = 0; i < forest.length;) {
  const x = forest.readUInt16LE(i) * 192,
    z = forest.readUInt16LE(i + 2) * 192,
    n = forest.readUInt16LE(i + 4);
  i += 6;
  for (let j = 0; j < n; j++, i += 3)
    crown(x + forest[i], z + forest[i + 1], 8.7);
}
const mask = execFileSync(
  "convert",
  ["assets/textures/forest.png", "-alpha", "extract", "-depth", "8", "gray:-"],
  { maxBuffer: 2048 * 1024 },
);
if (mask.length !== 1536 * 1024) throw Error("Unexpected atlas size");
const planes = [];
const [sx, sy, sz] = sunVector;
for (let s = 0; s < 65000; s += 4)
  for (let side of [-1, 1]) {
    const t = treeAt(s, side, heights);
    if (!t) continue;
    crown(t.x, t.z, 5.5 + t.width * 0.46);
    addPlanes(t);
  }
for (const group of gardenTrees(
  fs.readFileSync("assets/stage/gardens.bin").buffer,
  heights,
).values()) {
  for (const t of group) {
    crown(t.x, t.z, 2.6 + t.width * 0.6);
    crown(
      t.x - (sx * t.height * 0.67) / sy,
      t.z - (sz * t.height * 0.67) / sy,
      2 + t.width * 0.59,
    );
    if (Math.hypot(t.x - at(t.s, 0), t.z - at(t.s, 1)) < t.height * 1.9 + 11)
      addPlanes(t);
  }
}
planes.sort((a, b) => a.s - b.s);
function addPlanes(t) {
  for (let theta of [t.turn, t.turn + Math.PI / 2]) {
    const u = Math.cos(theta),
      v = -Math.sin(theta);
    const det = sx * v - sz * u;
    if (Math.abs(det) < 0.03) continue;
    const [lo, hi] = leafRects[t.kind];
    planes.push({
      ...t,
      u,
      v,
      det,
      centre: (hi + lo) * 768,
      scale: ((hi - lo) * 1536 * t.flip) / t.width,
    });
  }
}
// Ray from a road texel towards the directional light. Solve for height and
// horizontal distance along each vertical plane, testing the alpha cutout.
const bits = new Uint8Array((sections * rows * cols) / 8);
let first = 0,
  count = 0;
for (let row = 0; row < rows * sections; row++) {
  const s = ((row + 0.5) * 160) / rows;
  while (first < planes.length && planes[first].s < s - 60) first++;
  if (first === planes.length || planes[first].s > s + 60) continue;
  const angle = direction(s),
    ux = Math.cos(angle),
    uz = -Math.sin(angle);
  const px = at(s, 0),
    py = at(s),
    pz = at(s, 1);
  for (let j = first; j < planes.length && planes[j].s < s + 60; j++) {
    const t = planes[j],
      dx = t.x - px,
      dz = t.z - pz;
    const along = (dx * t.v - dz * t.u) / t.det;
    const local = (sz * dx - sx * dz) / t.det;
    const delta = (sx * uz - sz * ux) / t.det;
    const rise = (uz * t.u - ux * t.v) / t.det;
    if (Math.abs(local) > t.width * 0.5 + span * 0.5 * Math.abs(delta))
      continue;
    for (let i = 0; i < cols; i++) {
      const x = ((i + 0.5) / cols - 0.5) * span;
      const time = along + x * rise;
      if (time <= 0) continue;
      const h = (py + sy * time - t.y) / t.height,
        w = local + delta * x;
      if (h <= 0 || h >= 1 || Math.abs(w) >= t.width * 0.5) continue;
      const pixel =
        Math.floor((1 - h) * 1024) * 1536 + Math.floor(t.centre + w * t.scale);
      if (mask[pixel] > 84) {
        const bit = row * cols + i;
        bits[bit >> 3] |= 1 << (bit & 7);
      }
    }
  }
}
shadeVillage({
  homes: JSON.parse(fs.readFileSync("assets/stage/places.json")).homes,
  at,
  direction,
  heights,
  cols,
  rows,
  span,
  sections,
  sunVector,
  bits,
  occlusion,
});
for (const b of bits) if (b) count++;
const ground = new Uint8Array(terrain.length);
for (let tile = 0; tile < terrain.length; tile += 2403) {
  const x = terrain[tile] * 48,
    z = terrain[tile + 1] * 48;
  for (let i = 0; i < 2401; i++) {
    const id = (x + (i % 49)) * 10000 + z + Math.floor(i / 49);
    ground[tile + 2 + i] = Math.round((occlusion.get(id) || 0) * 31) * 8;
  }
}
const result = gzipSync(Buffer.concat([bits, ground]), { level: 9 });
fs.writeFileSync("assets/stage/canopy.bin", result);
console.log({ planes: planes.length, count, size: result.length });
