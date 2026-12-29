// Drive the actual app with reproducible presentation intervals. Disable
// rendering here so GPU load cannot change the test's timing.
import { launchBrowser } from "../helpers/browser.mjs";
import assert from "node:assert/strict";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 660 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `export function create(){
      document.body.prepend(document.createElement("canvas"));
      return r=>{window.race=r;window.elapsed=r.time;return null;};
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
  // The first stall advances 250 ms. Subsequent intervals recover
  // up to 16% until a long interruption clears the outstanding time.
  assert.deepEqual(
    await run([16, 500, 500, 33, 400, 1500, 500, 500]),
    [16, 250, 580, 38, 464, 250, 250, 580],
  );
  await page.click("#pause");
  const rows = () => page.locator("#info details p").allTextContents();
  const first = await rows();
  assert(first.includes("Last 8 frames2.0 FPS"));
  assert(first.includes("95th percentile1500 ms"));
  assert(first.includes("Frames over 50 ms6 / 8"));
  assert(first.includes("Race clock61.5% of target"));
  await page.click("#info summary");
  const overflow = await page
    .locator("#info details")
    .evaluate((el) => el.scrollWidth - el.clientWidth);
  assert(overflow <= 1);
  await page.click("#resume");
  assert.deepEqual(await run([500, 500]), [250, 580]);
  for (let i = 0; i < 3; i++) await page.click("#rate");
  assert.deepEqual(await run([500, 500]), [7500, 7500]);
  await page.click("#pause");
  const second = await rows();
  assert(second.includes("Last 4 frames2.0 FPS"));
  assert(second.includes("Race clock51.1% of target"));
  await page.click("#resume");
  await run([16]);
  // A complete Shift tap between two slow frames should reach exactly
  // one physics update. Count the commands received by the real race.
  await page.keyboard.press("ShiftLeft");
  const sprintSteps = await page.evaluate(() => {
    const tick = window.race.tick;
    const samples = [];
    window.race.tick = (dt) => {
      samples.push(window.race.sprinting);
      tick(dt);
    };
    window.nextFrame((window.now += 250));
    window.race.tick = tick;
    return samples;
  });
  assert.deepEqual(sprintSteps, [true, ...Array(74).fill(false)]);
  // Fast-forward is capped at 7.5 simulated seconds. The effort ramp
  // must still see all 300 ms of this hold in a 500 ms presentation.
  const change = await page.evaluate(() => {
    const before = window.race.power = 300;
    for (const [type, offset] of [["keydown", 100], ["keyup", 400]]) {
      const event = new KeyboardEvent(type, { code: "KeyW" });
      Object.defineProperty(event, "timeStamp", { value: window.now + offset });
      window.dispatchEvent(event);
    }
    window.nextFrame(window.now += 500);
    return window.race.power - before;
  });
  assert(Math.abs(change - (10 + 360 * 0.3)) < 1e-8);
  assert.deepEqual(errors, []);
  console.log(
    "Live race clock passed slow frames, long stalls, resume and 30x.",
  );
} finally {
  await browser.close();
}
