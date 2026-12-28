import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { launchBrowser } from "./browser.mjs";
import { fetchAsset } from "./assets.mjs";

const original = global.fetch;
global.fetch = fetchAsset;
export const { race } = await import("../race.js").finally(() => {
  global.fetch = original;
});

// Only the checkpoint string crosses into Chromium. Parse it once there.
async function prepare({ shot, mode, fps, steps, preload, warmup }) {
  const { create } = await import("../engine.js");
  const { race } = await import("../race.js");
  const r = race(JSON.parse(shot.saved));
  const draw = await create(mode, preload ? r.p.s : undefined);
  const canvas = document.querySelector("canvas");
  r.camera = shot.camera;
  draw(r, 1);
  let next = 0;
  window.capture = (i) => {
    if (!next && warmup) draw(r, 1, false);
    // Still images can skip drawing intervening frames, never simulation.
    while (next <= i) {
      if (shot.braking?.[next] !== undefined) r.brake = shot.braking[next];
      if (shot.steering?.[next] !== undefined) r.steer = shot.steering[next];
      if (shot.releaseWheel === next && r.followId !== null) r.action("KeyW");
      if (shot.power?.[next] !== undefined) r.power = shot.power[next];
      for (let step = 0; step < steps; step++) r.tick(1 / (fps * steps));
      next++;
    }
    draw(r, 1 / fps, false);
    return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
  };
  window.replayResult = () => ({
    position: r.p.s,
    deliveries: r.stats.deliveries,
  });
}

export async function recordReplay({
  shots,
  dir,
  viewport = { width: 896, height: 560 },
  mode = "high",
  fps,
  frames,
  steps = 1,
  warmup = true,
  preload = false,
  stills,
  output,
  audio = [],
  filter,
}) {
  mkdirSync(dir, { recursive: true });
  const browser = await launchBrowser();
  try {
    for (const [scene, shot] of shots.entries()) {
      const page = await browser.newPage({ viewport });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 500));
      });
      await page.goto("http://localhost:3000");
      await page.evaluate(prepare, { shot, mode, fps, steps, preload, warmup });
      if (warmup) await page.waitForLoadState("networkidle");
      for (let i = 0; i < frames; i++) {
        if (stills && !stills.includes(i)) continue;
        const data = await page.evaluate((i) => window.capture(i), i);
        assert.deepEqual(errors, []);
        const name = String(scene * frames + i).padStart(3, "0");
        writeFileSync(dir + "/" + name + ".jpg", Buffer.from(data, "base64"));
        if (i % 25 === 0) console.log(scene, i);
      }
      const result = await page.evaluate(() => window.replayResult());
      if (shot.deliveries !== undefined)
        assert.equal(result.deliveries, shot.deliveries);
      console.log("End position", result.position);
      await page.close();
    }
  } finally {
    await browser.close();
  }
  if (!stills)
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-y",
      "-framerate",
      String(fps),
      "-i",
      dir + "/%03d.jpg",
      ...audio,
      "-frames:v",
      String(frames * shots.length),
      ...(filter ? ["-vf", filter] : []),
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
      output,
    ]);
}
