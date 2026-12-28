import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of ["high", "performance"]) {
    const page = await browser.newPage({
      viewport: { width: 1056, height: 600 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 600));
    });
    if (process.argv[2])
      await page.route("**/engine.js", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(process.argv[2]),
        }),
      );
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode);
      const r = race();
      for (const q of r.group) q.s = -3 * q.id;
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((n) => (n.hidden = true));
      window.shot = (s, w) => {
        const d = s - r.p.s;
        for (const q of r.group) q.s += d;
        r.weather = w;
        draw(r, 1, false);
      };
    }, mode);
    for (const [s, w] of mode === "high"
      ? [
          [64977, 0],
          [14972, 0],
          [36680, 0],
          [22, 0],
          [64982, 2],
          [64991, 0],
        ]
      : [
          [64977, 0],
          [36680, 0],
          [14972, 1],
        ]) {
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.waitForLoadState("networkidle");
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.screenshot({
        path:
          "../scratch/col-" +
          (process.argv[2] ? "old-" : "") +
          mode +
          "-" +
          s +
          ".jpg",
        quality: 96,
      });
      assert.deepEqual(errors, []);
      console.log(mode, s);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
