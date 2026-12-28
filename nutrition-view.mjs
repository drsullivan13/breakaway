import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { race } = await import("./race.js"),
      { radioPanel } = await import("./radio.js");
    const r = race();
    for (const q of r.group) {
      q.s = 56200 - q.id * 2.8;
      q.v = 5.1;
    }
    r.group[16].s = 56310;
    for (const q of r.group) if (q.id > 23) q.s -= 32;
    Object.assign(r.p, { gear: 3, rpm: 83, reserve: 0.45, watts: 600 });
    Object.assign(r, { water: 0.24, food: 0.61, bottles: 0, gels: 1 });
    r.stats.recentPower = 340;
    window.render = (level) => {
      r.water = level;
      document.querySelector("#radio-content").innerHTML = radioPanel(r);
    };
    window.render(0.24);
    document.querySelector("#radio").showModal();
    await document.fonts.ready;
  });
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [1200, 800],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    assert.match(
      await page.locator(".reserve-estimate").innerText(),
      /Power fades in ≈37 s/,
    );
    for (const value of [0.24, 0.1, 0.169]) {
      await page.evaluate((x) => render(x), value);
      const size = await page
        .locator("#radio")
        .evaluate((d) => [
          d.clientHeight,
          d.scrollHeight,
          [d, ...d.querySelectorAll(".stores,.order,.split,.stores>*")]
            .filter((e) => e.scrollWidth > e.clientWidth + 1)
            .map((e) => e.outerHTML.slice(0, 58)),
          d.querySelector(".order:last-of-type").getBoundingClientRect().bottom,
        ]);
      console.log(width, value, size);
      if (value === 0.24)
        await page.screenshot({
          path: "../scratch/food-" + width + ".jpg",
          quality: 95,
        });
      assert.deepEqual(size[2], []);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(async () => {
    const { race } = await import("./race.js"),
      { radioPanel } = await import("./radio.js");
    const ride = race();
    ride.water = 0.13;
    ride.food = 0.2;
    ride.action("KeyD");
    ride.action("KeyF");
    document.querySelector("#radio-content").innerHTML = radioPanel(ride);
  });
  const progress = await page.locator(".uptake").innerText();
  assert.match(progress, /Water 3:02/);
  assert.match(progress, /Fuel 6:06/);
  await page.screenshot({ path: "../scratch/uptake.jpg", quality: 95 });
} finally {
  await browser.close();
}
