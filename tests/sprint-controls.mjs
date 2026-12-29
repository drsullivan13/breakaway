import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { launchBrowser } from "./browser.mjs";
const original = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = original;
const r = race();
r.time = 9300;
for (const q of r.group) {
  q.s = 64000 - q.id * 4;
  q.v = 5;
}
Object.assign(r.p, { s: 64874, x: 0 });
Object.assign(r.group[8], { s: 64882, x: 0.54, reserve: 0.4 });
r.power = 390;
const rival = r.group[8];
for (let i = 0; i < 22; i++) r.tick(0.05);
assert(rival.attacking && rival.kickAt != null);
const desktop = process.argv.includes("--desktop");
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: desktop
      ? { width: 1280, height: 800 }
      : { width: 390, height: 844 },
    isMobile: !desktop,
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 400));
  });
  page.setDefaultTimeout(90000);
  await page.addInitScript(
    (saved) => localStorage.setItem("breakaway-stage17-v1", saved),
    r.checkpoint(),
  );
  // Step the race by one frame per draw. On software GPUs a screenshot
  // can otherwise take long enough for the attacker to leave the camera.
  await page.addInitScript(() => {
    const schedule = window.requestAnimationFrame.bind(window);
    let frameTime = 0;
    window.requestAnimationFrame = (callback) =>
      schedule((now) => {
        frameTime = frameTime ? frameTime + 1000 / 60 : now;
        callback(frameTime);
      });
  });
  await page.addInitScript(() => localStorage.setItem("breakaway-touch", "buttons"));
  await page.goto("http://localhost:3000");
  await page.tap("#continue");
  const b = page.locator("#bridge");
  await b.waitFor({ state: "visible" });
  console.log(await b.innerText());
  assert.match(await b.innerText(), /Cover #9/);
  const marker = page.locator("#mark");
  const prefix = "../scratch/" + (desktop ? "wide-" : "") + "sprint-";
  await page.waitForSelector('#mark[data-state="attack"]:enabled');
  assert.match(await marker.innerText(), /Sprint[\s\S]*#9/i);
  assert.equal(
    await marker.getAttribute("data-target"),
    await b.getAttribute("data-target"),
  );
  await page.screenshot({ path: prefix + "offer.jpg", quality: 97 });
  if (desktop) await marker.click({ force: true });
  else await marker.tap({ force: true });
  await page.waitForSelector("#bridge[aria-pressed=true]");
  await page.waitForSelector('#mark[data-state="chase"]:disabled');
  assert.deepEqual(errors, []);
  console.log("Sprint cue and Cover control passed");
} finally {
  await browser.close();
}
