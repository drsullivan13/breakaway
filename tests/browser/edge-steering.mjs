import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "../helpers/browser.mjs";

// Exercise the real HUD, gesture capture and race input on both sides.
// Leave rendering out so event delivery is independent of GPU speed.
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage({ hasTouch: true, isMobile: true });
  await page.addInitScript(manualRaceFrames);
  await page.route("**/engine.js", (route) => route.fulfill({
    contentType: "text/javascript",
    body: "export async function create(){return r => {window.sim=r}}",
  }));
  const session = await page.context().newCDPSession(page);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const [width, height] of [[390, 844], [844, 390]]) {
    await page.setViewportSize({ width, height });
    await page.goto("http://localhost:3000/?practice=descent");
    await page.tap("#start");
    await page.waitForSelector("#hud");
    await page.evaluate(() => {
      let now = performance.now();
      for (let i = 0; i < 17; i++) window.ride(now += 250);
    });
    const steering = () => page.evaluate(() => window.sim.pointerSteer);
    for (const [side, room] of [[-1, 45], [1, 45], [-1, 40], [1, 40]]) {
      const x = side < 0 ? room : width - room;
      const y = await page.evaluate(x => {
        const hud = document.querySelector("#hud");
        for (let y = Math.round(innerHeight * 0.65); y > 75; y -= 8) {
          if (document.elementFromPoint(x, y) === hud) return y;
        }
      }, x);
      assert(y, "no open road beside the HUD");
      const send = async (type, dx) => {
        if (type === "touchMove") await page.evaluate(() => {
          window.moved = false;
          addEventListener("pointermove", () => { window.moved = true; }, { once: true });
        });
        await session.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: dx == null ? [] : [{ x: x + side * dx, y, id: 1 }],
        });
        if (type === "touchMove") await page.waitForFunction(() => window.moved, null, { timeout: 5000 });
      };
      await send("touchStart", 0);
      await send("touchMove", room - 12);
      assert.equal(await steering(), side);
      await send("touchMove", 22);
      const partial = await steering();
      assert(partial * side > 0 && Math.abs(partial) < 1);
      await send("touchMove", 14);
      const fine = await steering();
      assert(fine * side > 0 && Math.abs(fine) < 0.12);
      assert(Math.abs(fine) < Math.abs(partial));
      await send("touchMove", 0);
      assert.equal(Math.abs(await steering()), 0);
      await send("touchMove", -14);
      assert.equal(await steering(), -fine);
      await send("touchMove", -33);
      assert(Math.abs(await steering()) < 0.5);
      await send("touchMove", -72);
      assert.equal(await steering(), -side);
      await send("touchEnd");
      assert.equal(await steering(), null);
      console.log({ width, side, room, fine, partial });
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
