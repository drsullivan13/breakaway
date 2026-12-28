import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { launchBrowser } from "./browser.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  // Exercise the actual buttons without starting the game or loading graphics.
  const html = readFileSync("index.html", "utf8");
  await page.route("**/buttons.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""),
    }),
  );
  await page.goto("http://localhost:3000/buttons.html");
  const result = await page.evaluate(async () => {
    const { raceControls } = await import("./race-controls.js");
    const buttons = [...document.querySelectorAll("[data-code]")];
    const notice = document.querySelector("#notice");
    const refresh = raceControls(buttons, notice);
    const r = {
      p: { s: 12 },
      followId: 16,
      bridgeId: null,
      tuck: false,
      bottles: 2,
      gels: 3,
    };
    const team = { supply: 2, mission: null, job: "pace" };
    const keys = new Set();
    const target = { id: 9, s: 37, attacking: true };
    const button = (code) => buttons.find((b) => b.dataset.code === code);
    const update = () =>
      refresh(r, keys, target, team, "Drink now", "Drink now");
    update();
    const observer = new MutationObserver(() => {});
    for (const el of [...buttons, notice])
      observer.observe(el, {
        attributes: true,
        childList: true,
        subtree: true,
        characterData: true,
      });
    for (let i = 0; i < 1000; i++) update();
    const idle = observer.takeRecords().length;
    target.s++;
    update();
    const gapUpdates = observer.takeRecords().map((m) => m.target.id);
    r.bridgeId = target.id;
    team.job = "supply";
    r.bottles--;
    keys.add("ArrowLeft");
    update();
    const bridge = button("KeyA");
    const active = [
      bridge.textContent,
      bridge.getAttribute("aria-pressed"),
      button("KeyW").textContent,
      button("KeyD").textContent,
      button("KeyB").getAttribute("aria-pressed"),
      button("ArrowLeft").classList.contains("active"),
    ];
    r.bridgeId = null;
    refresh(r, keys, null, team, "", "");
    return { idle, gapUpdates, active, hidden: bridge.hidden };
  });
  assert.deepEqual(result, {
    idle: 0,
    gapUpdates: ["bridge"],
    active: ["Cancel #10 · 26 m", "true", "#1", "Drink 1", "true", true],
    hidden: true,
  });
  const profile = await page.evaluate(async () => {
    const { dashboard } = await import("./telemetry.js");
    const { race } = await import("./race.js");
    const r = race();
    const host = document.querySelector("#raceboard");
    const render = dashboard(host);
    const clip = host.querySelector("rect");
    const line = host.querySelector("path[clip-path]");
    render(r, 0);
    const first = clip.width.baseVal.value;
    const observer = new MutationObserver(() => {});
    observer.observe(line, { attributes: true });
    r.p.s += 100;
    render(r, 250);
    return {
      teammates: r.teammates.length,
      advanced: clip.width.baseVal.value > first,
      geometryWrites: observer.takeRecords().length,
    };
  });
  assert.deepEqual(profile, { teammates: 7, advanced: true, geometryWrites: 0 });
  console.log(
    "1000 stable refreshes produced zero control mutations. Gap update touched only Bridge.",
  );
} finally {
  await browser.close();
}
