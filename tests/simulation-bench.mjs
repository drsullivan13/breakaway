import { fetchAsset } from "./assets.mjs";
import { createHash } from "node:crypto";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
function run(station, wind, dt, count) {
  const r = race();
  r.wind = wind;
  for (const q of r.group) q.s += station;
  const times = [];
  const hash = createHash("sha256");
  for (let i = 0; i < count; i += 10) {
    const start = performance.now();
    for (let j = 0; j < 10; j++) r.tick(dt);
    times.push((performance.now() - start) / 10);
    if (i % 500 === 0 || i === count - 10)
      hash.update(
        JSON.stringify(JSON.parse(r.checkpoint()), (_, v) =>
          v && typeof v === "object" && !Array.isArray(v)
            ? Object.fromEntries(
                Object.keys(v)
                  .sort()
                  .map((k) => [k, v[k]]),
              )
            : v,
        ),
      );
  }
  times.sort((a, b) => a - b);
  return [
    station,
    wind,
    dt,
    times[Math.floor(times.length * 0.5)].toFixed(3),
    times[Math.floor(times.length * 0.95)].toFixed(3),
    hash.digest("hex").slice(0, 16),
  ];
}
run(0, 1, 0.1, 800);
console.log("metres wind dt median_ms p95_ms digest");
for (const a of [
  [0, 0, 1 / 60],
  [0, 1, 0.1],
  [16600, 0, 0.1],
  [52100, 1, 0.1],
])
  console.log(run(...a, 1400).join(" "));
console.log("Peak process RSS (MiB)", (process.resourceUsage().maxRSS / 1024).toFixed(1));
