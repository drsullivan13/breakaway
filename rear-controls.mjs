import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 350));
  });
  await page.goto("http://localhost:3000");
  await page.tap("#start");
  await page.waitForSelector("#speed");
  const check = async (active) =>
    page.waitForSelector('#rear[aria-pressed="' + active + '"]');
  const cdp = await page.context().newCDPSession(page);
  const b = await page.locator("#rear").boundingBox();
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: b.x + 15, y: b.y + 15 }],
  });
  await check(true);
  await page.screenshot({ path: "../scratch/look-touch.jpg", quality: 96 });
  assert(await page.isHidden("#attribution"));
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchCancel",
    touchPoints: [],
  });
  await check(false);
  await page.waitForSelector("#attribution");
  console.log("Touch hold, cancellation and panorama restoration passed");
  await page.setViewportSize({ width: 320, height: 700 });
  await page.keyboard.down("l");
  await check(true);
  await page.screenshot({ path: "../scratch/look-small.jpg", quality: 96 });
  assert(
    await page.evaluate(() => {
      const m = document.querySelector("#meters");
      return (
        m.getBoundingClientRect().right <= innerWidth && m.offsetHeight < 40
      );
    }),
  );
  assert((await page.locator("#pause").boundingBox()).x <= 280);
  await page.keyboard.up("l");
  await check(false);
  await page.keyboard.down("l");
  await check(true);
  await page.tap("#pause");
  await page.keyboard.up("l");
  await page.tap("#resume");
  await check(false);
  assert.deepEqual(errors, []);
  console.log("Keyboard, narrow layout and pause passed");
} finally {
  await browser.close();
}
