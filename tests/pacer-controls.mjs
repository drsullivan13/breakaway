import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "./browser.mjs";
const original = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = original;
const r = race();
for (const q of r.group) q.s += 13800;
Object.assign(r.p, { s: 14400, x: 0, v: 6.5 });
Object.assign(r.group[1], { s: 14404, x: 0.6, v: 6.5 });
for (let i = 8; i < 26; i++) {
  Object.assign(r.group[i], {
    s: 14407 + Math.floor((i - 8) / 3) * 3,
    x: ((i % 3) - 1) * 1.3,
    v: 6.5,
  });
}
r.action("KeyR", 1);
assert(r.support().ready);
const desktop = process.argv.includes("--desktop");
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: desktop ? { width: 1280, height: 800 } : { width: 390, height: 844 },
    isMobile: !desktop,
    hasTouch: true,
  });
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(manualRaceFrames);
  await page.addInitScript(
    (saved) => localStorage.setItem("breakaway-stage17-v1", saved),
    r.checkpoint(),
  );
  await page.goto("http://localhost:3000");
  await page.tap("#continue");
  await page.waitForFunction(() => !!window.ride);
  const step = () => page.evaluate(() => {
    window.now = (window.now ?? performance.now()) + 100;
    window.ride(window.now);
  });
  await step();
  const marker = page.locator('#mark[data-state="pace"][data-target="1"]');
  await marker.waitFor({ state: "visible" });
  assert(await marker.isDisabled());
  assert.equal(await marker.evaluate((el) => getComputedStyle(el).pointerEvents), "none");
  assert.equal(await marker.getAttribute("aria-label"), "Your pacer, rider 2");
  if (!desktop) {
    const label = await marker.locator("span").boundingBox();
    const profile = await page.locator("#raceboard").boundingBox();
    assert(label.y >= profile.y + profile.height);
  }
  await page.screenshot({ path: "../scratch/pacer-" + (desktop ? "wide" : "phone") + ".jpg", quality: 95 });
  await page.tap("[data-code=KeyW]");
  await step();
  assert.equal(await page.locator("[data-code=KeyW]").innerText(), "#2");
  assert(await marker.isHidden());
  assert.deepEqual(errors, []);
  console.log("Pacer identified and Wheel selected", desktop ? "desktop" : "phone");
} finally {
  await browser.close();
}
