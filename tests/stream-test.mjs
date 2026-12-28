import assert from "node:assert/strict";
import { launchBrowser } from "./browser.mjs";
import fs from "node:fs";
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 610 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  const legacy = !!process.argv[2];
  if (legacy)
    await page.route("**/engine.js", (r) =>
      r.fulfill({
        contentType: "text/javascript",
        body: fs.readFileSync(process.argv[2], "utf8"),
      }),
    );
  await page.goto("http://localhost:3000");
  const stats = await page.evaluate(async () => {
    const { create } = await import("../engine.js"),
      { race } = await import("../race.js");
    const draw = await create("performance"),
      r = race(),
      canvas = document.querySelector("canvas");
    document
      .querySelectorAll("body>*:not(canvas)")
      .forEach((n) => (n.hidden = true));
    const gl = canvas.getContext("webgl2");
    let start;
    const read = () => {
      const pixel = new Uint8Array(4);
      gl.readPixels(
        canvas.width >> 1,
        canvas.height >> 1,
        1,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixel,
      );
      if (!(pixel[0] + pixel[1] + pixel[2]))
        throw Error("Empty centre after resize");
      if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL error");
    };
    function jump(s) {
      const offset = s - r.p.s;
      for (const q of r.group) q.s += offset;
    }
    jump(3508);
    const times = [],
      changes = [],
      work = [];
    let then = 0, stalls = 0;
    for (let i = 0; i < 85; i++) {
      const now = await new Promise(requestAnimationFrame);
      const dt = then ? Math.min(0.25, (now - then) / 1000) : 1 / 60;
      stalls = dt >= 0.125 ? stalls + 1 : 0;
      if (i >= 45) times.push(now - then);
      then = now;
      for (let j = 0; j < 4; j++) r.tick(dt / 4);
      const w = canvas.width;
      const t = performance.now();
      draw(r, dt);
      work.push(performance.now() - t);
      // First draw allocates the buffer from the default 300 px canvas.
      if (i === 0) start = canvas.width;
      else if (canvas.width !== w) {
        changes.push([i + 1, canvas.width, stalls]);
        read();
      }
    }
    // On fast GPUs the sample may end just short of the chunk boundary.
    // Exercise that transition separately without changing the timed run.
    const timedEnd = r.p.s;
    if (timedEnd <= 3520) {
      jump(3521);
      draw(r, 1);
    }
    const end = r.p.s;
    read();
    window.checkResize = () => {
      for (const [s, w] of [
        [4900, 2],
        [61300, 1],
        [64990, 0],
        [20, 0],
      ]) {
        jump(s);
        r.weather = w;
        draw(r, 1);
        read();
      }
      return [
        canvas.clientWidth,
        canvas.clientHeight,
        canvas.width,
        canvas.height,
      ];
    };
    return {
      start,
      timedEnd,
      changes,
      end,
      ms: +(times.reduce((a, b) => a + b) / times.length).toFixed(2),
      p95: times.sort((a, b) => a - b)[37],
      maxCPU: +Math.max(...work.slice(10)).toFixed(2),
    };
  });
  console.log(stats);
  assert(stats.end > 3520);
  if (!legacy && stats.changes.length) {
    const [frame, width, stalls] = stats.changes[0];
    if (frame < 20) {
      assert.equal(stalls, 4);
      assert.equal(width, Math.floor(960 * 0.55));
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(
    () => document.querySelector("canvas").clientWidth === 390,
  );
  const size = await page.evaluate(() => window.checkResize());
  console.log("portrait", size);
  assert.deepEqual(size.slice(0, 2), [390, 844]);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
