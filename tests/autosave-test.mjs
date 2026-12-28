import assert from "node:assert/strict";
import { launchBrowser } from "./browser.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: 'export function create(){document.body.prepend(document.createElement("canvas"));return ()=>null}',
    }),
  );
  await page.addInitScript(() => {
    // Drive frames, timers and idle work independently of renderer speed.
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (fn) =>
      fn.name === "frame" ? ((window.frameStep = fn), 0) : raf(fn);
    window.setInterval = (fn, ms) => {
      window.due = fn;
      window.period = ms;
      return 0;
    };
    window.clearInterval = () => {
      window.due = null;
    };
    window.requestIdleCallback = (fn, options) => {
      window.idleSave = fn;
      window.timeout = options.timeout;
      return 0;
    };
    window.cancelIdleCallback = () => {
      window.idleSave = null;
    };
    window.serializations = 0;
    window.writes = 0;
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "breakaway-stage17-v1") window.writes++;
      return write.call(this, key, value);
    };
    const stringify = JSON.stringify;
    JSON.stringify = (obj, ...args) => {
      if (obj?.riders?.length === 176) window.serializations++;
      return stringify(obj, ...args);
    };
  });
  await page.goto("http://localhost:3000");
  await page.click("#start");
  await page.waitForFunction(() => window.frameStep);
  const events = await page.evaluate(() => {
    const read = () => JSON.parse(localStorage.getItem("breakaway-stage17-v1"));
    const initial = read().effort;
    const counts = [window.serializations];
    window.frameStep(performance.now() + 16000);
    window.due();
    counts.push(window.serializations);
    // Save the latest input, even if it came in after the timer fired.
    window.dispatchEvent(new KeyboardEvent("keydown", { code: "ArrowUp" }));
    window.idleSave();
    const effort = read().effort - initial;
    counts.push(window.serializations);
    window.due();
    document.querySelector("#pause").click();
    const canceled = window.due === null && window.idleSave === null;
    counts.push(window.serializations);
    const hide = () => window.dispatchEvent(new Event("pagehide"));
    hide();
    hide();
    counts.push(window.serializations);
    const wind = document.querySelector("#wind");
    wind.value = "-1";
    wind.dispatchEvent(new Event("change"));
    hide();
    counts.push(window.serializations);
    const updated = read().inventory.wind;
    window.requestIdleCallback = undefined;
    document.querySelector("#resume").click();
    window.due();
    counts.push(window.serializations);
    return { period: window.period, timeout: window.timeout, counts, effort, updated, canceled };
  });
  assert.deepEqual(events, {
    period: 15000,
    timeout: 1000,
    counts: [1, 1, 2, 3, 3, 4, 5],
    effort: 10,
    updated: -1,
    canceled: true,
  });
  await page.reload();
  await page.click("#continue");
  await page.waitForFunction(() => window.frameStep);
  assert.deepEqual(await page.evaluate(() => [window.serializations, window.writes]), [0, 0]);
  await page.keyboard.press("ArrowUp");
  await page.click("#pause");
  assert.deepEqual(await page.evaluate(() => [window.serializations, window.writes]), [1, 1]);
  assert.deepEqual(errors, []);
  console.log(
    "Idle saves, pause cancellation, page hide, weather and timer fallback passed",
  );
} finally {
  await browser.close();
}
