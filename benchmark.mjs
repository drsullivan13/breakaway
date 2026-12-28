import { chromium } from "playwright-core";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 610 } });
  page.on("pageerror", console.error);
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 500));
  });
  if (process.argv[2])
    await page.route("**/engine.js", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: fs.readFileSync(process.argv[2], "utf8"),
      }),
    );
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js");
    const { race } = await import("./race.js");
    let draw = await create();
    const canvas = document.querySelector("canvas");
    const gl = canvas.getContext("webgl2");
    const counts = {};
    for (const key of [
      "drawElements",
      "drawElementsInstanced",
      "drawArrays",
      "drawArraysInstanced",
    ]) {
      const old = gl[key].bind(gl);
      gl[key] = (...args) => {
        const n = key.includes("Elements") ? args[1] : args[2],
          k = key.includes("Instanced") ? args.at(-1) : 1;
        counts[n] = (counts[n] || 0) + (n * k) / 3;
        return old(...args);
      };
    }
    document
      .querySelectorAll("body>*:not(canvas)")
      .forEach((e) => (e.hidden = true));
    window.run = async (s, number) => {
      const r = race();
      for (let q of r.group) q.s += s;
      for (const k in counts) delete counts[k];
      let t = [],
        cost = [];
      for (let i = 0; i < number + 8; i++) {
        await new Promise(requestAnimationFrame);
        let now = performance.now();
        r.tick(1 / 60);
        draw(r, 1 / 60, false);
        cost.push(performance.now() - now);
        t.push(now);
      }
      const n = t.length - 1;
      const mean = (t[n] - t[7]) / number;
      const p95 = t
        .slice(8)
        .map((v, i) => v - t[i + 7])
        .sort((a, b) => a - b)[Math.ceil(number * 0.95) - 1];
      const triangles = Math.round(
        Object.values(counts).reduce((x, y) => x + y, 0) / t.length,
      );
      return {
        s,
        frameMs: +mean.toFixed(2),
        p95: +p95.toFixed(2),
        fps: +(1000 / mean).toFixed(1),
        mainThread: +(
          cost.slice(8).reduce((x, y) => x + y, 0) / number
        ).toFixed(2),
        triangles,
        top: Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([a, b]) => [+a, Math.round(b / t.length)]),
      };
    };
  });
  for (const s of [20, 3420, 61300]) {
    console.log(await page.evaluate(([s, n]) => window.run(s, n), [s, 36]));
  }
} finally {
  await browser.close();
}
