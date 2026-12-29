import { fetchAsset } from "./assets.mjs";
import { launchBrowser } from "./browser.mjs";
import assert from "node:assert/strict";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const r = race();
for (const q of r.group) {
  q.s = 62720 - 2.8 * Math.floor(q.id / 2);
  q.v = 5.3;
  q.x = q.id % 2 ? 0.87 : -0.64;
  if (q.id > 30) q.s -= 68;
}
for (const id of [48, 64, 79]) r.group[id].s = 62904 - (id % 6);
for (let i = 1; i < 8; i++) r.group[i].reserve = 1 - ((i * 11) % 9) * 0.08;
r.group[6].s = 62724;
r.gels = 2;
r.water = 0.32;
r.bottles = 0;
r.food = 0.78;
const browser = await launchBrowser();
try {
  const desktop = process.argv.includes("--desktop");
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
    if (m.type() === "error") errors.push(m.text().slice(0, 640));
  });
  await page.addInitScript((save) => {
    if (!localStorage.getItem("breakaway-stage17-v1"))
      localStorage.setItem("breakaway-stage17-v1", save);
  }, r.checkpoint());
  await page.goto("http://localhost:3000");
  const photo = (name) =>
    page.screenshot({
      path: "../scratch/radio-" + (desktop ? "wide-" : "") + name + ".jpg",
      quality: 98,
    });
  const saved = () =>
    page.evaluate(() =>
      JSON.parse(localStorage.getItem("breakaway-stage17-v1")),
    );
  const open = async () => {
    if (desktop) await page.keyboard.press("g");
    else {
      if (await page.isHidden("#radio-open")) await page.tap("#pad-menu");
      await page.tap("#radio-open");
    }
    await page.waitForSelector("#radio[open]");
  };
  await page.tap("#continue");
  await page.waitForSelector("#hud");
  if (await page.isVisible("#pad-menu")) await page.tap("#pad-menu");
  await page.waitForSelector("#radio-open");
  await page.waitForFunction(
    () => !!document.querySelector("#raceboard b")?.textContent,
  );
  assert(await page.locator('[data-code="KeyB"].needed').count());
  assert.match(await page.innerText("#notice"), /request supplies/);
  await photo("road");
  await open();
  const panel = page.locator("#radio");
  assert.equal(await panel.locator(".order").count(), 7);
  assert.equal(await panel.locator(".split").count(), 3);
  assert.match(await panel.locator(".nutrition").innerText(), /0 bottles/);
  await photo("orders");
  const time = (await saved()).elapsed;
  const fits = () =>
    panel.evaluate(
      (d) =>
        d.scrollWidth <= d.clientWidth &&
        ![...d.querySelectorAll(".order, .split")].some(
          (e) => e.scrollWidth > e.clientWidth,
        ),
    );
  assert(await fits());
  assert.equal((await saved()).elapsed, time);
  const tap = async (code, id) => {
    await page.tap('[data-task="' + code + '"][data-rider="' + id + '"]');
    await page.waitForSelector("#radio", { state: "hidden" });
  };
  await tap("KeyR", 6);
  assert.equal((await saved()).helperId, 6);
  await open();
  await tap("KeyR", 4);
  assert.equal((await saved()).helperId, 4);
  await open();
  await tap("KeyB", 4);
  assert((await saved()).mission.assigned);
  await open();
  await photo("supply");
  await tap("KeyB", 4);
  assert.equal((await saved()).job, "pace");
  await open();
  await page.keyboard.press("Escape");
  await page.waitForSelector("#radio", { state: "hidden" });
  await page.tap("#pause");
  assert.equal((await saved()).helperId, 4);
  await page.tap("#resume");
  await open();
  if (!desktop)
    for (const [width, height] of [
      [320, 568],
      [844, 390],
      [568, 320],
    ]) {
      await page.setViewportSize({ width, height });
      assert(await fits());
    }
  await page.tap("#back-to-race");
  await page.waitForSelector("#radio", { state: "hidden" });
  assert.deepEqual(errors, []);
  console.log(
    "Orders, switch, cancel, pause and resume passed",
    desktop ? "desktop" : "phone",
  );
} finally {
  await browser.close();
}
