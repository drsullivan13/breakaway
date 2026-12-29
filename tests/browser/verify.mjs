import { mkdirSync } from "node:fs";
mkdirSync("../scratch", { recursive: true });
import { launchBrowser, stickPoint } from "../helpers/browser.mjs";
import assert from "node:assert/strict";
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.setDefaultTimeout(60000);
  await page.goto("http://localhost:3000");
  await page.evaluate(() => localStorage.setItem("breakaway-touch", "buttons"));
  await page.reload();
  await page.tap("#start");
  await page.waitForSelector("#speed");
  const wheel = page.locator("[data-code=KeyW]");
  await page.tap("#pad-menu");
  await wheel.tap();
  await page.waitForSelector("[data-code=KeyW][aria-pressed=true]", {
    state: "attached",
  });
  await page.screenshot({ path: "../scratch/phone-wheel.jpg" });
  const point = await stickPoint(page);
  const left = point(-0.6);
  await page.touchscreen.tap(left.x, left.y);
  await page.waitForSelector("[data-code=KeyW][aria-pressed=false]", {
    state: "attached",
  });
  await page.tap("[data-code=KeyT]");
  await page.waitForFunction(() =>
    document.querySelector("#speed").innerText.includes("220 W"),
  );
  await page.tap("#pad-menu");
  await page.tap("#rate");
  await page.tap("[data-code=KeyR]");
  await page.waitForFunction(
    () => document.querySelector("#notice").textContent.length > 0,
  );
  await page.screenshot({ path: "../scratch/phoneplay.jpg" });
  await page.tap("#pause");
  await page.tap("summary");
  await page.waitForSelector("details[open]");
  assert.match(await page.innerText("details"), /Average power/);
  assert.match(await page.innerText("details"), /FPS/);
  await page.tap("summary");
  await page.selectOption("#camera", "shoulder");
  await page.tap("#quit");
  await page.tap("#continue");
  await page.waitForSelector("#speed");
  await page.waitForFunction(() =>
    document.querySelector("#speed").innerText.includes("220 W"),
  );
  assert.equal(await page.inputValue("#camera"), "shoulder");
  assert(await page.isVisible("#stick"));
  assert.equal(await page.locator("#bottom button").count(), 0);
  await page.screenshot({ path: "../scratch/shoulder-phone.jpg" });
  await page.keyboard.press("c");
  assert.equal(await page.inputValue("#camera"), "pack");
  await page.setViewportSize({ width: 844, height: 390 });
  await page.screenshot({ path: "../scratch/horizontal.jpg" });
  await page.keyboard.press("Escape");
  await page.waitForSelector("dialog[open]");
  console.log(errors);
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
