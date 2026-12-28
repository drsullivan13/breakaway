import fs from "node:fs";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const old = global.fetch;
global.fetch = async (f) => new Response(fs.readFileSync(f));
const { race } = await import("./race.js");
global.fetch = old;
const r = race();
for (const q of r.group) q.s += 25570;
r.p.x = 0;
r.time = 3370;
r.wind = 1;
for (const q of r.group) q.v = 14;
r.power = 260;
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 300));
  });
  page.setDefaultTimeout(75000);
  // Stage a single animation frame per resize so every viewport sees the same bend.
  await page.addInitScript((saved) => {
    const next = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (fn) =>
      fn.name === "frame" ? ((window.ride = fn), 0) : next(fn);
    localStorage.setItem("breakaway-stage17-v1", saved);
    localStorage.setItem("breakaway-graphics", "performance");
  }, r.checkpoint());
  await page.goto("http://localhost:3000");
  await page.tap("#continue");
  const cue = page.locator("#turn-guide");
  await page.waitForFunction(() => !!window.ride);
  for (const [name, width, height] of [
    ["desktop", 1280, 800],
    ["phone", 390, 844],
    ["small", 320, 660],
    ["wide", 844, 390],
    ["slim", 761, 320],
    ["short", 568, 320],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(
      () =>
        (document.querySelector("#turn-guide").closest("#navigation") !==
          null) ===
        innerHeight > 540,
    );
    await page.evaluate(() => window.ride(performance.now() + 180));
    await cue.waitFor({ state: "visible" });
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => window.ride(performance.now() + 360));
    assert.match(await cue.getAttribute("aria-label"), /left hairpin/);
    const conflicts = await cue.evaluate((el) => {
      const box = el.getBoundingClientRect();
      return ["#top", "#raceboard", "#actions", "#drive", "#meters"].filter((id) => {
        const b = document.querySelector(id).getBoundingClientRect();
        return b.right > box.left && b.left < box.right &&
          b.bottom > box.top && b.top < box.bottom;
      });
    });
    assert.deepEqual(conflicts, [], name);
    await page.screenshot({
      path: "../scratch/turn-" + name + ".jpg",
      quality: 94,
    });
    console.log(
      name,
      await cue.getAttribute("aria-label"),
      await cue.boundingBox(),
    );
  }
  await page.setViewportSize({width:390,height:844});
  const turns = await page.evaluate(async () => {
    const { navigatorFor } = await import("./navigation.js");
    const { race } = await import("./race.js");
    const state = race();
    const node = document.createElement("aside");
    const update = navigatorFor(node);
    return [16690, 15955, 15992, 16020, 0].map((s, i) => {
      state.p.s = s;
      update(state, i * 200);
      const card = node.querySelector("#turn-guide");
      if (node.querySelector("#turn-arc").hasAttribute("d") === card.hidden)
        throw new Error("Turn highlight out of sync");
      return card.hidden ? null : card.querySelector("path").getAttribute("transform").includes("scale(-1");
    });
  });
  assert.deepEqual(turns, [true, true, false, true, null]);
  console.log(errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
