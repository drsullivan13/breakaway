import assert from "node:assert/strict";
import { launchBrowser, manualRaceFrames } from "../helpers/browser.mjs";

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
  await page.goto("http://localhost:3000/?practice=descent");
  await page.tap("#start");
  await page.waitForSelector("#hud");
  const runs = await page.evaluate(() => {
    let now = performance.now();
    for (let i = 0; i <= 16; i++) window.ride((now += 250));
    const hud = document.querySelector("#hud");
    hud.setPointerCapture = () => {};
    const stick = document.querySelector("#stick");
    const base = stick.getBoundingClientRect();
    const x = base.left + base.width / 2, y = base.top + base.height / 2;
    const radius = (base.width - stick.querySelector("i").getBoundingClientRect().width) / 2;
    const results = [];
    const tick = window.sim.tick;
    let sprint = 0, work = 0;
    window.sim.tick = function (dt) {
      work += (this.power - 310) * dt;
      if (this.sprinting) sprint += dt;
      return tick.call(this, dt);
    };
    for (const hz of [8, 30, 60, 120, 144]) {
      for (const code of ["KeyW", "KeyS", "push", "ease", "ShiftLeft", "ShiftRight", "sprint"]) {
        const start = now;
        window.sim.power = 310;
        sprint = work = 0;
        const key = code.startsWith("Key") || code.startsWith("Shift");
        const events = key
          ? [
              [23, "keydown"],
              [83, "keyup"],
            ]
          : [
              [10, "pointerdown"],
              [23, "pointermove"],
              [83, "pointerup"],
            ];
        for (let frame = 1; frame <= Math.ceil(hz / 8); frame++) {
          now = start + (frame * 1000) / hz;
          while (events.length && start + events[0][0] <= now) {
            const [offset, type] = events.shift();
            const e = key
              ? new KeyboardEvent(type, { code })
              : new PointerEvent(type, {
                  pointerId: 7,
                  pointerType: "touch",
                  button: 0,
                  bubbles: true,
                  clientX: x,
                  clientY: y + radius * (type === "pointerdown" ? 0 : code === "push" ? -0.7 : code === "sprint" ? -1 : 0.58),
                });
            Object.defineProperty(e, "timeStamp", { value: start + offset });
            (key ? window : stick).dispatchEvent(e);
          }
          window.ride(now);
        }
        results.push({ hz, code, sprint, work, seconds: (now - start) / 1000, delta: window.sim.power - 310 });
      }
    }
    return results;
  });
  console.table(runs);
  assert.deepEqual(errors, []);
  for (const { code, delta, sprint, work, seconds } of runs) {
    if (code === "sprint" || code.startsWith("Shift")) {
      assert(Math.abs(sprint - 0.06) < 1e-6);
      assert.equal(delta, 0);
      continue;
    }
    assert.equal(sprint, 0);
    const sign = code === "KeyW" || code === "push" ? 1 : -1;
    const expected = sign * (360 * 0.06 + (code.startsWith("Key") ? 10 : 0));
    assert(Math.abs(delta - expected) < 1e-6);
    if (!code.startsWith("Key")) {
      // Area under the requested power curve: a 60 ms ramp, followed
      // by a constant setting. Nothing before the 23 ms touch move.
      const area = delta * (seconds - 0.083 + 0.03);
      assert(Math.abs(work - area) < 1e-6);
    }
  }
} finally {
  await browser.close();
}
