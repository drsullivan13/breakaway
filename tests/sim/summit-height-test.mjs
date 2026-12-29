import assert from "node:assert/strict";
import fs from "node:fs";
import { skyline } from "../../src/render/terrain/skyline.js";
import { contour } from "../../src/render/terrain/alpine.js";
import { offsets } from "../../src/render/terrain/mountain-blend.js";
const data = new Int16Array(fs.readFileSync("dist/terrain.bin").buffer);
const prior = process.argv[2] && (await import(process.argv[2])).skyline;
for (const step of [1, 2]) {
  const n = 64 / step + 1;
  let tiles = 0,
    lowered = 0,
    maxLoss = 0;
  for (let z = 64; z <= 448; z += 64)
    for (let x = 192; x <= 1088; x += 64) {
      const h = Float32Array.from(
        { length: n * n },
        (_, i) =>
          data[(z + step * Math.floor(i / n)) * 1280 + x + step * (i % n)],
      );
      const highest = Math.max(...h),
        peak = h.indexOf(highest);
      const mid = contour(h, n)(step === 1 ? 12 : 28),
        far = skyline(h, n);
      assert(mid.includes(peak) && far.includes(peak));
      const delta = offsets(h, n, mid, far);
      assert.equal(delta[peak * 2], 0);
      assert.equal(delta[peak * 2 + 1], 0);
      if (prior) {
        const old = prior(h, n);
        const loss =
          highest - old.reduce((v, i) => Math.max(v, h[i]), -Infinity);
        if (loss > 0) lowered++;
        maxLoss = Math.max(maxLoss, loss);
      }
      tiles++;
    }
  console.log({ step, tiles, ...(prior ? { lowered, maxLoss } : {}) });
}
