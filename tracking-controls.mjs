import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mobile of [true, false]) {
    const page = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1080, height: 675 },
      hasTouch: true,
      isMobile: mobile,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 300));
    });
    page.setDefaultTimeout(120000);
    await page.goto("http://localhost:3000/?practice=finish&camera=track");
    await page.waitForSelector("#start:enabled");
    assert.equal(await page.inputValue("#camera"), "track");
    assert.equal(
      await page.evaluate(() => localStorage.getItem("breakaway-camera")),
      null,
    );
    await page.tap("#start");
    await page.waitForFunction(() =>
      document.querySelector("#numbers").innerText.includes("m left"),
    );
    await page.screenshot({
      path: "../scratch/tracking-" + (mobile ? "phone" : "desktop") + ".jpg",
      quality: 95,
    });
    await page.keyboard.press("c");
    assert.equal(await page.inputValue("#camera"), "chase");
    await page.tap("#pause");
    await page.selectOption("#camera", "track");
    await page.tap("#resume");
    await page.keyboard.down("l");
    await page.waitForFunction(
      () =>
        document.querySelector("#rear").getAttribute("aria-pressed") === "true",
    );
    await page.keyboard.up("l");
    await page.waitForFunction(
      () =>
        document.querySelector("#rear").getAttribute("aria-pressed") ===
        "false",
    );
    assert.equal(await page.inputValue("#camera"), "track");
    await page.reload();
    await page.goto("http://localhost:3000/");
    await page.waitForSelector("#start:enabled");
    assert.equal(await page.inputValue("#camera"), "track");
    assert.deepEqual(errors, []);
    console.log(
      mobile ? "phone" : "desktop",
      "tracking, selection, rear view and persistence passed",
    );
    await page.close();
  }
} finally {
  await browser.close();
}
