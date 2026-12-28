import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const dir = "../scratch/portet-bunch";
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 896, height: 576 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js"),
      { setup } = await import("./climb-scenario.mjs"),
      { pursuitMarker, pursuitTracker } = await import("./pursuit.js");
    const { r, c, q } = setup(race);
    r.followId = null;
    r.camera = "shoulder";
    const draw = await create("performance", 55000);
    const mark = document.querySelector("#mark");
    document.body.appendChild(mark);
    for (const n of document.querySelectorAll("body>*:not(canvas):not(#mark)"))
      n.hidden = true;
    const track = pursuitTracker(),
      show = pursuitMarker(mark);
    for (let i = 0; i < 310; i++) r.tick(0.05);
    draw(r, 1, false);
    window.snap = () => {
      r.tick(0.05);
      const cue = track(r, r.bridgeTarget()),
        point = draw(r, 0.05, false, cue?.id ?? null);
      show(cue, point, innerWidth, innerHeight);
      return [r.time, cue?.label, !mark.hidden, mark.disabled, c.s - q.s];
    };
  });
  await page.waitForLoadState("networkidle");
  const seen = new Set();
  for (let i = 0; i < 140; i++) {
    const [time, label, visible, disabled, gap] = await page.evaluate(() =>
      window.snap(),
    );
    assert.deepEqual(errors, []);
    if (visible) {
      seen.add(label);
      assert.equal(disabled, label !== "Attack");
    }
    if (i % 10 === 0) console.log(i, time, label, visible, gap);
    await page.screenshot({ path: dir + "/" + i + ".jpg", quality: 96 });
  }
  for (const label of ["Pacing", "Peeling off", "Attack"])
    assert(seen.has(label), label);
} finally {
  await browser.close();
}
execFileSync("ffmpeg", [
  "-loglevel",
  "error",
  "-y",
  "-framerate",
  "20",
  "-i",
  dir + "/%d.jpg",
  "-frames:v",
  "140",
  "-c:v",
  "libx264",
  "-crf",
  "16",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  "../Breakaway-Portet.mp4",
]);
