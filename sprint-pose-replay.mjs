import fs from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { build } from "esbuild";
import { chromium } from "playwright-core";
// Side tracking shot for inspecting grip changes, with the normal race model.
const src = fs.readFileSync("view.js", "utf8").replace(
  "    cam.updateMatrixWorld();",
  `
  const distance=2.75, lead=-.8+.49*(race.time-2804);
  cam.position.copy(base.position).add(new V(distance*cos+lead*sin,1.15,-distance*sin+lead*cos));
  cam.lookAt(tmp.copy(base.position).add(new V(-.10*sin,.905,-.10*cos)));
  cam.updateMatrixWorld();`,
);
const result = await build({
  stdin: { contents: src, resolveDir: process.cwd() },
  bundle: true,
  external: ["./race.js"],
  format: "esm",
  minify: true,
  write: false,
});
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const compact = process.env.MODE === "performance";
const dir = compact ? "../scratch/attack" : "../scratch/drops";
fs.mkdirSync(dir, { recursive: true });
try {
  const page = await b.newPage({
    viewport: compact
      ? { width: 640, height: 400 }
      : { width: 800, height: 500 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 600));
  });
  await page.route("**/engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: result.outputFiles[0].text,
    }),
  );
  await page.goto("http://localhost:3000");
  await page.evaluate(
    async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const r = race(),
        draw = await create(mode, 61300);
      r.group.splice(1);
      for (const q of r.group) {
        q.s = 61300 - 5 * q.id;
        q.v = 5.5;
      }
      r.time = 2800;
      r.p.x = 0;
      r.power = 315;
      for (let i = 0; i < 160; i++) r.tick(0.025);
      draw(r, 1, false);
      window.frame = (i) => {
        if (i === 12) r.power = 640;
        if (i === 55) r.power = 305;
        r.tick(0.025);
        r.tick(0.025);
        draw(r, 0.05, false);
        return [
          r.p.tops,
          r.p.stand,
          r.p.posture,
          document
            .querySelector("canvas")
            .toDataURL("image/jpeg", 0.96)
            .split(",")[1],
        ];
      };
    },
    compact ? "performance" : "high",
  );
  await page.waitForLoadState("networkidle");
  for (let i = 0; i < 80; i++) {
    const [tops, stand, drops, data] = await page.evaluate((i) => frame(i), i);
    assert.deepEqual(errors, []);
    if (i % 10 === 0) console.log(i, tops, stand, drops);
    if (i === 5) assert.equal(tops, 1);
    if (i === 38) assert.equal(drops, 1);
    if (i === 77) assert.equal(stand + drops, 0);
    fs.writeFileSync(
      dir + "/" + String(i).padStart(3, "0") + ".jpg",
      Buffer.from(data, "base64"),
    );
  }
} finally {
  await b.close();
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
  "80",
  "-c:v",
  "libx264",
  "-crf",
  "16",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  compact ? "../Breakaway-attack.mp4" : "../Breakaway-sprint-pose.mp4",
]);
