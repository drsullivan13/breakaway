// Compare CPU simulation work independently of shader compilation, rendering
// or display refresh. Pass the previous race.js as an optional argument.
import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const prior = process.argv[2];
const versions = prior ? [prior, "race.js"] : ["race.js"];
if (process.env.REVERSE === "1") versions.reverse();
const results = [];
try {
  for (const file of versions) {
    const page = await browser.newPage();
    await page.route("**/simulation.html", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<!doctype html><title>Stage simulation test</title>",
      }),
    );
    await page.route("**/race.js", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: fs.readFileSync(file),
      }),
    );
    await page.goto("http://localhost:3000/simulation.html");
    const sample = await page.evaluate(async () => {
      const { race } = await import("./race.js");
      function measure(s, wind, steps, frames) {
        const r = race();
        r.wind = wind;
        for (const q of r.group) q.s += s;
        const times = [],
          snapshots = [];
        const dt = steps === 1 ? 1 / 60 : 0.1;
        for (let i = 0; i < frames; i++) {
          const start = performance.now();
          for (let j = 0; j < steps; j++) r.tick(dt);
          times.push(performance.now() - start);
          if ((i + 1) % (frames / 4) === 0)
            snapshots.push(JSON.parse(r.checkpoint()));
        }
        times.sort((a, b) => a - b);
        const percentile = (q) =>
          Number(times[Math.floor(q * frames)].toFixed(3));
        return {
          s,
          wind,
          steps,
          frames,
          median: percentile(0.5),
          p95: percentile(0.95),
          snapshots,
        };
      }
      measure(0, 1, 5, 250);
      return [
        measure(0, 0, 1, 1200),
        measure(0, 1, 5, 320),
        measure(16600, 0, 5, 320),
        measure(52100, 1, 5, 320),
      ];
    });
    console.log(file);
    console.table(sample.map(({ snapshots, ...timing }) => timing));
    results.push(sample.map((entry) => entry.snapshots));
    await page.close();
  }
  if (prior) {
    assert.deepEqual(results[1], results[0]);
    console.log("16 complete race states matched");
  }
} finally {
  await browser.close();
}
