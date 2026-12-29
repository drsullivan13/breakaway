import { BufferAttribute } from "three";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../../tools/node-stage.mjs";
import { cutMountains } from "../../src/render/terrain/mountain-cut.js";
import { mountainGrid } from "../../src/render/terrain/terrain-grid.js";
import { readCrests, refineCrests } from "../../src/render/terrain/crests.js";
import { alignFaces, routeCells } from "../../src/render/terrain/mountain-blend.js";
import { contour } from "../../src/render/terrain/alpine.js";
const { road, at, direction, shoulder, length } = await import("../../src/race.js");
const crests = readCrests(readFileSync("dist/crests.bin").buffer);
for (const soft of [true, false]) {
  const data = new Int16Array(readFileSync("dist/terrain.bin").buffer);
  cutMountains(data, soft);
  const { cols, step, tile, elevation } = mountainGrid(data, soft, at);
  const protectedCell = routeCells(road, step * 28.06);
  const tiles = new Map();
  function ground(x, z) {
    const a = Math.floor(x / 3591.68),
      b = Math.floor(z / 3591.68);
    const key = b * 32 + a;
    const scale = step * 28.06;
    if (!tiles.has(key)) {
      const { geometry: g } = tile(a * 128, b * 128);
      if (!soft) {
        const mid = contour(elevation, cols)(12);
        alignFaces(g.index.array, mid, cols, a * 64, b * 64, protectedCell);
        g.setAttribute(
          "ridgeDelta",
          new BufferAttribute(new Int16Array(cols * cols * 2), 2),
        );
        refineCrests(g, crests, a * 128, b * 128);
      }
      // Index actual triangles, including the extra high-detail vertices.
      const cells = Array.from({ length: cols * cols }, () => []);
      const pos = g.attributes.position;
      for (let i = 0; i < g.index.count; i += 3) {
        const [u, v, w] = g.index.array.subarray(i, i + 3);
        const cx = Math.floor(
          (pos.getX(u) + pos.getX(v) + pos.getX(w)) / (3 * scale),
        );
        const cz = Math.floor(
          (pos.getZ(u) + pos.getZ(v) + pos.getZ(w)) / (3 * scale),
        );
        const cell = cx - a * (cols - 1) + cols * (cz - b * (cols - 1));
        cells[cell].push(u, v, w);
      }
      tiles.set(key, { cells, pos });
    }
    const { cells, pos } = tiles.get(key);
    const col = Math.floor(x / scale) - a * (cols - 1);
    const row = Math.floor(z / scale) - b * (cols - 1);
    const indices = cells[col + cols * row];
    for (let i = 0; i < indices.length; i += 3) {
      const u = indices[i],
        v = indices[i + 1],
        w = indices[i + 2];
      const xx = pos.getX(u),
        zz = pos.getZ(u);
      const dx = pos.getX(v) - xx,
        dz = pos.getZ(v) - zz;
      const ex = pos.getX(w) - xx,
        ez = pos.getZ(w) - zz;
      const det = dx * ez - dz * ex;
      const t = ((x - xx) * ez - (z - zz) * ex) / det;
      const f = ((z - zz) * dx - (x - xx) * dz) / det;
      if (t >= -0.0002 && f >= -0.0002 && t + f <= 1.0002)
        return pos.getY(u) * (1 - t - f) + pos.getY(v) * t + pos.getY(w) * f;
    }
    throw Error("Missing face at " + x + " " + z);
  }
  let minimum = Infinity,
    worst;
  for (let s = 0; s <= length; s += 0.5) {
    const d = direction(s);
    for (const side of [-1, -0.5, 0, 0.5, 1]) {
      const lane = side * shoulder(s);
      const gap =
        at(s) -
        ground(at(s, 0) + lane * Math.cos(d), at(s, 1) - lane * Math.sin(d));
      if (gap < minimum) {
        minimum = gap;
        worst = s;
      }
    }
  }
  console.log({ soft, minimum, worst });
  assert(minimum > 1);
}
