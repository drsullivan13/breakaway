import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const old = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = old;
const sim = race(),
  shots = [];
const dir = "../scratch/replay";
fs.mkdirSync(dir, { recursive: true });
for (let i = 0; i < 120000 && shots.length < 2; i++) {
  if (sim.water < 0.5) sim.action("KeyD");
  if (sim.food < 0.5) sim.action("KeyF");
  if (!sim.bottles && i % 500 === 0 && !sim.msg) sim.action("KeyB");
  if (i % 40 === 0 && sim.followId === null) sim.action("KeyW");
  sim.tick(0.125);
  if (sim.p.s >= [7000, 61000][shots.length]) {
    console.log("Snapshot", sim.p.s, sim.rank);
    shots.push(JSON.parse(sim.checkpoint()));
  }
}
assert.equal(shots.length, 2);
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const [scene, saved] of shots.entries()) {
    const page = await b.newPage({ viewport: { width: 1024, height: 640 } });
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
        r.camera = scene ? "chase" : "shoulder";
        draw(r, 1);
        window.capture = (i) => {
          if (scene && i === 27) {
            if (r.followId !== null) r.action("KeyW");
            r.power = 520;
          }
          r.tick(1 / 25);
          draw(r, 1 / 25, false);
          return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
        };
      },
      { scene, saved },
    );
    for (let i = 0; i < 100; i++) {
      const data = await page.evaluate((i) => window.capture(i), i);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        dir + "/" + String(scene * 100 + i).padStart(3, "0") + ".jpg",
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
  "25",
  "-i",
  dir + "/%03d.jpg",
  "-frames:v",
  "200",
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
  "../Breakaway-riders.mp4",
]);
