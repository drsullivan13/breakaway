import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setImmediate as settle } from "node:timers/promises";
import { createRidges } from "../../src/render/terrain/ridge.js";
const road = readFileSync("dist/road.bin");
const requests = [],
  live = new Set();
global.fetch = async (url, { signal }) => {
  requests.push(signal);
  return { ok: true, blob: async () => url };
};
global.createImageBitmap = async (url, opts) => {
  const image = {
    url,
    opts,
    close() {
      assert(live.delete(image));
    },
  };
  live.add(image);
  return image;
};
const base = {},
  { update, uniforms } = createRidges(base, true);
update(29000, 1);
update(53000, 1);
await settle();
assert(requests[0].aborted && requests[1].aborted);
assert.equal(live.size, 2);
let count = 0;
for (let i = 0; i < road.length; i += 12) {
  const x = road.readFloatLE(i) + 14.03,
    z = road.readFloatLE(i + 4) + 14.03;
  update(x - 14.03, 1);
  if (requests.length !== count) {
    await settle();
    update(x - 14.03, 1);
    count = requests.length;
  }
  assert(live.size <= 2);
  // The radial fade begins beyond 2 km. Cover the entire bounding
  // square with the fully opaque parts of the two active photographs.
  const radius = 2000;
  const rectangles = [0, 1]
    .map((slot) => uniforms["ridgeRect" + slot].value)
    .filter(
      (r) => r.z === 1 && z - radius >= r.y + 400 && z + radius <= r.y + 9600,
    )
    .sort((a, b) => a.x - b.x);
  let right = x - radius;
  for (const r of rectangles)
    if (r.x + 400 <= right) right = Math.max(right, r.x + 7600);
  assert(right >= x + radius, "missing imagery near sample " + i / 12);
}
console.log(
  road.length / 12,
  "route points with at least 2 km of coverage in every direction",
);
