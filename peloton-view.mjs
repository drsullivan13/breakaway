import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of ["performance", "high"]) {
    const page = await browser.newPage({
      viewport:
        mode === "high"
          ? { width: 1320, height: 810 }
          : { width: 960, height: 640 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 700));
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
      const r = race();
      for (const q of r.group) q.s += 3420;
      const draw = await create(mode, 3420);
      r.camera = "shoulder";
      draw(r, 1, false);
      window.shot = (steps) => {
        for (let i = 0; i < steps; i++) r.tick(0.05);
        draw(r, 1, false);
        return document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.98)
          .split(",")[1];
      };
    }, mode);
    await page.waitForLoadState("networkidle");
    for (const steps of [0, 16]) {
      const data = await page.evaluate((n) => window.shot(n), steps);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        "../scratch/rivals-" +
          mode +
          "-" +
          steps +
          (process.argv[2] ? "-old" : "") +
          ".jpg",
        Buffer.from(data, "base64"),
      );
      console.log(mode, steps);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
