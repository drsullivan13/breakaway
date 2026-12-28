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
    await page.goto("http://localhost:3000");
    const tracks = !!process.env.TRACKS;
    await page.evaluate(
      async ([mode, tracks]) => {
        const { create } = await import("./engine.js"),
          { race } = await import("./race.js");
        const draw = await create(mode);
        const r = race();
        document
          .querySelectorAll("body>*:not(canvas)")
          .forEach((n) => (n.hidden = true));
        let last;
        window.shot = (s, w) => {
          if (tracks && s === last) {
            for (let i = 0; i < 80; i++) {
              draw.sampleSnow?.(r);
              r.tick(0.05);
            }
            draw(r, 1, false);
            return;
          }
          last = s;
          const d = s - r.p.s;
          for (const q of r.group) q.s += d;
          r.weather = w;
          draw(r, 1, false);
        };
      },
      [mode, tracks],
    );
    for (const s of (process.env.STATIONS || "63970,61300")
      .split(",")
      .map(Number)) {
      const w = Number(process.env.WEATHER ?? 2);
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.waitForLoadState("networkidle");
      await page.evaluate(([s, w]) => window.shot(s, w), [s, w]);
      await page.screenshot({
        path:
          (tracks
            ? "../scratch/ruts-"
            : w === 2
              ? "../scratch/powder-"
              : "../scratch/bank-" + w + "-") +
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
