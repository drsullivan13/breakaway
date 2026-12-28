import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const original = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = original;
const r = race();
for (const rider of r.group) {
  rider.s = 14820 - rider.id * 4;
  rider.v = 5.6;
}
r.p.x = -0.55;
const rival = r.group.find((q) => q.id === 12);
rival.x = 0.68;
rival.s = 14822.1;
rival.v = 5;
r.time = 2800;
r.power = 320;
const shots = [JSON.parse(r.checkpoint())];
const dir = "../scratch/surge-frames";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const [scene, saved] of shots.entries()) {
    const page = await b.newPage({ viewport: { width: 832, height: 520 } });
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
          draw = await create("high");
        const canvas = document.querySelector("canvas");
        r.camera = "shoulder";
        draw(r, 1);
        window.position = () => r.p.s;
        window.capture = (i) => {
          if (!i) draw(r, 1, false);
          if (i === 8) r.power = 640;
          r.tick(1 / 36);
          r.tick(1 / 36);
          draw(r, 1 / 18, false);
          return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
        };
      },
      { scene, saved },
    );
    await page.waitForLoadState("networkidle");
    for (let i = 0; i < 54; i++) {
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
  "18",
  "-i",
  dir + "/%03d.jpg",
  "-i",
  "cheers.mp3",
  "-af",
  "volume=1.2,afade=t=out:st=2.7:d=0.3",
  "-t",
  "3",
  "-frames:v",
  "54",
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
  "../Breakaway-surge.mp4",
]);
