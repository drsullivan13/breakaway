import { mkdirSync } from "node:fs";
mkdirSync("../scratch", { recursive: true });
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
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
  page.setDefaultTimeout(12000);
  await page.goto("http://localhost:3000");
  await page.tap("#help");
  await page.tap("#resume");
  await page.tap("#start");
  await page.waitForSelector("#speed");
  const wheel = page.locator("[data-code=KeyW]");
  await wheel.tap();
  await page.waitForSelector("[data-code=KeyW][aria-pressed=true]");
  await page.screenshot({ path: "../scratch/phone-wheel.jpg" });
  await page.tap("[data-code=ArrowLeft]");
  await page.waitForSelector("[data-code=KeyW][aria-pressed=false]");
  await page.tap("[data-code=KeyT]");
  await page.waitForFunction(() =>
    document.querySelector("#speed").innerText.includes("220 W"),
  );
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
