import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const original = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = original;
const r = race();
const climb = process.argv.includes("--climb");
for (const rider of r.group) {
  rider.s =
    (climb ? 61000 : 3427) + (rider.id < 4 ? rider.id * 4 : -rider.id * 3);
  rider.v = climb ? 5.1 : 8.5;
}
r.time = climb ? 8450 : 425;
r.power = 550;
const shots = [JSON.parse(r.checkpoint())];
const dir = climb ? "../scratch/climb-frames" : "../scratch/trees-frames";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const [scene, saved] of shots.entries()) {
    const page = await b.newPage({ viewport: { width: 896, height: 560 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 500));
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(
      async ({ scene, saved, climb }) => {
        const { create } = await import("./engine.js"),
          { race } = await import("./race.js");
        const r = race(saved),
          draw = await create("performance");
        const canvas = document.querySelector("canvas");
        r.camera = climb ? "shoulder" : "chase";
        draw(r, 1);
        window.position = () => r.p.s;
        window.capture = (i) => {
          if (!i) draw(r, 1, false);
          if (climb) r.power = i >= 9 && i < 46 ? 530 : 295;
          r.tick(1 / 30);
          r.tick(1 / 30);
          draw(r, 1 / 15, false);
          return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
        };
      },
      { scene, saved, climb },
    );
    await page.waitForLoadState("networkidle");
    for (let i = 0; i < 60; i++) {
      const data = await page.evaluate((i) => window.capture(i), i);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        dir + "/" + String(scene * 100 + i).padStart(3, "0") + ".jpg",
        Buffer.from(data, "base64"),
      );
      if (i % 25 === 0) console.log(scene, i);
    }
    console.log("End position", await page.evaluate(() => window.position()));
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
  "15",
  "-i",
  dir + "/%03d.jpg",
  "-frames:v",
  "60",
  "-vf",
  "scale=896:560:flags=lanczos",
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
  climb ? "../Breakaway-climbing.mp4" : "../Breakaway-trees.mp4",
]);
