// Drive the actual app with reproducible presentation intervals. Disable
// rendering here so GPU load cannot change the test's timing.
import { launchBrowser } from "./browser.mjs";
import assert from "node:assert/strict";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `export function create(){
      document.body.prepend(document.createElement("canvas"));
      return r=>{window.elapsed=r.time;return null;};
    }`,
    }),
  );
  await page.addInitScript(() => {
    localStorage.setItem("breakaway-start", "rolling");
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) => {
      if (callback.name !== "frame") return raf(callback);
      window.nextFrame = callback;
      return 0;
    };
  });
  await page.goto("http://localhost:3000");
  await page.click("#start");
  await page.waitForFunction(() => !!window.nextFrame);
  const run = (intervals) =>
    page.evaluate((times) => {
      window.now = Math.max(window.now ?? 0, performance.now());
      window.nextFrame(window.now);
      return times.map((ms) => {
        const prior = window.elapsed;
        window.now += ms;
        window.nextFrame(window.now);
        return Math.round((window.elapsed - prior) * 1000);
      });
    }, intervals);
  assert.deepEqual(
    await run([16, 500, 500, 33, 400, 1500, 500, 500]),
    [16, 250, 500, 33, 400, 250, 250, 500],
  );
  await page.click("#pause");
  await page.click("#resume");
  assert.deepEqual(await run([500, 500]), [250, 500]);
  for (let i = 0; i < 3; i++) await page.click("#rate");
  assert.deepEqual(await run([500, 500]), [7500, 7500]);
  assert.deepEqual(errors, []);
  console.log(
    "Live race clock passed slow frames, long stalls, resume and 30x.",
  );
} finally {
  await browser.close();
}
