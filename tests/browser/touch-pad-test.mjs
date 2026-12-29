import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames, stickPoint } from "../helpers/browser.mjs";

// Use the real race and browser pointer capture. Only replace the renderer
// so the same finger movements can be sampled without waiting on a GPU.
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(manualRaceFrames);
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: "export async function create(){document.body.prepend(document.createElement('canvas'));return r => {window.sim = r}}",
    }),
  );
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, ...touchPoints) =>
    cdp.send("Input.dispatchTouchEvent", { type: "touch" + type, touchPoints });
  const at = async (selector, id = 1) => {
    const b = await page.locator(selector).boundingBox();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2, id };
  };
  const frame = () =>
    page.evaluate(() => {
      window.ride((window.now += 100));
      const { steer, brake, power, sprinting } = window.sim;
      return { steer, brake, power, sprinting };
    });
  const start = async (query) => {
    await page.goto("http://localhost:3000/" + query);
    await page.tap("#start");
    await page.waitForSelector("#hud.pad");
    await page.evaluate(() => {
      window.now = performance.now();
      for (let i = 0; i <= 16; i++) window.ride((window.now += 250));
    });
  };
  // Returning phones can have the original button grid saved.
  await page.goto("http://localhost:3000/");
  await page.tap("#help");
  await page.tap("#resume");
  assert(
    await page.isVisible("#start:enabled"),
    "closing help must not also start a race",
  );
  await page.evaluate(() => localStorage.setItem("breakaway-touch", "both"));
  await start("?practice=descent");
  assert((await page.isHidden("#drive")) && (await page.isHidden("#actions")));
  assert.deepEqual(await page.locator("#pad-keys button").allInnerTexts(), [
    "Look Back",
    "Fuel",
    "Tuck",
    "Wheel",
  ]);
  for (const control of ["#pad-wheel button", "#pad-tuck button"]) {
    for (const active of ["true", "false"]) {
      await page.tap(control);
      await frame();
      assert.equal(await page.getAttribute(control, "aria-pressed"), active);
    }
  }
  const offset = await stickPoint(page);
  const centre = offset();
  const original = await frame();
  await touch("Start", centre);
  await touch("Move", offset(0.1, -0.1));
  assert.deepEqual(await frame(), original);
  await touch("Move", offset(0.5, 0));
  await page.waitForFunction(() => window.sim.pointerSteer > 0);
  const partial = await frame();
  assert(partial.steer > 0 && partial.steer < 0.5);
  await touch("Move", offset(1.01, -0.55));
  await page.waitForFunction(() => window.sim.pointerSteer === 1);
  const up = await frame();
  assert.equal(up.steer, 1);
  assert(up.power > original.power && !up.sprinting);
  await touch("Move", offset(-1.01, 0.55));
  await page.waitForFunction(() => window.sim.pointerSteer === -1);
  const down = await frame();
  assert(down.power < up.power && !down.brake);
  await touch("End");
  assert.equal((await frame()).steer, 0);
  for (const [control, end] of [
    ["sprint", "End"],
    ["brake", "Cancel"],
  ]) {
    const sprint = control === "sprint";
    const selector = sprint ? "#stick.sprinting" : "#stick.braking";
    const left = offset(-1.01, 0);
    await touch("Start", left);
    await touch("Move", offset(-1.01, sprint ? -1.01 : 1.01));
    await page.waitForSelector(selector);
    const hold = await frame();
    assert.equal(hold.steer, -1);
    assert.equal(hold.brake, +(control === "brake"));
    assert.equal(hold.sprinting, control === "sprint");
    assert(await page.isVisible(selector));
    await touch(end);
    const released = await frame();
    assert.equal(released.steer, 0);
    assert(!released.brake && !released.sprinting);
    assert.equal(
      await page.locator("#stick i").evaluate((e) => e.style.transform),
      "",
    );
  }
  const left = offset(-1.01, 0);
  await touch("Start", left);
  await touch("Start", left, await at("#pad-back button", 2));
  assert.equal((await frame()).steer, -1);
  assert.equal(await page.getAttribute("#rear", "aria-pressed"), "true");
  await touch("End");
  await frame();
  assert.equal(await page.getAttribute("#rear", "aria-pressed"), "false");
  await touch("Start", left);
  await touch("Start", left, await at("#pad-tuck button", 2));
  assert.equal((await frame()).steer, -1);
  assert.equal(
    await page.getAttribute("#pad-tuck button", "aria-pressed"),
    "true",
  );
  await touch("End");
  await frame();
  await page.tap("#pad-menu");
  await page.tap("#radio-open");
  assert(await page.isVisible("#radio[open]"));
  await page.tap("#back-to-race");
  await frame();
  await touch("Start", centre);
  await touch("Move", await at("#pause"));
  await touch("End");
  await frame();
  assert(await page.isHidden("dialog[open]"));
  await page.tap("#pad-menu");
  await frame();
  assert(await page.isVisible("#radio-open"));
  assert.equal(await page.locator("#actions [data-code=KeyW]").count(), 0);
  assert(await page.isVisible("#actions [data-code=KeyR]"));
  assert(await page.isVisible("#pad-drawer #meters"));
  await page.tap("#rate");
  assert.equal(await page.getAttribute("#pad-menu", "data-rate"), "4×");
  await page.tap("#stick");
  assert(await page.isHidden("#pad-drawer"));
  await page.tap("#pad-menu");
  await page.tap("#pad-fuel button");
  assert(await page.isHidden("#pad-drawer"));
  await page.evaluate(() => {
    window.sim.water = window.sim.food = 0.5;
  });
  for (const [code, item] of [
    ["KeyD", "bottles"],
    ["KeyF", "gels"],
  ]) {
    if (await page.isHidden("#fuel-options"))
      await page.tap("#pad-fuel button");
    assert(await page.isVisible("#fuel-options #supply-levels"));
    const before = await page.evaluate((k) => window.sim[k], item);
    await page.tap("#fuel-options [data-code=" + code + "]");
    await frame();
    assert.equal(await page.evaluate((k) => window.sim[k], item), before - 1);
    assert(await page.isHidden("#fuel-options"));
  }
  await page.tap("#pause");
  assert.equal(await page.locator("#touch-layout").count(), 0);
  await page.tap("#resume");
  assert(await page.isVisible("#pad-back [data-code=KeyL]"));
  assert(await page.isVisible("#stick"));
  assert.equal(await page.locator("#bottom button").count(), 0);
  console.log(
    "Proportional steering, effort, two-finger holds, cancellation, Pause and fuel passed",
  );

  await start("?practice=finish");
  assert(await page.isVisible("#stick"));
  assert.equal(await page.locator("#pad-keys button:visible").count(), 4);
  await start("?practice=wind");
  assert(await page.isVisible("#pad-wind .draft-scale"));
  assert(await page.isVisible("#pad-wind .wind"));
  await start("");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [430, 777],
    [430, 932],
    [568, 320],
    [844, 390],
    [1024, 768],
  ]) {
    await page.setViewportSize({ width, height });
    const failures = await page.evaluate(() => {
      const issues = [];
      const box = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      const fits = (r) =>
        r.left >= 0 &&
        r.right <= innerWidth &&
        r.bottom <= innerHeight &&
        r.top >= 0;
      let edge = 0;
      for (const id of ["#pad-stats", "#numbers", "#pad-menu", "#pause"]) {
        const r = box(id);
        if (r.left < edge || !fits(r) || r.height < 44) issues.push(id);
        edge = r.right;
      }
      for (const id of ["#speed", "#numbers"]) {
        const e = document.querySelector(id);
        if (e.scrollWidth > e.clientWidth + 1) issues.push(id + " overflow");
      }
      const stick = box("#stick"),
        keys = box("#pad-keys");
      if (!fits(stick) || !fits(keys) || stick.right >= keys.left)
        issues.push("overlap");
      const wheel = box("#pad-wheel button");
      if (
        !fits(wheel) ||
        Math.abs(wheel.x - box("#pad-back button").x) > 1 ||
        wheel.y <= box("#pad-tuck button").y
      )
        issues.push("Wheel must sit at the bottom of the diamond");
      for (const button of document.querySelectorAll(
        "#pad-keys button, #stick",
      )) {
        const r = button.getBoundingClientRect();
        const hit = document.elementFromPoint(
          r.left + r.width / 2,
          r.top + r.height / 2,
        );
        if (r.width < 44 || r.height < 44 || !button.contains(hit))
          issues.push(button.outerHTML.slice(0, 60));
      }
      return issues;
    });
    assert.deepEqual(
      failures,
      [],
      width + "×" + height + " " + failures.join(", "),
    );
  }
  assert.deepEqual(errors, []);
  console.log("Crosswind guidance and eight phone/tablet layouts passed");
} finally {
  await browser.close();
}
