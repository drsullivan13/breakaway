import fs from "node:fs";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
fs.mkdirSync("../scratch", { recursive: true });
try {
  for (const mode of ["performance", "high"]) {
    const errors = [];
    const page = await browser.newPage({
      viewport:
        mode === "high"
          ? { width: 1200, height: 720 }
          : { width: 844, height: 390 },
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 700));
    });
    await page.goto("http://localhost:3000");
    const angle = await page.evaluate(async (mode) => {
      const { race, rollBend } = await import("./race.js"),
        { descentPractice } = await import("./descent-practice.js"),
        { create } = await import("./engine.js");
      const r = descentPractice(race());
      r.weather = mode === "performance" ? 1 : 0;
      r.camera = "track";
      for (let i = 0; i < 1200 && r.p.s < 16737; i++) r.tick(0.025);
      const p = r.p;
      const draw = await create(mode, p.s);
      window.shot = () => {
        draw(r, 1, false);
        return document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.97)
          .split(",")[1];
      };
      draw(r, 1, false);
      return Math.atan(
        1.02 *
          (rollBend(p.s, p.x, p.v, p.id) +
            (p.bank * 9.81) / Math.max(12, p.v * p.v)),
      );
    }, mode);
    await page.waitForLoadState("networkidle");
    const frame = await page.evaluate(() => window.shot());
    assert.deepEqual(errors, []);
    console.log(mode, (angle * 180) / Math.PI);
    assert(Math.abs(angle) > 0.02);
    fs.writeFileSync(
      "../scratch/steering-" + mode + ".jpg",
      Buffer.from(frame, "base64"),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
