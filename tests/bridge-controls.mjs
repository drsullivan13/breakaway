import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "./browser.mjs";
const original = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = original;
const r = race();
for (const q of r.group) q.s += 6540;
Object.assign(r.p, { s: 7000, x: 0, v: 5.5 });
Object.assign(r.group[9], {
  s: 7025,
  x: 0.63,
  v: 5.5,
  attacking: true,
  attackUntil: 9,
});
r.power = 390;
const solo = r.checkpoint();
for (let i = 10; i < 17; i++)
  Object.assign(r.group[i], {
    s: 7029 + (i - 10) * 2.75,
    x: (i % 2) * 1.25 - 0.4,
    v: 5.5,
  });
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
  await page.addInitScript(
    ([pack, lone]) => localStorage.setItem("breakaway-stage17-v1", location.search === "?solo" ? lone : pack),
    [r.checkpoint(), solo],
  );
  await page.addInitScript(() => localStorage.setItem("breakaway-touch", "buttons"));
  await page.goto("http://localhost:3000");
  // Hold the offer during screenshots. The solo reload below restores
  // real time for the chase, pause, resume and catch.
  await page.evaluate(manualRaceFrames);
  await page.tap("#continue");
  await page.waitForFunction(() => !!window.ride);
  const step = () => page.evaluate(() => {
    window.now = (window.now ?? performance.now()) + 150;
    window.ride(window.now);
  });
  await step();
  const b = page.locator("#bridge");
  await b.waitFor({ state: "visible" });
  console.log(await b.innerText());
  assert.match(await b.innerText(), /Cover #10/);
  const marker = page.locator("#mark");
  const prefix = "../scratch/" + (desktop ? "wide-" : "") + "bridge-";
  await page.waitForSelector('#mark[data-state="attack"]:enabled');
  assert.match(await marker.innerText(), /#10/);
  assert.equal(
    await marker.getAttribute("data-target"),
    await b.getAttribute("data-target"),
  );
  await page.screenshot({ path: prefix + "offer.jpg", quality: 97 });
  if (desktop) await marker.click({ force: true });
  else await marker.tap({ force: true });
  await step();
  await page.waitForSelector("#bridge[aria-pressed=true]");
  await page.waitForSelector('#mark[data-state="chase"]:disabled');
  await page.screenshot({ path: prefix + "chase.jpg", quality: 97 });
  await page.keyboard.press("e");
  await step();
  await page.waitForSelector("#bridge[aria-pressed=false]");
  // Isolate the catch from riders overtaking the target during the test.
  await page.goto("http://localhost:3000/?solo");
  await page.tap("#continue");
  await b.waitFor({ state: "visible" });
  assert.match(await b.innerText(), /Cover #10/);
  await b.tap();
  await page.waitForSelector("#bridge[aria-pressed=true]");
  await page.waitForFunction(
    () => document.querySelector("#mark b").textContent === "Closing",
  );
  await page.screenshot({ path: prefix + "closing.jpg", quality: 97 });
  await page.tap("#pause");
  const save = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("breakaway-stage17-v1")),
  );
  assert.equal(save.inventory.bridgeId, 9);
  assert.equal(save.stats.efforts, 1);
  await page.tap("#resume");
  await page.tap("#rate");
  await page.waitForFunction(
    () => document.querySelector('[data-code="KeyW"]').innerText === "#10",
    null,
    { timeout: 85000 },
  );
  await page.tap("#pause");
  const end = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("breakaway-stage17-v1")),
  );
  assert.equal(end.stats.catches, 1);
  assert.equal(end.effort, 390);
  assert.deepEqual(errors, []);
  console.log("Touch, keyboard, pause, resume, wheel and chase report passed");
} finally {
  await browser.close();
}
