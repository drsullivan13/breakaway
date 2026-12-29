import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames, stickPoint } from "../helpers/browser.mjs";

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
        body: "export async function create(){return r => {window.sim = r}}",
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
    const touch = (type, ...touchPoints) =>
      cdp.send("Input.dispatchTouchEvent", {
        type: "touch" + type,
        touchPoints,
      });
    const sample = () =>
      page.evaluate(() => {
        window.ride((window.now += 83));
        const { steer, brake, sprinting, power } = window.sim;
        return { steer, brake, sprinting, power };
      });
    const point = await stickPoint(page);
    const move = async (x, y) => {
      await page.evaluate(() => {
        window.moved = false;
        addEventListener(
          "pointermove",
          () => {
            window.moved = true;
          },
          { once: true },
        );
      });
      await touch("Move", point(x, y));
      await page.waitForFunction(() => window.moved);
    };
    const menu = page.locator("dialog[open]");
    const initial = await sample();
    // Gestures elsewhere on the road no longer steer or adjust effort.
    await touch("Start", { x: 150, y: 510, id: 1 });
    await touch("Move", { x: 220, y: 360, id: 1 });
    await touch("End");
    assert.deepEqual(await sample(), initial);
    for (const end of ["End", "Cancel"]) {
      await page.evaluate(() => {
        window.sim.tuck = true;
      });
      await touch("Start", point());
      await page.evaluate(() => window.dispatchEvent(new Event("blur")));
      assert.equal(await menu.count(), 0);
      await move(1.05, -0.55);
      const push = await sample();
      assert(push.power > initial.power && !push.sprinting);
      await move(-1.05, -1);
      assert.deepEqual(await sample(), {
        ...initial,
        steer: -1,
        sprinting: true,
      });
      assert.equal(await page.evaluate(() => window.sim.tuck), false);
      await touch(end);
      assert.deepEqual(await sample(), initial);
    }
    // Drift during steering should leave effort alone. Ease off the
    // lever, then return to centre before making another pace adjustment.
    await touch("Start", point());
    for (const side of [-1, 1]) {
      await move(side * 1.05, side * 0.2);
      assert.deepEqual(await sample(), { ...initial, steer: side });
    }
    for (const [x, y, pressure] of [
      [0, 1.03, 1],
      [-1.1, 0.8, 0.5],
      [1.1, 0.5, 0],
      [0, 0, 0],
    ]) {
      await move(x, y);
      const state = await sample();
      assert.equal(state.steer, Math.sign(x));
      assert(Math.abs(state.brake - pressure) < 0.01);
      assert.equal(state.power, initial.power);
    }
    await move(0, 0.5);
    assert((await sample()).power < initial.power);
    await touch("End");
    // A quick release between frames applies once. Cancellation and
    // pause should discard an unsampled gesture.
    const steps = () =>
      page.evaluate(() => {
        const r = window.sim;
        const tick = r.tick;
        const samples = [];
        r.tick = (dt) => {
          samples.push([r.steer, r.brake]);
          tick(dt);
        };
        window.ride((window.now += 83));
        r.tick = tick;
        return samples;
      });
    for (const end of ["End", "Cancel", "Pause"]) {
      await touch("Start", point());
      await move(-1.1, 1.1);
      if (end === "Pause") {
        await page.keyboard.press("Escape");
        await menu.waitFor();
        await touch("End");
        await page.tap("#resume");
        await menu.waitFor({ state: "hidden" });
      } else await touch(end);
      const samples = await steps();
      assert(samples.length > 0);
      if (end === "End") assert.deepEqual(samples.shift(), [-1, 1]);
      for (const step of samples) assert.deepEqual(step, [0, 0]);
    }
    const button = await page.locator("#pause").boundingBox();
    await touch("Start", point());
    await touch("Move", { x: button.x + 20, y: button.y + 20, id: 1 });
    await touch("End");
    await page
      .locator("#pause")
      .dispatchEvent("click", { pointerType: "touch", detail: 1 });
    assert.equal(await menu.count(), 0);
    await touch("Start", point());
    await move(1.1, 1.1);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForSelector("#stick.held", { state: "hidden" });
    await touch("End");
    const rotated = await sample();
    assert(!rotated.steer && !rotated.brake && !rotated.sprinting);
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { value: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await menu.waitFor();
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      "Joystick, Pause, rotation and backgrounding passed",
      query || "stage",
    );
  }
} finally {
  await browser.close();
}
