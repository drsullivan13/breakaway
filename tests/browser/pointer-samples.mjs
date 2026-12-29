import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "../helpers/browser.mjs";

// Use the game's actual controls and physics. Reproduce the browser
// delivering one turn, reversal and brake release in a single event.
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.addInitScript(manualRaceFrames);
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: "export async function create(){return r => {window.sim = r; return null}}",
    }),
  );
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  async function run(mode, type, query) {
    await page.goto("http://localhost:3000/" + query);
    await page.tap("#start");
    await page.waitForSelector("#hud");
    return page.evaluate(
      ([mode, type]) => {
        let now = performance.now();
        for (let i = 0; i <= 16; i++) window.ride((now += 250));
        const hud = document.querySelector("#hud");
        const stick = document.querySelector("#stick");
        const base = stick.getBoundingClientRect();
        const centreX = base.left + base.width / 2, centreY = base.top + base.height / 2;
        let captured = false;
        hud.setPointerCapture = () => {
          captured = true;
        };
        hud.hasPointerCapture = () => captured;
        hud.releasePointerCapture = () => {
          captured = false;
        };
        function event(name, [time, x, y]) {
          const e = new PointerEvent(name, {
            pointerId: 42,
            pointerType: type,
            button: 0,
            bubbles: true,
            clientX: centreX + x,
            clientY: centreY + y,
          });
          Object.defineProperty(e, "timeStamp", { value: now + time });
          return e;
        }
        const points = [
          [12, 66, 0],
          [36, 51, 48],
          [67, -47, 48],
          [91, 0, 0],
        ];
        stick.dispatchEvent(event("pointerdown", [2, 0, 0]));
        const moves = points.map((p) => event("pointermove", p));
        if (mode === "batched") {
          const last = event("pointermove", points.at(-1));
          Object.defineProperty(last, "getCoalescedEvents", {
            value: () => moves,
          });
          hud.dispatchEvent(last);
        } else if (mode === "separate") {
          for (const e of moves) {
            Object.defineProperty(e, "getCoalescedEvents", {
              value: undefined,
            });
            hud.dispatchEvent(e);
          }
        }
        hud.dispatchEvent(event("pointerup", [106, 0, 0]));
        window.ride((now += 125));
        const { p, steer, brake } = window.sim;
        return {
          x: p.x,
          across: p.crossSpeed,
          bank: p.bank,
          v: p.v,
          lever: p.lever,
          steer,
          brake,
          captured,
        };
      },
      [mode, type],
    );
  }
  for (const [type, query] of [
    ["touch", ""],
    ["touch", "?practice=descent"],
    ["mouse", "?practice=descent"],
    ["pen", "?practice=descent"],
  ]) {
    const single = await run("separate", type, query);
    const batch = await run("batched", type, query);
    console.log(type, query, { single, batch });
    assert.deepEqual(errors, []);
    assert(single.lever > 0 && single.bank !== 0);
    assert(!single.captured && !single.steer && !single.brake);
    assert.deepEqual(batch, single);
  }
} finally {
  await browser.close();
}
