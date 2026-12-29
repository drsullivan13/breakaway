import { restoreFetch } from "../../tools/node-stage.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { launchBrowser, trackErrors, manualRaceFrames } from "../helpers/browser.mjs";
const { race } = await import("../../src/race.js");
restoreFetch();
const r = race();
for (const q of r.group) q.s += 3420;
const crosswind = process.argv.includes("--wind");
if (crosswind) {
  r.wind = -1;
  for (const q of r.group)
    Object.assign(q, { s: 14490 - 35 - q.id * 3, x: 0, v: 6.6 });
  r.p.s = 14490;
  r.group[8].s = 14492.85;
  // Leave a reachable draft for the steering guide.
  r.group[8].v = 5.5;
}
const key = "breakaway-stage17-v1";
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: { width: 1024, height: 640 },
  });
  page.setDefaultTimeout(80000);
  const errors = trackErrors(page);
  await page.addInitScript(manualRaceFrames);
  await page.addInitScript(
    ([key, checkpoint]) => {
      localStorage.setItem(key, checkpoint);
    },
    [key, r.checkpoint()],
  );
  await page.goto("http://localhost:3000");
  await page.click("#continue");
  await page.waitForSelector("#hud");
  // Advance exactly 250 ms per input. Wall time spent rendering or taking
  // screenshots must not change the gap to the wheel ahead.
  const resume = async () => {
    await page.click("#resume");
    await page.evaluate(() => {
      window.testNow = Math.max(window.testNow, performance.now());
    });
  };
  const step = () =>
    page.evaluate(() => {
      window.testNow = (window.testNow ?? performance.now()) + 250;
      window.ride(window.testNow);
    });
  await step();
  const show = () => page.locator("#line-guide").isVisible();
  const checkGuide = async () => {
    const blocked = await page.evaluate(() => {
      const g = document.querySelector("#line-guide").getBoundingClientRect();
      return [
        ...document.querySelectorAll(
          "#top, #raceboard, .panel, #actions, #drive, #turn-guide",
        ),
      ]
        .filter((el) => {
          const b = el.getBoundingClientRect();
          return (
            b.width &&
            b.height &&
            b.left < g.right &&
            b.right > g.left &&
            b.top < g.bottom &&
            b.bottom > g.top
          );
        })
        .map((el) => el.id || el.className);
    });
    assert.deepEqual(blocked, []);
  };
  const lever = page.locator(".thumb-brake");
  // Desktop dragging still controls steering and brake pressure. Phone
  // input is covered by touch-pad-test, touch-pause-test and edge-steering.
  await page.mouse.move(480, 310);
  await page.mouse.down();
  await page.mouse.move(485, 310);
  assert(!(await show()));
  await page.mouse.move(540, 310);
  await step();
  assert(await show());
  await page.mouse.move(540, 358);
  await step();
  assert.equal(await lever.innerText(), "Brake 25%");
  await page.mouse.move(540, 430);
  await step();
  assert.equal(await lever.innerText(), "Brake 100%");
  await page.mouse.move(540, 310);
  await step();
  assert(!(await lever.isVisible()));
  fs.mkdirSync("../scratch", { recursive: true });
  await checkGuide();
  if (crosswind) {
    assert(await page.locator("#line-guide em").isVisible());
    assert(await page.locator(".draft-scale").isVisible());
  }
  await page.screenshot({
    path: crosswind
      ? "../scratch/draft-desktop.jpg"
      : "../scratch/line-desktop.jpg",
    quality: 96,
  });
  console.log("Small movements ignored, steering and braking passed");
  await page.mouse.up();
  assert(!(await show()));
  await step();
  await page.setViewportSize({ width: 844, height: 390 });
  await step();
  await page.mouse.move(200, 204);
  await page.mouse.down();
  await page.mouse.move(120, 204);
  await step();
  assert(await show());
  await checkGuide();
  const guide = await page.locator("#line-guide").boundingBox();
  assert(guide.x + guide.width < 380 || guide.x > 464);
  assert(guide.y + guide.height < 176 || guide.y > 232 || guide.x > 150);
  await page.screenshot({
    path: crosswind ? "../scratch/draft-wide.jpg" : "../scratch/line-wide.jpg",
    quality: 96,
  });
  await page.keyboard.press("Escape");
  assert(!(await show()));
  await page.mouse.up();
  await resume();
  assert(await page.locator("#drive").isVisible());
  await step();
  assert(!(await show()));
  await page.mouse.move(370, 192);
  await page.mouse.down();
  await page.mouse.move(450, 193);
  assert(await show());
  await page.mouse.up();
  assert(!(await show()));
  for (const [width, height] of [
    [320, 640],
    [568, 320],
    [1280, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await step();
    await page.mouse.move(width * 0.51, height * 0.53);
    await page.mouse.down();
    await page.mouse.move(width * 0.51 + 42, height * 0.53);
    assert(await show(), String(width));
    await checkGuide();
    await page.mouse.up();
    console.log(width, "guide clear");
  }
  await page.keyboard.down("x");
  await step();
  assert.equal(await lever.innerText(), "Brake 25%");
  await page.keyboard.down("Space");
  await step();
  assert.equal(await lever.innerText(), "Brake 100%");
  await page.keyboard.up("Space");
  await step();
  assert.equal(await lever.innerText(), "Brake 25%");
  await page.keyboard.up("x");
  await page.mouse.move(650, 380);
  await page.mouse.down();
  await page.mouse.move(650, 452);
  await step();
  assert.equal(await lever.innerText(), "Brake 50%");
  await page.mouse.up();
  await step();
  assert(!(await lever.isVisible()));
  console.log("Keyboard and mouse pressure passed");
  const rear = await page.locator("#rear").boundingBox();
  await page.keyboard.down("l");
  await page.mouse.click(rear.x + 12, rear.y + 12);
  await step();
  assert.equal(
    await page.locator("#rear").getAttribute("aria-pressed"),
    "true",
  );
  await page.keyboard.up("l");
  await step();
  assert.equal(
    await page.locator("#rear").getAttribute("aria-pressed"),
    "false",
  );
  assert.deepEqual(errors, []);
  console.log("Landscape, cancellation, pause, resume and mouse passed");
} finally {
  await browser.close();
}
