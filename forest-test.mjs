import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
fs.mkdirSync("../scratch", { recursive: true });
try {
  for (const mode of ["performance", "high"]) {
    const page = await browser.newPage({
      viewport: { width: 1024, height: 640 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("shade unavailable"))
        errors.push(m.text().slice(0, 1200));
    });
    if (process.argv[2])
      await page.route("**/engine.js", (route) =>
        route.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(process.argv[2], "utf8"),
        }),
      );
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode);
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((el) => (el.hidden = true));
      window.forestShot = ([s, w]) => {
        const r = race();
        r.group.splice(1);
        r.p.s = s;
        r.p.x = -0.42;
        r.weather = w;
        draw(r, 1, false);
      };
    }, mode);
    for (const [s, w] of [
      [3435, 0],
      [7000, 0],
      [31000, 0],
      [3435, 1],
      [3435, 2],
      [61000, 0],
    ]) {
      const show = () =>
        page.evaluate((args) => window.forestShot(args), [s, w]);
      await show();
      await page.waitForLoadState("networkidle");
      await show();
      await page.screenshot({
        path:
          "../scratch/" +
          (process.argv[2] ? "prior-" : "") +
          "woods-" +
          mode +
          "-" +
          s +
          "-" +
          w +
          ".jpg",
        quality: 95,
      });
      assert.deepEqual(errors, []);
      console.log(mode, s, w);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
