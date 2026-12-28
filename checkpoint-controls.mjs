import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const url = "http://localhost:3000",
  key = "breakaway-stage17-v1";
try {
  const context = await browser.newContext({
    viewport: { width: 1152, height: 720 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(120000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 400));
  });
  await page.addInitScript((key) => {
    localStorage.setItem("breakaway-graphics", "performance");
    const next = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (fn) =>
      fn.name === "frame" ? ((window.ride = fn), 0) : next(fn);
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (k === key && window.testStorageFull)
        throw new DOMException("Full", "QuotaExceededError");
      return write.call(this, k, v);
    };
    window.testStorageFull = false;
  }, key);
  await page.goto(url);
  await page.click("#start");
  await page.waitForSelector("#start-signal");
  const snapshot = () => page.evaluate((k) => localStorage.getItem(k), key);
  const before = await snapshot();
  const power = JSON.parse(before).effort;
  await page.keyboard.press("ArrowUp");
  await page.evaluate(() => (window.testStorageFull = true));
  await page.keyboard.press("Escape");
  await page.waitForSelector("#save-warning");
  assert.equal(await snapshot(), before);
  await page.click("#quit");
  assert(await page.isVisible("#resume"));
  assert.equal(await snapshot(), before);
  await page.click("#resume");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Escape");
  await page.evaluate(() => (window.testStorageFull = false));
  await page.click("#quit");
  await page.waitForSelector("#continue");
  const saved = JSON.parse(await snapshot());
  assert.equal(saved.effort, power + 20);
  console.log("Blocked save kept the ride open. Retry saved both inputs.");
  await page.click("#continue");
  await page.waitForSelector("#start-signal");
  await page.keyboard.press("Escape");
  assert.equal(JSON.parse(await snapshot()).effort, power + 20);
  assert(await page.isHidden("#save-warning"));
  const second = await page.context().newPage();
  await second.goto(url);
  saved.effort = 390;
  const changed = JSON.stringify(saved);
  await second.evaluate(([k, v]) => localStorage.setItem(k, v), [key, changed]);
  await page.bringToFront();
  await page.click("#quit");
  assert.match(await page.innerText("#save-warning"), /another tab/);
  assert.equal(await snapshot(), changed);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  assert.equal(await snapshot(), changed);
  await page.click("#discard");
  await page.waitForSelector("#continue");
  assert.equal(await snapshot(), changed);
  assert.deepEqual(errors, []);
  console.log("Continue, stale tab, pagehide and unsaved exit passed");
} finally {
  await browser.close();
}
