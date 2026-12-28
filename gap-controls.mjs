import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const desktop = process.argv.includes("--desktop");
  const page = await browser.newPage({
    viewport: desktop
      ? { width: 1280, height: 800 }
      : { width: 390, height: 844 },
    isMobile: !desktop,
    hasTouch: true,
  });
  page.setDefaultTimeout(85000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 350));
  });
  await page.addInitScript(() => {
    const next = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (fn) =>
      fn.name === "frame" ? ((window.ride = fn), 0) : next(fn);
    localStorage.setItem("breakaway-graphics", "performance");
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { race } = await import("./race.js");
    const r = race();
    for (const q of r.group) q.s += 55300;
    Object.assign(r.p, { s: 56000, v: 4.7, x: 0 });
    Object.assign(r.group[9], { s: 56003, v: 5.3, x: 0.12 });
    r.time = 8000;
    r.nextMove = 8100;
    r.power = 165;
    r.action("KeyW");
    localStorage.setItem("breakaway-stage17-v1", r.checkpoint());
  });
  await page.reload();
  await page.tap("#continue");
  await page.waitForFunction(() => !!window.ride);
  const step = (dt) =>
    page.evaluate((ms) => {
      window.gapNow = (window.gapNow ?? performance.now() + 300) + ms;
      window.ride(window.gapNow);
    }, dt);
  const mark = page.locator("#mark");
  const prefix = "../scratch/" + (desktop ? "wide-" : "") + "gap-";
  await step(250);
  await page.evaluate(() => {
    for (let i = 0; i < 2; i++) document.querySelector("#rate").click();
  });
  await step(250);
  async function check(state, enabled) {
    console.log(
      state,
      await mark.evaluate((el) => [
        el.dataset.state,
        el.textContent,
        el.className,
        el.hidden,
        el.style.transform,
      ]),
    );
    await page.screenshot({ path: prefix + state + ".jpg", quality: 96 });
    assert.deepEqual(errors, []);
    assert(await mark.isVisible());
    assert.equal(await mark.getAttribute("data-state"), state);
    assert.equal(await mark.getAttribute("data-target"), "9");
    assert.equal(await mark.isEnabled(), enabled);
  }
  await check("slipping", false);
  await page.evaluate(() => document.querySelector("#rate").click());
  await step(140);
  await check("bridge", true);
  const distance = (await mark.innerText()).match(/(\d+) m/)[1] + " m";
  assert(
    (await page.locator("#raceboard").innerText()).includes(
      distance + " behind",
    ),
  );
  assert((await page.locator("#bridge").innerText()).includes(distance));
  assert.match(await page.locator("#bridge").innerText(), /Bridge #10/);
  if (desktop) await mark.click();
  else await mark.tap();
  await step(8);
  await check("chase", false);
  assert.equal(
    await page.locator("#bridge").getAttribute("aria-pressed"),
    "true",
  );
} finally {
  await browser.close();
}
