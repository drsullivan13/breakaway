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
        body: "export async function create(){document.body.prepend(document.createElement('canvas'));return () => null;}",
      }),
    );
    await page.goto("http://localhost:3000/" + query);
    await page.tap("#start");
    await page.waitForSelector("#hud");
    await page.evaluate(() => {
      const start = performance.now();
      for (let i = 0; i <= 16; i++) window.ride(start + i * 250);
    });
    const cdp = await page.context().newCDPSession(page);
    const touch = (type, x, y = 510) =>
      cdp.send("Input.dispatchTouchEvent", {
        type: "touch" + type,
        touchPoints: x ? [{ x, y, id: 1 }] : [],
      });
    const menu = page.locator("dialog[open]");
    for (const x of [85, 215, 85]) {
      await touch("Start", 150);
      await page.evaluate(() => window.dispatchEvent(new Event("blur")));
      assert.equal(await menu.count(), 0);
      await touch("Move", x);
      await page.waitForSelector("#line-guide");
      await touch("End");
      await page.waitForSelector("#line-guide", { state: "hidden" });
      assert.equal(await menu.count(), 0);
    }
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
    await page.tap("#pause");
    await menu.waitFor();
    await page.tap("#resume");
    await menu.waitFor({ state: "hidden" });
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
