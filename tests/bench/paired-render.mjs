// Alternate two renderers on the same simulation states. This measures
// completed draws with a blocking pixel read. Use perf.mjs for live FPS.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { launchBrowser } from "../helpers/browser.mjs";
import { trackTerrainPhotos, waitForTerrain } from "../helpers/terrain-photos.mjs";

const file = process.argv[2];
assert(file, "Pass a reference engine.js as the first argument");
const high = process.argv.includes("--high");
const viewport = high
  ? { width: 1024, height: 600 }
  : { width: 390, height: 844 };
const errors = [];

async function setup(browser, source) {
  const page = await browser.newPage({
    viewport,
    hasTouch: !high,
    isMobile: !high,
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  const body = readFileSync(source);
  await page.route("**/engine.js", (route) =>
    route.fulfill({ contentType: "text/javascript", body }),
  );
  await page.addInitScript(trackTerrainPhotos);
  await page.addInitScript(() => {
    let seed = 1303;
    Math.random = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  });
  await page.goto("http://localhost:3000/");
  await page.evaluate(
    async (mode) => {
      const { create } = await import("/engine.js");
      const { race } = await import("/race.js");
      const { descentPractice, descentStart } =
        await import("/practice/descent-practice.js");
      const draw = await create(mode, descentStart);
      const gl = document.querySelector("canvas").getContext("webgl2");
      const pixel = new Uint8Array(4);
      let r;
      window.stageScene = ([station, weather]) => {
        r = race();
        r.camera = "chase";
        r.weather = weather;
        if (station >= descentStart) {
          descentPractice(r);
          r.action("KeyW");
          while (r.p.s < station && r.time < 30) r.tick(1 / 60);
          if (r.p.s < station) throw Error("Missed the bend");
        } else {
          for (const q of r.group) q.s += station;
          for (let i = 0; i < 40; i++) r.tick(1 / 60);
        }
        draw.reset?.();
        draw(r, 1, false);
      };
      window.drawPair = () => {
        const times = [];
        for (let i = 0; i < 2; i++) {
          r.tick(1 / 60);
          const start = performance.now();
          draw(r, 1 / 60, false);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
          times.push(performance.now() - start);
          if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL draw failed");
        }
        return {
          times,
          state: [
            gl.drawingBufferWidth,
            gl.drawingBufferHeight,
            r.p.s,
            r.p.x,
            r.p.v,
          ],
        };
      };
    },
    high ? "high" : "performance",
  );
  return page;
}

function median(a) {
  a.sort((x, y) => x - y);
  return ((a[a.length / 2 - 1] + a[a.length / 2]) / 2).toFixed(1);
}
const browser = await launchBrowser();
try {
  const pages = [await setup(browser, file), await setup(browser, "dist/engine.js")];
  for (const [scene, s, w] of [
    ["Peyragudes", 16728, 0],
    ["Forest", 3420, 0],
    ["Rain", 16726, 1],
  ]) {
    for (const page of pages) {
      await page.bringToFront();
      await page.evaluate((args) => window.stageScene(args), [s, w]);
      await page.waitForLoadState("networkidle");
      await waitForTerrain(page);
      await page.evaluate(() => window.drawPair());
    }
    const times = [[], []];
    // Reverse the order every round to distribute first-draw costs.
    for (let i = 0; i < 6; i++) {
      let previous;
      for (const j of i % 2 ? [1, 0] : [0, 1]) {
        const page = pages[j];
        await page.bringToFront();
        const sample = await page.evaluate(() => window.drawPair());
        assert.deepEqual(errors, []);
        if (previous) assert.deepEqual(sample.state, previous);
        previous = sample.state;
        times[j].push(...sample.times);
      }
    }
    console.log(scene, "median ms", ...times.map(median));
  }
} finally {
  await browser.close();
}
