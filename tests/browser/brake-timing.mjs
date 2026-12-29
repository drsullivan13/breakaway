import { launchBrowser, manualRaceFrames, stickPoint } from "../helpers/browser.mjs";
import assert from "node:assert/strict";

// Feed real pointer capture and keyboard handlers the same timestamps.
// No animation frame occurs between starting and releasing the brake.
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
  });
  await page.addInitScript(manualRaceFrames);
  await page.route("**/engine.js", route => route.fulfill({
    contentType: "text/javascript",
    body: "export async function create(){return r => {window.sim = r; return null}}",
  }));
  const cdp = await page.context().newCDPSession(page);
  for (const input of ["Space", "touch", "mixed"]) {
    await page.goto("http://localhost:3000/?practice=descent");
    await page.tap("#start");
    await page.waitForSelector("#hud");
    await page.evaluate(() => {
      window.now = performance.now();
      for (let i = 0; i <= 16; i++) window.ride(window.now += 250);
      const tick = window.sim.tick;
      window.steps = 0;
      window.sim.tick = dt => {
        window.steps++;
        tick(dt);
      };
      for (const type of ["keydown", "keyup", "pointermove", "pointerup"]) {
        window.addEventListener(type, event => {
          Object.defineProperty(event, "timeStamp", { value: window.now + window.offset });
          window.seen = event.type;
        }, true);
      }
    });
    async function stamp(offset) {
      await page.evaluate(t => { window.offset = t; window.seen = ""; }, offset);
    }
    if (input !== "Space") {
      const point = await stickPoint(page);
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart", touchPoints: [point()],
      });
      await stamp(23);
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove", touchPoints: [point(0, 1.1)],
      });
      await page.waitForFunction(() => window.seen === "pointermove");
    }
    if (input !== "touch") {
      await stamp(input === "mixed" ? 43 : 23);
      await page.keyboard.down("Space");
    }
    if (input !== "Space") {
      await stamp(input === "mixed" ? 63 : 83);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForFunction(() => window.seen === "pointerup");
    }
    if (input !== "touch") {
      await stamp(83);
      await page.keyboard.up("Space");
    }
    const result = await page.evaluate(() => {
      window.ride(window.now += 125);
      return { steps: window.steps, lever: window.sim.p.lever, brake: window.sim.brake };
    });
    console.log(input, result);
    assert.equal(result.steps, 6);
    assert.equal(result.brake, 0);
    assert(Math.abs(result.lever - (1 - Math.exp(-60 / 70)) * Math.exp(-42 / 50)) < 1e-8);
  }
} finally {
  await browser.close();
}
