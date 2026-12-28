import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const [mode, width, height, deviceScaleFactor] of [
    ["performance", 390, 844, 2],
    ["high", 1280, 800, 1],
  ]) {
    if (process.argv[3] && mode !== process.argv[3]) continue;
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 1800));
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode);
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((el) => (el.hidden = true));
      window.shot = ([s, w]) => {
        const r = race();
        r.group.splice(7);
        r.group.forEach((q, i) => {
          q.s = s + i * 3.8;
          q.x = i === 0 ? -0.65 : 1.5 * Math.sin(i);
          q.v = 11;
        });
        r.weather = w;
        draw(r, 1, false);
        const c = document.querySelector("canvas");
        return [c.width, c.height];
      };
    }, mode);
    for (const pair of [
      [25570, 0],
      [3420, 0],
      [16000, 1],
      [61300, 2],
    ]) {
      await page.evaluate((p) => window.shot(p), pair);
      await page.waitForLoadState("networkidle");
      const size = await page.evaluate((p) => window.shot(p), pair);
      await page.screenshot({
        path:
          "../scratch/surface-" +
          (process.argv[2] || "current") +
          "-" +
          mode +
          "-" +
          pair[0] +
          ".jpg",
        quality: 96,
      });
      console.log(mode, pair, size);
      assert.deepEqual(errors, []);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
