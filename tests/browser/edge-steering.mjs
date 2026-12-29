import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames, stickPoint } from "../helpers/browser.mjs";

// The rim should be reachable on every screen. Crossing it must neither
// move the cap out of the ring nor lose the steering pointer.
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage({ hasTouch: true, isMobile: true });
  await page.addInitScript(manualRaceFrames);
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: "export async function create(){return r => {window.sim=r}}",
    }),
  );
  const session = await page.context().newCDPSession(page);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("http://localhost:3000/?practice=descent");
  await page.tap("#start");
  await page.waitForSelector("#hud");
  await page.evaluate(() => {
    let now = performance.now();
    for (let i = 0; i < 17; i++) window.ride((now += 250));
  });
  const steering = () => page.evaluate(() => window.sim.pointerSteer);
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [844, 390],
    [568, 320],
  ]) {
    await page.setViewportSize({ width, height });
    const point = await stickPoint(page);
    const send = (type, ...touchPoints) =>
      session.send("Input.dispatchTouchEvent", {
        type: "touch" + type,
        touchPoints,
      });
    for (const side of [-1, 1]) {
      await send("Start", point());
      for (const dx of [0.3, 0.6, 1.02, 1.7, 0, -1.02]) {
        const prev = await steering();
        await send("Move", point(dx * side));
        await page.waitForFunction(
          ({ x, y }) => {
            const r = document
              .querySelector("#stick i")
              .getBoundingClientRect();
            return (
              Math.abs(r.left + r.width / 2 - x) < 1 &&
              Math.abs(r.top + r.height / 2 - y) < 1
            );
          },
          point(Math.sign(dx) * Math.min(1, Math.abs(dx)) * side),
        );
        const value = await steering();
        if (dx === 0) assert.equal(Math.abs(value), 0);
        else if (Math.abs(dx) >= 1) assert.equal(value, side * Math.sign(dx));
        else assert(value * side > Math.abs(prev) && value * side < 1);
      }
      await send("End");
      assert.equal(await steering(), null);
    }
    console.log(width, height, "steering to both edges passed");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
