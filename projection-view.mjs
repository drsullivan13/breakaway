import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";

const prior = process.argv[2];
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  fs.mkdirSync("../scratch", { recursive: true });
  for (const mode of ["performance", "high"]) {
    const page = await b.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1.5,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 500));
    });
    if (prior)
      await page.route("**/engine.js", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(prior),
        }),
      );
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const r = race(),
        s = 61300,
        draw = await create(mode, s);
      const slots = [
        [0, 0],
        [-1.25, 1.37],
        [-1.17, -1.38],
        [2.76, 0.95],
        [4.02, -1.03],
        [5.4, 0.45],
        [6.4, -0.77],
        [8.8, 0.84],
        [9.2, -0.67],
        [12, 0],
      ];
      r.group.splice(slots.length);
      window.shot = (cam) => {
        r.camera = cam === "rear" ? "chase" : cam;
        r.rear = cam === "rear";
        for (let i = 0; i < slots.length; i++) {
          const q = r.group[i];
          q.s = s + slots[i][0] * (r.rear ? -1 : 1);
          q.x = slots[i][1];
          q.team = i * 2;
          q.v = 6;
          q.phase = 0.6 + i * 1.7;
        }
        draw(r, 1, false);
        return document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.97)
          .split(",")[1];
      };
      shot("chase");
    }, mode);
    await page.waitForLoadState("networkidle");
    for (const cam of ["chase", "shoulder", "rear", "pack"]) {
      if (cam === "pack")
        await page.setViewportSize({ width: 880, height: 500 });
      const data = await page.evaluate((c) => shot(c), cam);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        "../scratch/projection-" +
          mode +
          "-" +
          cam +
          (prior ? "-old" : "") +
          ".jpg",
        Buffer.from(data, "base64"),
      );
      console.log(mode, cam);
    }
    await page.close();
  }
} finally {
  await b.close();
}
