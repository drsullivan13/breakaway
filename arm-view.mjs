import { build } from "esbuild";
import { chromium } from "playwright-core";
import { mkdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
mkdirSync("../scratch", { recursive: true });
// Optional inspection camera for checking wrist contact. The shipping
// camera and compiled engine are untouched.
import { execFileSync } from "node:child_process";
const clip = process.argv.includes("--clip");
const side = clip || process.env.PROFILE === "1";
const dir = "../scratch/sip";
if (clip) mkdirSync(dir, { recursive: true });
let bundle;
if (side) {
  const source = readFileSync("view.js", "utf8").replace(
    "    cam.updateMatrixWorld();",
    `
    const distance=${clip ? 1.93 : 1.24};
    const lead=${clip ? "-.62 + .21*race.time" : "0"};
    cam.position.copy(base.position).add(new V(distance*cos+lead*sin,1.24,-distance*sin+lead*cos));
    cam.lookAt(tmp.copy(base.position).add(new V(-.19*sin,${clip ? 0.94 : 1.11},-.19*cos)));
    cam.updateMatrixWorld();`,
  );
  bundle = (
    await build({
      stdin: { contents: source, resolveDir: process.cwd() },
      bundle: true,
      external: ["./race.js"],
      write: false,
      format: "esm",
      minify: true,
    })
  ).outputFiles[0].contents;
}
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of side ? ["performance"] : ["performance", "high"]) {
    const page = await browser.newPage({
      viewport: side
        ? clip
          ? { width: 1280, height: 720 }
          : { width: 1000, height: 700 }
        : mode === "high"
          ? { width: 1200, height: 760 }
          : { width: 390, height: 844 },
      deviceScaleFactor: mode === "high" ? 1 : 2,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 800));
    });
    if (side || process.argv[2])
      await page.route("**/engine.js", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: side ? Buffer.from(bundle) : readFileSync(process.argv[2]),
        }),
      );
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode, 3420);
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((el) => (el.hidden = true));
      window.shot = (name) => {
        const r = race();
        r.group.splice(name === "pack" ? 28 : 1);
        for (const q of r.group) q.s += 3420;
        r.camera = "shoulder";
        r.p.phase = 1.37;
        r.p.v = 6;
        if (name === "drink" || name === "reach" || name === "gel") {
          r.water = r.food = 0.4;
          r.action(name === "gel" ? "KeyF" : "KeyD");
          r.p.feed.elapsed =
            r.p.feed.duration * (name === "reach" ? 0.18 : 0.5);
        }
        if (name === "tuck") r.p.posture = 1;
        if (name === "stand") r.p.stand = 1;
        r.rear = name === "pack" || name === "tuck";
        draw(r, 1, false);
      };
      const r = race();
      r.group.splice(1);
      r.p.s = 3420;
      r.p.v = 6;
      r.p.x = 0;
      r.water = 0.4;
      const canvas = document.querySelector("canvas");
      window.capture = (i) => {
        if (i === 10) r.action("KeyD");
        r.tick(1 / 40);
        r.tick(1 / 40);
        draw(r, 0.05, false);
        return canvas.toDataURL("image/jpeg", 0.97).split(",")[1];
      };
      shot("drink");
    }, mode);
    await page.waitForLoadState("networkidle");
    if (clip) {
      const { writeFileSync } = await import("node:fs");
      for (let i = 0; i < 104; i++) {
        const data = await page.evaluate((i) => capture(i), i);
        assert.deepEqual(errors, []);
        writeFileSync(
          dir + "/" + String(i).padStart(3, "0") + ".jpg",
          Buffer.from(data, "base64"),
        );
        if (i % 20 === 0) console.log(i);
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
        "104",
        "-vf",
        "crop=trunc(iw/2)*2:trunc(ih/2)*2",
        "-c:v",
        "libx264",
        "-crf",
        "16",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        "../Breakaway-sip.mp4",
      ]);
      continue;
    }
    for (const pose of ["drink", "reach", "gel", "stand", "tuck", "pack"]) {
      await page.evaluate((p) => shot(p), pose);
      await page.screenshot({
        path:
          "../scratch/arms-" +
          (side ? "profile-" : process.argv[2] ? "old-" : "") +
          mode +
          "-" +
          pose +
          ".jpg",
        quality: 97,
      });
      assert.deepEqual(errors, []);
      console.log(mode, pose);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
