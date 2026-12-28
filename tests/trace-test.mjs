import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { descent } from "./descent-scenario.mjs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

// Compare the same metre of road, interpolating between ticks so cadence
// and update rate do not masquerade as a different racing line.
function trace(weather, hz) {
  const r = descent(race, weather),
    train = r.group.slice();
  const tracks = train.map(() => []);
  for (let i = 0; i < 60 * hz && r.p.s < 16800; i++) {
    const prev = train.map((q) => q.x);
    r.tick(1 / hz);
    train.forEach((q, j) => {
      const line = tracks[j];
      while (line.length < 130 && q.s >= 16670 + line.length) {
        const t = (16670 + line.length - q.previous) / (q.s - q.previous);
        assert(t >= 0 && t <= 1);
        line.push(prev[j] + (q.x - prev[j]) * t);
      }
    });
  }
  assert.equal(r.followId, 13);
  let sum = 0,
    n = 0,
    peak = 0;
  for (let i = 1; i < tracks.length; i++)
    for (let j = 0; j < 130; j++) {
      const delta = Math.abs(tracks[i][j] - tracks[i - 1][j]);
      sum += delta;
      n++;
      peak = Math.max(peak, delta);
    }
  return { mean: sum / n, peak, tracks };
}
const runs = [];
for (const hz of [8, 20, 60, 120]) {
  let last = Infinity;
  for (const weather of [0, 1, 2]) {
    const { mean, peak, tracks } = trace(weather, hz);
    console.log(hz, weather, mean, peak);
    assert(mean > 0.02 && mean < 0.1 && peak < 0.3);
    assert(mean < last);
    last = mean;
    if (hz === 60) runs.push(tracks);
  }
}
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(runs));
