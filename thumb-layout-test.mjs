import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  for (const touch of [true, false]) {
    const page = await browser.newPage({
      hasTouch: touch,
      isMobile: touch,
      viewport: { width: 390, height: 844 },
    });
    await page.goto("http://localhost:3000/");
    await page.click("#help");
    assert.equal(await page.isVisible("#touchmode"), touch);
    if (!touch) continue;
    await page.selectOption("#touch-layout", "thumb");
    await page.reload();
    await page.click("#help");
    assert.equal(await page.inputValue("#touch-layout"), "thumb");
    // Isolate responsive placement without waiting on the GPU.
    await page.evaluate(() => {
      document.querySelector("dialog").close();
      document.querySelector("#hud").hidden = false;
      document.querySelector("#speed").innerHTML = "45.4 km/h　410 W";
      document.querySelector("#meters").innerHTML =
        "Water 100%　Fuel 100%<br>Reserve 85%　Set 410 W";
    });
    for (const [width, height] of [
      [320, 640],
      [390, 844],
      [568, 320],
      [844, 390],
      [1024, 768],
    ]) {
      await page.setViewportSize({ width, height });
      assert(!(await page.isVisible("#drive")));
      const boxes = await page
        .locator("#actions button")
        .evaluateAll((nodes) =>
          nodes.map((n) => n.getBoundingClientRect().toJSON()),
        );
      const panel = await page.locator(".panel").boundingBox();
      for (const b of boxes) {
        assert(
          b.x >= 0 &&
            b.right <= width &&
            b.bottom <= height &&
            b.width > 0 &&
            b.height > 0,
          JSON.stringify(b),
        );
        assert(
          b.x >= panel.x + panel.width ||
            b.right <= panel.x ||
            b.y >= panel.y + panel.height ||
            b.bottom <= panel.y,
        );
      }
      console.log(width, height, "six action buttons clear");
    }
  }
} finally {
  await browser.close();
}
