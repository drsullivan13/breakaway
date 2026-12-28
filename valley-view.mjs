import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of ["high", "performance"]) {
    const page = await browser.newPage({
      viewport: { width: 960, height: 540 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 600));
    });
    if (process.argv[2])
      for (const [file, original] of [
        ["near.bin", "before-ign.bin"],
        ["canopy.bin", "before-canopy.bin"],
      ])
        await page.route("**/" + file, (r) =>
          r.fulfill({ body: fs.readFileSync("../scratch/" + original) }),
        );
    if (process.argv[2])
      await page.route("**/engine.js", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(process.argv[2]),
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
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode);
      const r = race();
      for (const q of r.group) q.s = -3 * q.id;
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((n) => (n.hidden = true));
      window.shot = (s, w) => {
        const d = s - r.p.s;
        for (const q of r.group) q.s += d;
        r.weather = w;
        draw(r, 1, false);
      };
    }, mode);
    for (const [s, w] of mode === "high"
      ? [
          [14430, 0],
          [61300, 0],
          [52611, 0],
          [52710, 0],
          [34420, 0],
          [48100, 0],
          [32820, 0],
          [13100, 0],
          [63970, 0],
        ]
      : [
          [14430, 0],
          [61300, 0],
          [52611, 0],
          [52710, 0],
          [34420, 0],
          [32820, 0],
          [63970, 2],
        ]) {
      if (
        process.env.STATIONS &&
        !process.env.STATIONS.split(",").includes(String(s))
      )
        continue;
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.waitForFunction(() => loading === 0 && decoded > 0);
      console.log("decoded", await page.evaluate(() => decoded));
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.screenshot({
        path:
          "../scratch/valley-" +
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
