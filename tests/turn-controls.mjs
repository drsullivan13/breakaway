import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "./browser.mjs";
const old = global.fetch;
global.fetch = fetchAsset;
const { race } = await import("../race.js");
global.fetch = old;
const r = race();
for (const q of r.group) q.s += 25570;
r.p.x = 0;
r.time = 3370;
r.wind = 1;
for (const q of r.group) q.v = 14;
r.power = 260;
const browser = await launchBrowser();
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
  await page.addInitScript(manualRaceFrames);
  await page.addInitScript((saved) => {
    localStorage.setItem("breakaway-stage17-v1", saved);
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
  const labels = await page.evaluate(async () => {
    const { navigatorFor } = await import("../navigation.js");
    const { race, stationAfter } = await import("../race.js");
    const state = race();
    state.direct = true;
    state.group.splice(1);
    const node = document.createElement("aside");
    const update = navigatorFor(node);
    const card = node.querySelector("#turn-guide");
    return [85, 70, 55, 40, 35, 35, 30].map((distance, i) => {
      state.brake = i === 4 ? 0.25 : i > 4 ? 1 : 0;
      state.braking = i >= 4 ? 2 : 0;
      Object.assign(state.p, {
        s: stationAfter(16730, -distance), x: 0, v: i === 6 ? 6 : 15,
      });
      update(state, i * 200);
      return [card.querySelector("b").textContent, !!card.querySelector("em").style.color];
    });
  });
  assert.deepEqual(labels, [
    ["Brake in 3 s", false], ["Brake in 2 s", false], ["Brake in 1 s", false],
    ["Brake now", false], ["Brake harder", false], ["Braking · 35 m", false], ["Braking · 30 m", true],
  ]);
  const turns = await page.evaluate(async () => {
    const { navigatorFor } = await import("../navigation.js");
    const { race } = await import("../race.js");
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
  const mutations = await page.evaluate(async () => {
    const { navigatorFor } = await import("../navigation.js");
    const { race } = await import("../race.js");
    const state = race();
    const node = document.createElement("aside");
    const update = navigatorFor(node);
    const rival = state.group[8];
    state.group.splice(0, state.group.length, state.p, rival);
    state.p.s = 25570;
    rival.s = 25600;
    update(state, 0);
    const observer = new MutationObserver(() => {});
    observer.observe(node, { subtree: true, attributes: true, childList: true });
    for (let i = 1; i <= 100; i++) update(state, i * 200);
    const idle = observer.takeRecords().length;
    rival.s += 25;
    update(state, 20200);
    const moved = observer.takeRecords().map((entry) => entry.target.id);
    state.braking = 1;
    update(state, 20400);
    const phase = node.querySelector("#turn-guide b").textContent;
    state.rear = true;
    update(state, 20600);
    const hidden = node.querySelector("#turn-guide").hidden;
    state.rear = false;
    update(state, 20800);
    const visible = node.querySelector("#turn-arc").hasAttribute("d");
    observer.disconnect();
    return { idle, moved, phase, hidden, visible };
  });
  assert.equal(mutations.idle, 0);
  assert.deepEqual(mutations.moved, ["others"]);
  assert.match(mutations.phase, /Braking/);
  assert(mutations.hidden && mutations.visible);
  console.log(errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
