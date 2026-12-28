import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const snapshots = [];
const wheel = process.argv.includes("--wheel");
const original = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = original;
const r = race();
for (let i = 0; i < 120000 && !r.p.finish; i++) {
  if (r.water < 0.5) r.action("KeyD");
  if (r.food < 0.5) r.action("KeyF");
  if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
  if (wheel && i % 40 === 0 && r.followId === null) r.action("KeyW");
  r.tick(0.125);
  const target = (wheel ? [7000, 31000, 61000] : [3420, 19120, 61994])[
    snapshots.length
  ];
  if (r.p.s >= target) snapshots.push([target, JSON.parse(r.checkpoint())]);
  if (snapshots.length === 3) break;
}
assert.equal(snapshots.length, 3);
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const draw = await create("high");
    document
      .querySelectorAll("body>*:not(canvas)")
      .forEach((el) => (el.hidden = true));
    window.replay = (saved) => {
      const r = race(saved);
      r.tick(0.01);
      draw(r, 1);
      return [
        r.p.s,
        r.rank,
        r.group.filter((q) => q.s > r.p.s && q.s < r.p.s + 100).length,
      ];
    };
  });
  for (const [target, saved] of snapshots) {
    console.log(await page.evaluate((data) => window.replay(data), saved));
    await page.waitForLoadState("networkidle");
    await page.evaluate((data) => window.replay(data), saved);
    await page.screenshot({
      path: "../scratch/stage-" + target + ".jpg",
      quality: 95,
    });
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
}
