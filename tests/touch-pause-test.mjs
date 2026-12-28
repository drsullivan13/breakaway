import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "./browser.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  for (const query of ["?practice=descent", ""]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(manualRaceFrames);
    await page.route("**/engine.js", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: "export async function create(){document.body.prepend(document.createElement('canvas'));return r => { window.sim = r; return null; };}",
      }),
    );
    await page.goto("http://localhost:3000/" + query);
    await page.tap("#start");
    await page.waitForSelector("#hud");
    await page.evaluate(() => {
      const start = performance.now();
      for (let i = 0; i <= 16; i++) window.ride(start + i * 250);
      window.now = start + 4000;
    });
    const cdp = await page.context().newCDPSession(page);
    const touch = (type, x, y = 510) =>
      cdp.send("Input.dispatchTouchEvent", {
        type: "touch" + type,
        touchPoints: x ? [{ x, y, id: 1 }] : [],
      });
    const sample = () => page.evaluate(() => {
      window.ride(window.now += 20);
      return [window.sim.steer, window.sim.brake, window.sim.lineTarget];
    });
    const menu = page.locator("dialog[open]");
    for (const x of [85, 215, 85]) {
      await touch("Start", 150);
      await page.evaluate(() => window.dispatchEvent(new Event("blur")));
      assert.equal(await menu.count(), 0);
      await touch("Move", x);
      await page.waitForSelector("#line-guide");
      assert.deepEqual(await sample(), [Math.sign(x - 150), 0, null]);
      await touch("Move", 180, 642);
      await page.waitForFunction(() => window.sim.pointerSteer > 0 && window.sim.pointerSteer < 1);
      const [partial, brake] = await sample();
      assert(partial > 0.3 && partial < 0.4);
      assert.equal(brake, 1);
      await touch("Move", 150, 642);
      await page.waitForFunction(() => window.sim.pointerSteer === 0);
      assert.deepEqual(await sample(), [0, 1, null]);
      await touch("End");
      await page.waitForSelector("#line-guide", { state: "hidden" });
      assert.deepEqual(await sample(), [0, 0, null]);
      assert.equal(await menu.count(), 0);
    }
    // At 12 Hz a short diagonal drag can fit between two frames.
    // Inspect each physics step, since the released controls must be
    // neutral again by the time the next frame is drawn.
    const steps = () => page.evaluate(() => {
      const r = window.sim;
      const tick = r.tick;
      const samples = [];
      r.tick = (dt) => {
        samples.push([r.pointerSteer, r.steer, r.brake, r.power]);
        tick(dt);
      };
      const before = r.power;
      window.ride(window.now += 83);
      r.tick = tick;
      return { samples, before };
    });
    const flick = async (x, y, end = "End") => {
      await touch("Start", 150);
      await touch("Move", x, y);
      await page.waitForSelector("#line-guide");
      await touch(end);
      await page.waitForSelector("#line-guide", { state: "hidden" });
    };
    await flick(85, 622);
    const pull = await steps();
    assert.equal(pull.samples.length, 4);
    assert.deepEqual(pull.samples[0], [-1, -1, 0.5, pull.before]);
    for (const step of pull.samples.slice(1))
      assert.deepEqual(step, [null, 0, 0, pull.before]);
    await flick(180, 420);
    const push = await steps();
    const [axis, steer, brake, power] = push.samples[0];
    assert(axis > 0.3 && axis < 0.4 && steer === axis);
    assert.equal(brake, 0);
    assert.equal(power, push.before + 10);
    await flick(215, 642, "Cancel");
    const cancelled = await steps();
    for (const step of cancelled.samples)
      assert.deepEqual(step, [null, 0, 0, cancelled.before]);
    const button = await page.locator("#pause").boundingBox();
    await touch("Start", 150);
    await touch("Move", button.x + 20, button.y + 20);
    await touch("End");
    assert.equal(await menu.count(), 0);
    // A delayed compatibility click from the swipe is not a new tap.
    await page.locator("#pause").dispatchEvent("click", {
      pointerType: "touch",
      detail: 1,
    });
    assert.equal(await menu.count(), 0);
    await flick(215, 642);
    await page.tap("#pause");
    await menu.waitFor();
    await page.tap("#resume");
    await menu.waitFor({ state: "hidden" });
    const resumed = await steps();
    assert(resumed.samples.length);
    for (const step of resumed.samples)
      assert.deepEqual(step, [null, 0, 0, resumed.before]);
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { value: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await menu.waitFor();
    assert.deepEqual(errors, []);
    await page.close();
    console.log("Thumb steering, Pause and backgrounding passed", query || "stage");
  }
} finally {
  await browser.close();
}
