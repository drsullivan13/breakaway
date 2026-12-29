import { restoreFetch } from "../../tools/node-stage.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { bankGround } from "../../src/render/road/road-bank.js";
const { scree, edgeNormals, clearHouse } = await import("../../src/render/terrain/hillside.js");
const { terrainHeight } = await import("../../src/render/scenery/woodland.js");
const { road, shoulder, places } = await import("../../src/race.js");
restoreFetch();
const data = new Uint16Array(fs.readFileSync("dist/near.bin").buffer),
  index = new Map();
const surface = terrainHeight(data, index);
// Check all road segments independently of the runtime spatial index.
const route = [];
for (let s = 0; s < 65000; s += 5) {
  const i = (3 * s) / 5,
    x = road[i],
    z = road[i + 1],
    dx = road[i + 3] - x,
    dz = road[i + 4] - z;
  route.push({
    x,
    z,
    dx,
    dz,
    inv: 1 / (dx * dx + dz * dz),
    width: Math.max(shoulder(s), shoulder(s + 5)),
  });
}
for (const low of [true, false]) {
  const sample = bankGround(data, index, low);
  let count = 0,
    max = 0,
    margin = Infinity;
  for (let start = 0; start < 65000; start += 160) {
    const stones = () => {
      const batch = [];
      scree(start, sample, low, (...a) => batch.push(a));
      return batch;
    };
    const batch = stones();
    assert.deepEqual(batch, stones());
    max = Math.max(batch.length, max);
    for (const args of batch) {
      const [x, y, z, w, h, d] = args;
      assert(args.every(Number.isFinite));
      assert(w > 0 && h > 0 && d > 0);
      assert(Math.abs(y + 0.24 * h - sample(x, z)) < 1e-6);
      const radius = Math.hypot(w, h, d);
      for (const p of route) {
        const a = x - p.x;
        if (Math.abs(a) > 20) continue;
        const b = z - p.z;
        if (Math.abs(b) > 20) continue;
        const t = Math.min(1, Math.max(0, (a * p.dx + b * p.dz) * p.inv));
        margin = Math.min(
          margin,
          Math.hypot(a - t * p.dx, b - t * p.dz) - p.width - radius,
        );
      }
      count++;
    }
  }
  assert(count > 1000 && max <= (low ? 80 : 160));
  assert(margin > 1);
  console.log({ low, count, max, margin });
}
for (const cols of [25, 49]) {
  const vertices = new Map();
  let paired = 0;
  for (const tile of index.keys()) {
    const u = Math.floor(tile / 1000),
      v = tile % 1000;
    edgeNormals(
      {
        setXYZ(k, x, y, z) {
          assert(Math.abs(Math.hypot(x, y, z) - 1) < 1e-6 && y > 0);
          const i = k % cols,
            j = Math.floor(k / cols);
          assert(i === 0 || j === 0 || i === cols - 1 || j === cols - 1);
          const key = (u * (cols - 1) + i) * 65536 + v * (cols - 1) + j;
          if (vertices.has(key)) {
            assert.deepEqual(vertices.get(key), [x, y, z]);
            paired++;
          } else vertices.set(key, [x, y, z]);
        },
      },
      u,
      v,
      cols,
      surface,
    );
  }
  assert(paired > 20000);
  console.log({ cols, paired });
}

// Sample both long and short faces near their ends. The largest
// exclusion radius must still find the footprint across grid cells.
let probes = 0;
for (const [, x, z, , w, d, yaw] of Object.values(places.homes).flat()) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  for (const side of [-1, 1])
    for (const end of [-1, 1])
      for (const r of [0.18, 2.2, 5.2]) {
        for (const [u, v] of [
          [(w / 2 + r + 0.79) * side, (end * d) / 2],
          [(side * w) / 2, end * (d / 2 + r + 0.79)],
        ]) {
          assert(!clearHouse(x + c * u + s * v, z - s * u + c * v, r));
          probes++;
        }
      }
}
console.log(probes, "building clearance checks passed");
