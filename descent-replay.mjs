import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { windLine } from "./wind-scenario.mjs";
import { descent, doubleFile } from "./descent-scenario.mjs";
const original = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = original;
const corner = process.argv.includes("--corner");
const braking = process.argv.includes("--brake");
const fps = braking ? 20 : corner ? 18 : 24;
const windy = process.argv.includes("--wind");
const hairpin = process.argv.includes("--hairpin");
const pack = hairpin || process.argv.includes("--pack");
const train = windy
  ? windLine(race, -1, 14400, 4)
  : pack
    ? doubleFile(race, 0, hairpin ? 25525 : 16617)
    : descent(race);
if (windy) train.action("KeyW");
else
  while (train.p.s < (braking ? 16640 : hairpin ? 25655 : 16705))
    train.tick(0.05);
const shots = [JSON.parse(train.checkpoint())];
const dir = braking
  ? "../scratch/braking"
  : corner
    ? "../scratch/corner"
    : windy
      ? "../scratch/echelon"
      : pack
        ? hairpin
          ? "../scratch/apex"
          : "../scratch/pack"
        : "../scratch/descent";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const [scene, saved] of shots.entries()) {
    const page = await b.newPage({
      viewport: braking
        ? { width: 768, height: 480 }
        : corner
          ? { width: 864, height: 540 }
          : { width: 1280, height: 722 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 500));
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(
      async ({ scene, saved, fps, braking }) => {
        const { create } = await import("./engine.js"),
          { race } = await import("./race.js");
        const r = race(saved),
          draw = await create("performance", r.p.s);
        const canvas = document.querySelector("canvas");
        r.camera = braking ? "track" : "pack";
        draw(r, 1);
        window.capture = (i) => {
          if (!i) draw(r, 1, false);
          r.tick(0.5 / fps);
          r.tick(0.5 / fps);
          draw(r, 1 / fps, false);
          return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
        };
      },
      { scene, saved, fps, braking },
    );
    await page.waitForLoadState("networkidle");
    for (let i = 0; i < 6 * fps; i++) {
      const data = await page.evaluate((i) => window.capture(i), i);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        dir + "/" + String(scene * 6 * fps + i).padStart(3, "0") + ".jpg",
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
  String(fps),
  "-i",
  dir + "/%03d.jpg",
  "-frames:v",
  String(6 * fps),
  "-vf",
  "crop=trunc(iw/2)*2:trunc(ih/2)*2",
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
  braking
    ? "../Breakaway-braking.mp4"
    : corner
      ? "../Breakaway-corner.mp4"
      : windy
        ? "../Breakaway-crosswind.mp4"
        : pack
          ? hairpin
            ? "../Breakaway-apex.mp4"
            : "../Breakaway-pack.mp4"
          : "../Breakaway-descent.mp4",
]);
