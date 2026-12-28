import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of process.env.MODE
    ? [process.env.MODE]
    : ["high", "performance"]) {
    const page = await browser.newPage({
      viewport: { width: 1056, height: 600 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 600));
    });
    if (process.argv[2])
      await page.route("**/engine.js", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(process.argv[2]),
        }),
      );
    if (process.env.RIDGE_SOURCE)
      await page.route(/\/(compact\/)?ridges\/\d+\.jpg$/, (route) =>
        route.fulfill({
          path:
            process.env.RIDGE_SOURCE + new URL(route.request().url()).pathname,
          contentType: "image/jpeg",
        }),
      );
    await page.addInitScript(() => {
      let fetch = window.fetch;
      const decode = window.createImageBitmap;
      const tiles = new WeakSet();
      window.loading = 0;
      window.decoded = 0;
      window.fetch = async (...args) => {
        if (!/^(?:compact\/)?(valley|ridges)\//.test(String(args[0])))
          return fetch(...args);
        loading++;
        try {
          const res = await fetch(...args);
          const blob = res.blob.bind(res);
          res.blob = async () => {
            const data = await blob();
            tiles.add(data);
            return data;
          };
          return res;
        } catch (e) {
          loading--;
          throw e;
        }
      };
      window.createImageBitmap = async (...args) => {
        const terrain = tiles.has(args[0]);
        try {
          const b = await decode(...args);
          if (terrain) decoded++;
          return b;
        } finally {
          if (terrain) loading--;
        }
      };
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(
      async ({ mode, solo }) => {
        const { create } = await import("./engine.js"),
          { race } = await import("./race.js");
        const draw = await create(mode);
        const r = race();
        if (solo) r.group.splice(1);
        document
          .querySelectorAll("body>*:not(canvas)")
          .forEach((n) => (n.hidden = true));
        window.shot = (s, w) => {
          const d = s - r.p.s;
          for (const q of r.group) q.s += d;
          r.weather = w;
          draw(r, 1, false);
        };
      },
      { mode, solo: !!process.env.SOLO },
    );
    for (const [s, w] of process.env.STATIONS
      ? process.env.STATIONS.split(",").map((s) => [
          Number(s),
          Number(process.env.WEATHER || 0),
        ])
      : mode === "high"
        ? [
            [45085, 0],
            [48100, 0],
            [4695, 0],
            [28870, 0],
            [41860, 2],
          ]
        : [
            [45085, 0],
            [4695, 0],
            [48100, 1],
          ]) {
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      // Network idle can resolve before a later tile request or bitmap decode.
      await page.waitForFunction(() => loading === 0 && decoded > 0);
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.screenshot({
        path:
          "../scratch/village-" +
          (process.argv[2] ? "old-" : "") +
          mode +
          "-" +
          s +
          ".jpg",
        quality: 96,
      });
      assert.deepEqual(errors, []);
      console.log(mode, s);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
