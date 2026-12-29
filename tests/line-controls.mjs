import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "./browser.mjs";
const orig = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = orig;
const r = race();
for (const q of r.group) q.s += 3420;
const crosswind = process.argv.includes("--wind");
if (crosswind) {
  r.wind = -1;
  for (const q of r.group)
    Object.assign(q, { s: 14490 - 35 - q.id * 3, x: 0, v: 6.6 });
  r.p.s = 14490;
  r.group[8].s = 14492.85;
  // Leave a reachable draft after the brake pressure checks below.
  r.group[8].v = 5.5;
}
const key = "breakaway-stage17-v1";
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  page.setDefaultTimeout(80000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript(manualRaceFrames);
  await page.addInitScript(
    ([key, checkpoint]) => {
      localStorage.setItem(key, checkpoint);
    },
    [key, r.checkpoint()],
  );
  await page.addInitScript(() => localStorage.setItem("breakaway-touch", "buttons"));
  await page.goto("http://localhost:3000");
  await page.tap("#continue");
  await page.waitForSelector("#hud");
  // Advance exactly 250 ms per input. Wall time spent rendering or taking
  // screenshots must not change the gap to the wheel ahead.
  const resume = async () => {
    await page.tap("#resume");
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
  const cdp = await page.context().newCDPSession(page);
  const touch = async (type, ...touchPoints) => {
    const moved =
      type === "Move" &&
      (await page.evaluate(() => {
        window.moved = false;
        window.addEventListener("pointermove", () => (window.moved = true), {
          once: true,
        });
        return true;
      }));
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touch" + type,
      touchPoints,
    });
    if (moved)
      await page.waitForFunction(() => window.moved, null, { timeout: 10000 });
  };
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
  const point = (x, y, id = 1) => ({ x, y, id });
  const watts = async () =>
    Number((await page.locator("#meters").innerText()).match(/(\d+) W/)[1]);
  const initial = await watts();
  await touch("Start", point(70, 510));
  await touch("Move", point(72, 420));
  await step();
  assert((await watts()) > initial);
  assert.equal(await page.locator(".thumb-effort").innerText(), "↑");
  assert(!(await show()));
  const higher = await watts();
  await touch("Move", point(110, 600));
  await step();
  assert(await show());
  console.log(initial, higher, await watts());
  assert((await watts()) < higher);
  assert.equal(await page.locator(".thumb-effort").innerText(), "↓");
  await touch("Cancel");
  await touch("Start", point(70, 510));
  await touch("Move", point(72, 630));
  await step();
  const lever = page.locator(".thumb-brake");
  assert.equal(await lever.innerText(), "Brake 70%");
  const setBeforeBrake = await watts();
  await touch("Move", point(115, 612));
  await step();
  assert(await show());
  assert.equal(await lever.innerText(), "Brake 25%");
  await touch("Move", point(115, 650));
  await step();
  assert.equal(await lever.innerText(), "Brake 100%");
  assert.equal(await watts(), setBeforeBrake);
  assert.match(await page.locator("#speed").innerText(), /km\/h\s+0 W/);
  await touch("End");
  const held = await watts();
  await step();
  assert.equal(await watts(), held);
  await touch("Start", point(70, 510));
  await touch("Move", point(70, 420));
  await step();
  await touch("End");
  const beforeButton = await watts();
  const plus = await page.locator("[data-code=ArrowUp]").boundingBox();
  const power = point(plus.x + 15, plus.y + 10, 2);
  await touch("Start", point(70, 510));
  await touch("Move", point(74, 511));
  assert(!(await show()));
  await touch("Move", point(127, 510));
  assert(await show());
  await touch("Start", point(127, 510), power);
  await step();
  await step();
  assert(await show());
  // Button adds 10 W immediately and 360 W/s for two 250 ms frames.
  assert.equal(await watts(), Math.min(720, beforeButton + 190));
  assert.match(await page.locator("#meters").innerText(), /Set /);
  fs.mkdirSync("../scratch", { recursive: true });
  await checkGuide();
  if (crosswind) {
    assert(await page.locator("#line-guide em").isVisible());
    assert(await page.locator(".draft-scale").isVisible());
  }
  await page.screenshot({
    path: crosswind
      ? "../scratch/draft-phone.jpg"
      : "../scratch/line-phone.jpg",
    quality: 96,
  });
  console.log("Small touches ignored, effort and steering simultaneous");
  await touch("Cancel");
  assert(!(await show()));
  await step();
  await page.setViewportSize({ width: 844, height: 390 });
  await step();
  await touch("Start", point(200, 204));
  await touch("Move", point(120, 204));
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
  await touch("End");
  await page.selectOption("#touch-layout", "thumb");
  await resume();
  assert(!(await page.locator("#drive").isVisible()));
  assert(await page.locator("#actions").isVisible());
  assert.equal(
    await page.evaluate(() => localStorage.getItem("breakaway-touch")),
    "thumb",
  );
  const preSprint = await watts();
  await touch("Start", point(200, 204));
  await touch("Move", point(243, 133));
  await step();
  assert(await show());
  assert.equal(await page.locator(".thumb-effort").innerText(), "↑");
  await touch("Move", point(242, 68));
  await step();
  const meters = page.locator("#meters");
  assert.match(await meters.innerText(), /Sprint 720 W/);
  assert(await show());
  await touch("Move", point(170, 94));
  await step();
  assert.match(await meters.innerText(), /Sprint 720 W/);
  await touch("Move", point(200, 125));
  await step();
  assert.equal(await watts(), preSprint);
  await touch("End");
  await step();
  assert.equal(await watts(), preSprint);
  console.log("One-thumb sprint, steering reversal and pace recovery passed");
  await page.keyboard.press("Escape");
  await page.selectOption("#touch-layout", "buttons");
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
  await touch("Start", point(rear.x + 12, rear.y + 12));
  await touch("End");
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
