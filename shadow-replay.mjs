import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
function scenario(race) {
  const r = race();
  const group = [0, 10, 27, 40, 37, 59, 64, 102, 135, 153];
  for (const q of r.group) {
    const slot = group.indexOf(q.id);
    q.s =
      slot < 0
        ? 62000 - q.id * 2
        : 62718 + 3.55 * Math.floor(slot / 2) + 0.6 * (slot % 2);
    q.x = slot % 2 ? -1.14 : 0.26;
    q.v = 5.3;
  }
  r.power = 470;
  return r;
}
const original = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = original;
const shots = [JSON.parse(scenario(race).checkpoint())];
const dir = "../scratch/rider-shadows";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const [scene, saved] of shots.entries()) {
    const page = await b.newPage({ viewport: { width: 1280, height: 722 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 500));
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(
      async ({ scene, saved }) => {
        const { create } = await import("./engine.js"),
          { race } = await import("./race.js");
        const r = race(saved),
          draw = await create("performance", r.p.s);
        const canvas = document.querySelector("canvas");
        r.camera = "shoulder";
        draw(r, 1);
        window.capture = (i) => {
          if (!i) draw(r, 1, false);
          r.tick(1 / 48);
          r.tick(1 / 48);
          draw(r, 1 / 24, false);
          return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
        };
      },
      { scene, saved },
    );
    await page.waitForLoadState("networkidle");
    for (let i = 0; i < 96; i++) {
      const data = await page.evaluate((i) => window.capture(i), i);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        dir + "/" + String(scene * 96 + i).padStart(3, "0") + ".jpg",
        Buffer.from(data, "base64"),
      );
      if (i % 25 === 0) console.log(scene, i);
    }
    await page.close();
  }
} finally {
  await b.close();
}
execFileSync("ffmpeg", [
  "-loglevel",
  "error",
  "-y",
  "-framerate",
  "24",
  "-i",
  dir + "/%03d.jpg",
  "-frames:v",
  "96",
  "-c:v",
  "libx264",
  "-preset",
  "fast",
  "-crf",
  "17",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  "../Breakaway-shadows.mp4",
]);
