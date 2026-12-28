// Measure the real frame loop, including the clock, HUD, scene and browser.
// An optional directory supplies a matching app.js and engine.js for comparison.
import { launchBrowser } from "./browser.mjs";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 610 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const dir = process.argv[2] ?? ".";
  for (const file of ["app.js", "engine.js"]) {
    const source = readFileSync(join(dir, file), "utf8");
    await page.route("**/" + file, (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body:
          source + (file === "app.js" ? "\nwindow.stageTime=()=>r?.time;" : ""),
      }),
    );
  }
  await page.goto("http://localhost:3000");
  await page.click("#start", { timeout: 60000 });
  await page.waitForFunction(() => window.stageTime?.() > 0, null, {
    timeout: 90000,
  });
  const stats = await page.evaluate(async () => {
    const canvas = document.querySelector("canvas");
    const gl = canvas.getContext("webgl2");
    const debug = gl.getExtension("WEBGL_debug_renderer_info");
    const frames = [];
    for (let i = 0; i < 25; i++) {
      const t = await new Promise(requestAnimationFrame);
      frames.push({
        t,
        time: window.stageTime(),
        width: canvas.width,
        height: canvas.height,
      });
    }
    const measured = frames.slice(4);
    const first = measured[0],
      last = measured.at(-1);
    const seconds = (last.t - first.t) / 1000;
    const durations = measured
      .slice(1)
      .map((frame, i) => frame.t - measured[i].t)
      .sort((a, b) => a - b);
    return {
      renderer: debug
        ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)
        : "unknown",
      quality: canvas.dataset.quality,
      initial: [frames[0].width, frames[0].height],
      final: [last.width, last.height],
      fps: durations.length / seconds,
      p95Ms: durations[Math.ceil(0.95 * durations.length) - 1],
      realSeconds: seconds,
      simulatedSeconds: last.time - first.time,
      clockRatio: (last.time - first.time) / seconds,
    };
  });
  console.log(stats);
  assert.deepEqual(errors, []);
  assert(stats.simulatedSeconds > 0 && stats.final.every((n) => n > 0));
} finally {
  await browser.close();
}
