import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { serveModule, launchBrowser } from "../helpers/browser.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  // Exercise the actual buttons without starting the game or loading graphics.
  const html = readFileSync("public/index.html", "utf8");
  await page.route("**/buttons.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""),
    }),
  );
  await serveModule(page, "tests/helpers/wind-scenario.mjs");
  await page.goto("http://localhost:3000/buttons.html");
  const result = await page.evaluate(async () => {
    const { raceControls } = await import("/input/race-controls.js");
    const buttons = [...document.querySelectorAll("[data-code]")];
    const notice = document.querySelector("#notice");
    const refresh = raceControls(buttons, notice);
    const r = {
      p: { s: 12 },
      gapMetres(q) { return (q.s - this.p.s) * 0.75; },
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
    active: ["Cancel #10 · 20 m", "true", "#1", "Drink 1", "true", true],
    hidden: true,
  });
  const readouts = await page.evaluate(async () => {
    const { nutritionCue } = await import("/sim/nutrition.js");
    const { dashboard } = await import("/ui/telemetry.js");
    const { raceReadouts } = await import("/ui/race-readouts.js");
    const { race } = await import("/race.js");
    const { windLine } = await import("/tests/helpers/wind-scenario.mjs");
    const r = windLine(race, 1);
    const get = (selector) => document.querySelector(selector);
    let clocks = 0;
    const refresh = raceReadouts(
      get("#numbers"),
      get("#progress"),
      get("#speed"),
      get("#meters"),
      () => String(++clocks),
    );
    r.p.gear = 2;
    r.p.watts = 300;
    refresh(r, 0);
    const observer = new MutationObserver(() => {});
    observer.observe(get("#hud"), {
      attributes: true,
      childList: true,
      subtree: true,
      characterData: true,
    });
    const scale = get(".draft-scale");
    const wind = get(".wind svg");
    const label = get(".draft-meter").textContent;
    for (let i = 0; i < 1000; i++) refresh(r, 0);
    const idle = observer.takeRecords().length;
    r.p.watts++;
    refresh(r, 0);
    const powerWrites = observer.takeRecords().map((m) => m.type);
    r.brake = 0.7;
    refresh(r, 0);
    const braking = get("#meters").textContent.includes("Brake 70% 420 W");
    r.brake = 0;
    r.group[0].s = r.p.s + 8;
    refresh(r, 0);
    const gap = get(".draft-meter").textContent;
    r.rear = true;
    refresh(r, 0);
    const rear = !get(".draft-meter");
    r.rear = false;
    r.group[0].s = r.p.s + 2.85;
    refresh(r, 0);
    const reused = scale === get(".draft-scale") && wind === get(".wind svg");
    r.wind = 0;
    refresh(r, 0);
    r.direct = true;
    refresh(r, 0);
    const actual = get("#speed small span");
    const reductions = [];
    for (const value of [0.2999, 0.3, 0.44, 0.12]) {
      r.p.draft = value;
      refresh(r, 0);
      reductions.push([actual.textContent, actual.classList.contains("sheltered")]);
    }
    const calmBand = !get(".wind") && get(".draft-scale") === scale &&
      r.shelterBand?.centre === r.group[0].x;
    observer.takeRecords();
    for (let i = 0; i < 1000; i++) refresh(r, 0);
    const steady = observer.takeRecords().length === 0;
    r.group[0].s = r.p.s + 8;
    refresh(r, 0);
    const calm = calmBand && steady && !get(".draft-meter") && !r.shelterBand;
    observer.disconnect();
    const board = dashboard(get("#raceboard"));
    r.practiceStart = 14400;
    r.practiceEnd = 14700;
    r.p.s = 14550;
    r.rank = 1;
    r.gap = () => {
      throw Error("Leader gap is already known");
    };
    const team = r.support();
    const reads = {};
    const stores = { water: 0.3, food: 0.8, pendingWater: 0.2, pendingFood: 0 };
    for (const key of Object.keys(stores)) {
      reads[key] = 0;
      Object.defineProperty(r, key, {
        get() {
          reads[key]++;
          return stores[key];
        },
      });
    }
    const reading = refresh(r, 0);
    board(r, 0, team, reading);
    const shared = {
      cue: nutritionCue(r, team, reading.stores),
      reads: { ...reads },
      distance: get("#raceboard span").textContent,
      matching: get("#numbers").textContent.includes("153 m left"),
      progress: get("#progress").style.width,
      absorbing: get("#meters").textContent.includes("Water 10%↑"),
    };
    stores.pendingWater = 0;
    const next = refresh(r, 0);
    return {
      shared,
      uptake:
        next === reading && get("#meters").textContent.includes("Water 30%　"),
      idle,
      clocks,
      powerWrites,
      label,
      braking,
      gap,
      rear,
      reused,
      calm,
      reductions,
    };
  });
  assert.deepEqual(readouts.shared, {
    reads: { water: 1, food: 1, pendingWater: 1, pendingFood: 1 },
    cue: "Power limited · absorbing",
    distance: "153 m", // 150 station metres here cover 153 m of road, rounded up.
    matching: true,
    progress: "50%",
    absorbing: true,
  });
  assert.deepEqual(readouts.reductions, [
    ["Draft 29%", false], ["Draft 30%", true],
    ["Draft 44%", true], ["Draft 12%", false],
  ]);
  assert(readouts.uptake);
  assert.match(readouts.label, /^#9 /);
  assert.match(readouts.gap, /^#9 Close gap 8\.1 m$/);
  assert.deepEqual(readouts.powerWrites, ["characterData"]);
  assert.equal(readouts.idle, 0);
  assert.equal(readouts.clocks, 1);
  assert(readouts.braking && readouts.rear && readouts.reused && readouts.calm);
  const marker = await page.evaluate(async () => {
    const { pursuitMarker } = await import("/ui/pursuit.js");
    const mark = document.querySelector("#mark");
    const show = pursuitMarker(mark);
    const cue = { state: "attack", label: "Attack", id: 9, bib: 10, gap: 12 };
    const point = { x: 0, y: 0 };
    const update = () => show(cue, point, 1280, 800);
    update();
    const observer = new MutationObserver(() => {});
    observer.observe(mark, {
      subtree: true,
      attributes: true,
      childList: true,
    });
    let pointerCalls = 0;
    const setProperty = mark.style.setProperty.bind(mark.style);
    mark.style.setProperty = (...args) => {
      pointerCalls++;
      setProperty(...args);
    };
    for (let i = 0; i < 1000; i++) update();
    const idle = observer.takeRecords().length;
    const stableCalls = pointerCalls;
    point.x = -1;
    update();
    const offset = mark.style.getPropertyValue("--pointer");
    const wasEnabled = !mark.disabled;
    point.y = 1;
    update();
    observer.takeRecords();
    for (let i = 0; i < 1000; i++) update();
    const hidden = mark.hidden && !observer.takeRecords().length;
    point.x = point.y = 0;
    Object.assign(cue, {
      id: 16,
      bib: 1,
      state: "response",
      label: "Leader chasing",
    });
    update();
    cue.label = "Pacer chasing";
    update();
    return {
      idle,
      stableCalls,
      offset,
      hidden,
      wasEnabled,
      visible: !mark.hidden && mark.disabled,
      label: mark.getAttribute("aria-label"),
      detail: mark.querySelector("span").textContent,
      target: mark.dataset.target,
    };
  });
  assert.deepEqual(marker, {
    idle: 0,
    stableCalls: 0,
    offset: "-68.0px",
    hidden: true,
    wasEnabled: true,
    visible: true,
    label: "Pacer chasing, rider 1",
    detail: "#1 · 12 m",
    target: "16",
  });
  const map = await page.evaluate(async () => {
    const { navigatorFor } = await import("/ui/navigation.js");
    const { race } = await import("/race.js");
    const r = race();
    const host = document.createElement("aside");
    const update = navigatorFor(host);
    const others = host.querySelector("#others");
    const team = host.querySelector("#team");
    const rival = r.group.find((q) => q.team !== 0);
    const mate = r.teammates[0];
    let now = 0;
    function draw(riders) {
      update(r, (now += 200), riders);
      return [others, team].map((path) => path.getAttribute("d"));
    }
    r.p.s = 3420;
    for (const q of r.group) if (q !== r.p) q.s = r.p.s + 40;
    const solo = draw([rival, mate]);
    const observer = new MutationObserver(() => {});
    observer.observe(host, { attributes: true, subtree: true });
    const pack = draw(r.group);
    const redundant = observer.takeRecords().length;
    const cleared = draw([]);
    const restored = draw(r.group);
    // Non-adjacent duplicates must still coalesce when riders overtake.
    const second = { ...rival, s: rival.s + 70 };
    const spread = draw([rival, second, mate, rival, second]);
    const reference = draw([rival, second, mate]);
    return { solo, pack, redundant, cleared, restored, spread, reference };
  });
  assert.match(map.solo[0], /^M-?\d+ -?\d+h\.1$/);
  assert.equal(map.solo[0], map.solo[1]);
  assert.deepEqual(map.pack, map.solo);
  assert.equal(map.redundant, 0);
  assert.deepEqual(map.cleared, ["", ""]);
  assert.deepEqual(map.restored, map.solo);
  assert.deepEqual(map.spread, map.reference);
  assert.equal(map.spread[0].split("M").length, 3);
  const traffic = await page.evaluate(async () => {
    const { draftMeter } = await import("/ui/draft-meter.js");
    const host = document.createElement("div");
    document.body.append(host);
    const draw = draftMeter(host);
    const lane = { low: -2, high: 0.2, limit: 2 };
    draw(true, null, 0, lane);
    const scale = host.querySelector(".draft-scale");
    const band = scale.querySelector("em");
    const right = band.hidden && host.textContent.includes("Right") &&
      scale.style.getPropertyValue("--lane-right") === "55%";
    lane.low = -0.2;
    draw(true, null, 0, lane);
    const boxed = host.textContent.includes("Both sides") &&
      scale.style.getPropertyValue("--lane-left") === "45%";
    const observer = new MutationObserver(() => {});
    observer.observe(host, { subtree: true, attributes: true, childList: true, characterData: true });
    for (let i = 0; i < 1000; i++) draw(true, null, 0, lane);
    const writes = observer.takeRecords().length;
    observer.disconnect();
    draw(true, { id: 8, gap: 3, low: -1, high: 1, limit: 2 }, 0, null);
    const clear = !band.hidden && scale.style.getPropertyValue("--lane-left") === "0%" &&
      scale.style.getPropertyValue("--lane-right") === "100%";
    host.remove();
    return { right, boxed, writes, clear };
  });
  assert.deepEqual(traffic, { right: true, boxed: true, writes: 0, clear: true });

  const profile = await page.evaluate(async () => {
    const { dashboard } = await import("/ui/telemetry.js");
    const { race } = await import("/race.js");
    const r = race();
    const host = document.querySelector("#raceboard");
    const render = dashboard(host);
    const clip = host.querySelector("rect");
    const line = host.querySelector("path[clip-path]");
    render(r, 0);
    const first = clip.width.baseVal.value;
    const observer = new MutationObserver(() => {});
    observer.observe(host, {
      attributes: true,
      childList: true,
      subtree: true,
      characterData: true,
    });
    render(r, 250);
    const idle = observer.takeRecords().length;
    observer.disconnect();
    observer.observe(line, { attributes: true });
    r.p.s += 100;
    render(r, 500);
    return {
      idle,
      teammates: r.teammates.length,
      advanced: clip.width.baseVal.value > first,
      geometryWrites: observer.takeRecords().length,
    };
  });
  assert.deepEqual(profile, {
    idle: 0,
    teammates: 7,
    advanced: true,
    geometryWrites: 0,
  });
  console.log(
    "1,000 stable refreshes made zero control, marker or readout changes. Power and gap updates each touched one node.",
  );
} finally {
  await browser.close();
}
