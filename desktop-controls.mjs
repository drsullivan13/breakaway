import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1024, height: 640 },
  });
  page.setDefaultTimeout(65000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/app.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: fs.readFileSync("app.js", "utf8") + "\nwindow.ride=()=>r;",
    }),
  );
  await page.goto("http://localhost:3000/?practice=finish&camera=chase");
  await page.click("#start");
  await page.waitForFunction(
    () =>
      window.ride()?.time > 0 &&
      document.querySelector("#meters").textContent.includes("Reserve"),
  );
  const k = page.keyboard;
  const watts = () => page.evaluate(() => ride().power);
  const start = await watts();
  await k.down("w");
  await page.waitForFunction((p) => ride().power > p, start);
  await k.up("w");
  const raised = await watts();
  await k.down("s");
  await page.waitForFunction((p) => ride().power < p, raised);
  await k.up("s");
  for (const [key, dir] of [
    ["a", -1],
    ["d", 1],
  ]) {
    await k.down(key);
    await page.waitForFunction((d) => ride().steer === d, dir);
    await k.up(key);
  }
  const pace = await watts();
  await k.down("ShiftLeft");
  await page.waitForFunction(
    () =>
      ride().sprinting &&
      document.querySelector("#meters").textContent.includes("Sprint 720 W"),
  );
  await k.down("ShiftRight");
  await k.up("ShiftLeft");
  await page.waitForFunction(() => ride().sprinting);
  await k.up("ShiftRight");
  await page.waitForFunction(() => !ride().sprinting);
  assert.equal(await watts(), pace);
  assert.deepEqual(errors, []);
  console.log("WASD, both Shift keys and pace restoration passed");
} finally {
  await browser.close();
}
