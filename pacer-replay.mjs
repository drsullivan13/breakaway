import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const dir = "../scratch/pacer";
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 720, height: 450 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 400));
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const r = race(),
      draw = await create("performance", 14490);
    const pacer = r.group[1],
      front = r.group[8];
    r.group.splice(0, 176, front, pacer, r.p);
    for (const [i, q] of r.group.entries())
      Object.assign(q, { s: 14490 + [9, 2.75, 0][i], v: 6, x: 0 });
    r.power = 330;
    r.action("KeyR", 1);
    r.action("KeyW");
    r.camera = "pack";
    draw(r, 1, false);
    window.frame = (i) => {
      if (i === 8) r.action("KeyR");
      if (i === 44) r.action("KeyW");
      r.tick(0.025);
      r.tick(0.025);
      draw(r, 0.05, false);
      return [
        r.followId,
        pacer.s - r.p.s,
        document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.97)
          .split(",")[1],
      ];
    };
  });
  await page.waitForLoadState("networkidle");
  for (let i = 0; i < 110; i++) {
    const [id, gap, data] = await page.evaluate((i) => frame(i), i);
    assert.deepEqual(errors, []);
    if (i % 10 === 0) console.log(i, id, gap);
    fs.writeFileSync(
      dir + "/" + String(i).padStart(3, "0") + ".jpg",
      Buffer.from(data, "base64"),
    );
  }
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
  dir + "/%03d.jpg",
  "-frames:v",
  "110",
  "-c:v",
  "libx264",
  "-crf",
  "16",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  "../Breakaway-pacer.mp4",
]);
