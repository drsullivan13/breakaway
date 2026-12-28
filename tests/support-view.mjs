import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
import { launchBrowser } from "./browser.mjs";
import assert from "node:assert/strict";
const fetchOriginal = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = fetchOriginal;
const raceState = race();
for (const q of raceState.group) q.s += 3420;
const gel = process.argv.includes("--gel");
if (gel) raceState.gels = 1;
else raceState.bottles = 0;
raceState.action("KeyB");
const samples = [];
for (let i = 0; i < 3000 && !raceState.stats.deliveries; i++) {
  raceState.tick(0.05);
  const elapsed = raceState.support().mission?.elapsed;
  if (elapsed >= [0.65, 1.2, 1.95][samples.length] - 0.001)
    samples.push(JSON.parse(raceState.checkpoint()));
}
assert.equal(samples.length, 3);
assert.equal(raceState.stats.deliveries, 1);
fs.mkdirSync("../scratch", { recursive: true });
const b = await launchBrowser();
try {
  for (const mode of ["high", "performance"]) {
    const page = await b.newPage({
      viewport:
        mode === "high"
          ? { width: 1120, height: 700 }
          : { width: 390, height: 844 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 500));
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("../engine.js"),
        { race } = await import("../race.js");
      const draw = await create(mode);
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((n) => (n.hidden = true));
      window.renderSupport = (data) => {
        const r = race(data);
        r.camera = "chase";
        draw(r, 1, false);
      };
    }, mode);
    for (const [i, data] of samples.entries()) {
      if (mode === "performance" && i !== 1) continue;
      const display = () =>
        page.evaluate((data) => window.renderSupport(data), data);
      await display();
      if (i === 0 || mode === "performance") {
        await page.waitForLoadState("networkidle");
        await display();
      }
      await page.screenshot({
        path: (gel ? "../scratch/delivery-gel-" : "../scratch/delivery-") + mode + "-" + i + ".jpg",
        quality: 97,
      });
      assert.deepEqual(errors, []);
      console.log(mode, i);
    }
    await page.close();
  }
} finally {
  await b.close();
}
