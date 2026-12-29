import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "../helpers/browser.mjs";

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
    // A sideways sweep can arc up or down a little. Neither direction
    // should adjust power, even when held over several physics steps.
    const watts = () => page.evaluate(() => window.sim.power);
    const initial = await watts();
    // Cross the normal effort band over multiple frames. A deliberate
    // sprint should preserve the pace from before that same push.
    const sprint = () => page.evaluate(() => window.sim.sprinting);
    for (const end of ["End", "Cancel"]) {
      await page.evaluate(() => { window.sim.tuck = true; });
      await touch("Start", 150);
      await touch("Move", 215, 426);
      await page.waitForFunction(() => window.sim.pointerSteer === 1);
      await sample();
      assert((await watts()) > initial);
      assert.equal(await sprint(), false);
      await touch("Move", 85, 378);
      await page.waitForFunction(() => window.sim.pointerSteer === -1);
      assert.deepEqual(await sample(), [-1, 0, null]);
      assert.equal(await sprint(), true);
      assert.equal(await page.evaluate(() => window.sim.tuck), false);
      assert.equal(await watts(), initial);
      await touch(end);
      await page.waitForFunction(() => window.sim.pointerSteer === null);
      assert.deepEqual(await sample(), [0, 0, null]);
      assert.equal(await sprint(), false);
      assert.equal(await watts(), initial);
      assert.equal(await menu.count(), 0);
    }
    await touch("Start", 150);
    for (const side of [-1, 1]) {
      await touch("Move", 150 + side * 65, 510 + side * 26);
      await page.waitForFunction((s) => window.sim.pointerSteer === s, side);
      assert.deepEqual(await sample(), [side, 0, null]);
      assert.equal(await watts(), initial, "steering drift adjusted effort");
    }
    await touch("Move", 85, 642);
    await page.waitForFunction(() => window.sim.pointerSteer === -1);
    assert.deepEqual(await sample(), [-1, 1, null]);
    // Feather the brake, release through the effort zone and reapply
    // before returning to neutral. Steering remains live throughout.
    for (const [x, y, pressure] of [[215, 580, 0], [85, 612, 0.25], [215, 560, 0]]) {
      const side = Math.sign(x - 150);
      await touch("Move", x, y);
      await page.waitForFunction((s) => window.sim.pointerSteer === s, side);
      assert.deepEqual(await sample(), [side, pressure, null]);
      assert.equal(await watts(), initial, "releasing the brake lowered effort");
    }
    await touch("Move", 150, 510);
    await page.waitForFunction(() => window.sim.pointerSteer === 0);
    await touch("Move", 85, 580);
    await page.waitForFunction(() => window.sim.pointerSteer === -1);
    assert.deepEqual(await sample(), [-1, 0, null]);
    assert((await watts()) < initial, "neutral should restore effort control");
    await touch("End");
    await page.waitForSelector("#line-guide", { state: "hidden" });
    // A nearly vertical brake pull must not acquire steering. Once
    // the rider turns deliberately, small corrections still work.
    await touch("Start", 150);
    await touch("Move", 162, 642);
    await page.waitForFunction(() => {
      window.ride(window.now += 20);
      return window.sim.brake === 1;
    });
    assert.equal(await page.evaluate(() => window.sim.pointerSteer), null);
    assert.deepEqual(await sample(), [0, 1, null]);
    await touch("Move", 180, 642);
    await page.waitForSelector("#line-guide");
    assert((await sample())[0] > 0.3);
    await touch("Move", 162, 642);
    await page.waitForFunction(() => window.sim.pointerSteer < 0.1);
    assert((await sample())[0] > 0);
    await touch("End");
    await page.waitForSelector("#line-guide", { state: "hidden" });
    assert.deepEqual(await sample(), [0, 0, null]);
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
    // Landscape leaves open road below the old 132 px brake reach.
    // Exercise actual touch capture over the action row on the way down.
    await page.tap("#pause");
    await page.selectOption("#touch-layout", "thumb");
    await page.tap("#resume");
    await menu.waitFor({ state: "hidden" });
    for (const [width, height, room, half, full] of [
      [844, 390, 70, 44, 52],
      [568, 320, 104, 68, 80],
      [844, 390, 180, 112, 132],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForFunction((h) => innerHeight === h, height);
      const x = width / 2, y = height - room;
      const before = await watts();
      await touch("Start", x, y);
      for (const [side, pull, expected] of [
        [-1, 32, 0], [1, half, 0.5], [-1, full, 1], [1, 32, 0],
      ]) {
        await touch("Move", x + 80 * side, y + pull);
        await page.waitForFunction((s) => window.sim.pointerSteer === s, side);
        assert.deepEqual(await sample(), [side, expected, null], width + "px, pull " + pull);
      }
      await touch("End");
      await page.waitForFunction(() => window.sim.pointerSteer === null);
      assert.deepEqual(await sample(), [0, 0, null]);
      assert.equal(await watts(), before);
      assert.equal(await menu.count(), 0);
    }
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
