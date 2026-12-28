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
  page.setDefaultTimeout(120000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.goto("http://localhost:3000");
  await page.tap("#help");
  await page.selectOption("#wind", "1");
  await page.tap("#resume");
  await page.tap("#start");
  await page.waitForSelector(".wind");
  const key = "breakaway-stage17-v1";
  await page.tap("#pause");
  assert.equal(await page.inputValue("#wind"), "1");
  await page.selectOption("#wind", "-1");
  assert.equal(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)).inventory.wind,
      key,
    ),
    -1,
  );
  await page.tap("#quit");
  await page.waitForSelector("#continue");
  await page.evaluate(async (key) => {
    const { race } = await import("./race.js");
    const r = race(JSON.parse(localStorage.getItem(key)));
    for (const q of r.group)
      Object.assign(q, { s: 13800 - q.id * 3, x: 0, v: 6.6 });
    const line = [8, 9, 10, 11, 0];
    r.countdown = 0;
    for (const [i, id] of line.entries())
      r.group.find((q) => q.id === id).s = 14400 + (4 - i) * 2.85;
    r.power = 420;
    r.followId = 11;
    for (let i = 0; i < 110; i++) r.tick(0.05);
    localStorage.setItem(key, r.checkpoint());
  }, key);
  await page.reload();
  await page.tap("#continue");
  await page.waitForFunction(
    () =>
      document
        .querySelector(".wind")
        ?.textContent.match(/Sit right|Sheltered|Echelon/) &&
      parseFloat(document.querySelector(".wind svg").style.transform.slice(7)) >
        0,
  );
  await page.screenshot({ path: "../scratch/wind-phone.jpg", quality: 97 });
  await page.tap("#pause");
  assert.equal(await page.inputValue("#wind"), "-1");
  await page.selectOption("#wind", "1");
  await page.tap("#resume");
  await page.waitForFunction(
    () =>
      document
        .querySelector(".wind")
        ?.textContent.match(/Sit left|Sheltered|Echelon/) &&
      parseFloat(document.querySelector(".wind svg").style.transform.slice(7)) <
        0,
  );
  await page.setViewportSize({ width: 844, height: 390 });
  await page.screenshot({ path: "../scratch/wind-landscape.jpg", quality: 96 });
  await page.keyboard.press("Escape");
  await page.selectOption("#wind", "0");
  await page.tap("#resume");
  await page.waitForSelector(".wind", { state: "detached" });
  assert.deepEqual(errors, []);
  console.log(
    "Wind selection, start, resume, wind reversal and calm HUD passed",
  );
} finally {
  await browser.close();
}
