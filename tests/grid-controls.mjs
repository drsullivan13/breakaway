import { launchBrowser } from "./browser.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await launchBrowser();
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
  const surveyRequests = new Set();
  page.on("request", (request) => {
    const tile = new URL(request.url()).pathname.match(
      /^\/compact\/(ridges|valley)\//,
    );
    if (tile) surveyRequests.add(tile[1]);
  });
  await page.goto("http://localhost:3000");
  await page.tap("#start");
  await page.waitForSelector("#start-signal");
  const step = (ms) =>
    page.evaluate((ms) => {
      window.now = (window.now ?? performance.now()) + ms;
      window.ride(window.now);
    }, ms);
  const shot = async (label) => {
    await page.screenshot({
      path: "../scratch/grid-" + label + ".jpg",
      quality: 97,
    });
    console.log(label);
  };
  const saved = () =>
    page.evaluate(() =>
      JSON.parse(localStorage.getItem("breakaway-stage17-v1")),
    );
  await step(0);
  await page.tap("[data-code=ArrowUp]");
  await step(310);
  assert.match(await page.innerText("#numbers"), /10\/176/);
  await shot("phone");
  assert.equal(surveyRequests.size, 0);
  await page.tap("#pause");
  assert.doesNotMatch(await page.textContent("#info details"), /Rendering/);
  const first = await saved();
  assert.equal(first.elapsed, 0);
  assert.equal(first.effort, 320);
  assert(first.inventory.countdown > 0);
  const aspect = () =>
    page.locator("canvas[data-quality]").evaluate((el) => el.width / el.height);
  const before = await aspect();
  assert(before < 1);
  await page.setViewportSize({ width: 1280, height: 740 });
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => resolve())),
  );
  assert.equal(await aspect(), before);
  await page.tap("#resume");
  await page.evaluate(() => (window.now = performance.now()));
  await step(0);
  assert(Math.abs((await aspect()) - 1280 / 740) < 0.01);
  await shot("wide");
  for (let n = 0; n < 3; n++) await step(900);
  assert.equal(await page.innerText("#start-signal strong"), "GO");
  await step(240);
  await page.tap("#pause");
  assert.deepEqual(surveyRequests, new Set(["ridges", "valley"]));
  assert.match(await page.textContent("#info details"), /Last frame4\.2 FPS/);
  const moving = await saved();
  assert(moving.elapsed > 0 && moving.riders.find((q) => q.id === 0).v > 0);
  await page.tap("#quit");
  await page.waitForSelector("#continue");
  await page.tap("#help");
  await page.selectOption("#start-mode", "rolling");
  await page.tap("#resume");
  await page.tap("#start");
  await page.waitForSelector("#hud");
  assert(await page.isHidden("#start-signal"));
  const rolling = await saved();
  assert.equal(rolling.inventory.grid, false);
  assert.equal(rolling.riders[0].v, 7);
  assert.deepEqual(errors, []);
  console.log("Countdown, effort, pause, resume, departure, rolling passed");
} finally {
  await browser.close();
}
