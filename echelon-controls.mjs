import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(85000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 350));
  });
  await page.addInitScript(() => {
    const next = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (fn) =>
      fn.name === "frame" ? ((window.ride = fn), 0) : next(fn);
    localStorage.setItem("breakaway-graphics", "performance");
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { race } = await import("./race.js");
    const { crosswind } = await import("./echelon-scenario.mjs");
    const r = crosswind(race, -1);
    r.time = 4900;
    for (let i = 0; i < 120; i++) r.tick(0.05);
    localStorage.setItem("breakaway-stage17-v1", r.checkpoint());
  });
  await page.reload();
  await page.tap("#continue");
  await page.waitForFunction(() => !!window.ride);
  const step = (ms) =>
    page.evaluate((ms) => {
      window.now = (window.now ?? performance.now()) + ms;
      window.ride(window.now);
    }, ms);
  const shot = async (label) => {
    await page.screenshot({
      path: "../scratch/echelon-" + label + ".jpg",
      quality: 97,
    });
    console.log(label);
  };
  await step(0);
  await step(120);
  assert.match(await page.innerText(".wind"), /Echelon/i);
  await shot("phone");
  await page.setViewportSize({ width: 1280, height: 740 });
  await step(180);
  await shot("desktop");
  await page.tap("[data-code=KeyW]");
  await step(120);
  assert.match(await page.innerText(".wind"), /Sit right/i);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
