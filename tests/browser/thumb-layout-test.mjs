import { launchBrowser } from "../helpers/browser.mjs";
import assert from "node:assert/strict";

const browser = await launchBrowser({ webgl: false });
try {
  for (const [width, height, touch, saved, mobile] of [
    [390, 844, true, "buttons", true],
    [844, 390, true, "thumb", true],
    [1024, 768, true, "both", true],
    [393, 710, false, "buttons", true],
    [932, 430, false, "buttons", true],
    [1280, 800, false, "pad", false],
  ]) {
    const page = await browser.newPage({
      hasTouch: touch,
      isMobile: touch,
      viewport: { width, height },
    });
    await page.addInitScript(
      (layout) => localStorage.setItem("breakaway-touch", layout),
      saved,
    );
    await page.goto("http://localhost:3000/");
    await page.click("#help");
    assert.equal(await page.locator("#touchmode, #touch-layout").count(), 0);
    assert.equal(await page.isVisible(".pad-help"), mobile);
    // Inspect the actual controls before loading the WebGL scene.
    await page.click("#resume");
    await page.evaluate(() => {
      document.querySelector("#hud").hidden = false;
    });
    for (const size of [
      { width, height },
      { width: height, height: width },
    ]) {
      await page.setViewportSize(size);
      assert.equal(await page.isVisible("#stick"), mobile);
      assert.equal(await page.isVisible("#drive"), !mobile);
      assert.equal(await page.isVisible("#actions"), !mobile);
      assert.equal(
        await page.locator("#pad-keys button:visible").count(),
        mobile ? 3 : 0,
      );
      if (mobile) assert.equal(await page.locator("#bottom button").count(), 0);
    }
    await page.close();
  }
  console.log("Phone, tablet, rotation, legacy preferences and desktop passed");
} finally {
  await browser.close();
}
