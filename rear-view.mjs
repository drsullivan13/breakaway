import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of ["high", "performance"]) {
    const page = await browser.newPage({
      viewport:
        mode === "high"
          ? { width: 1080, height: 660 }
          : { width: 390, height: 844 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 350));
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const r = race(),
        draw = await create(mode, 3420);
      for (const q of r.group) q.s += 3420;
      r.camera = "shoulder";
      for (const n of document.querySelectorAll("body>*:not(canvas)"))
        n.hidden = true;
      window.turn = (rear) => {
        r.rear = rear;
        draw(r, 1, false);
      };
      turn(false);
    }, mode);
    await page.waitForLoadState("networkidle");
    for (const rear of [true, false]) {
      await page.evaluate((rear) => turn(rear), rear);
      await page.screenshot({
        path: "../scratch/look-" + mode + "-" + rear + ".jpg",
        quality: 97,
      });
      assert.deepEqual(errors, []);
      console.log(mode, rear);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
