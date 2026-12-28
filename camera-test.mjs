import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1120, height: 700 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 300));
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const draw = await create("high");
    document
      .querySelectorAll("body>*:not(canvas)")
      .forEach((el) => (el.hidden = true));
    window.positionAt = (camera, mode) => {
      const r = race();
      const solo = mode !== "bunch";
      if (solo) r.group.splice(1);
      for (let q of r.group) {
        q.s += mode === "bend" ? 64990 : 3420;
      }
      r.camera = camera;
      if (mode === "drink") {
        r.water = 0.4;
        r.action("KeyD");
        r.p.feed.elapsed = 2;
      } else if (mode === "gel") {
        r.food = 0.4;
        r.action("KeyF");
        r.p.feed.elapsed = 1.5;
      } else if (mode === "bend") r.p.v = 6;
      else if (mode === "attack") r.p.stand = 1;
      draw(r, 1);
    };
  });
  for (const [camera, mode] of [
    ["shoulder", "drink"],
    ["shoulder", "gel"],
    ["shoulder", "bunch"],
    ["pack", "bunch"],
    ["shoulder", "attack"],
    ["chase", "bend"],
  ]) {
    await page.evaluate(([c, m]) => window.positionAt(c, m), [camera, mode]);
    await page.screenshot({
      path: "../scratch/" + camera + "-" + mode + ".jpg",
      quality: 96,
    });
    console.log(camera, mode);
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
}
