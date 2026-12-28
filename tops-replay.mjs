import fs from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { build } from "esbuild";
import { chromium } from "playwright-core";
// Side tracking shot for inspecting grip changes, with the normal race model.
const src = fs.readFileSync("view.js", "utf8").replace(
  "    cam.updateMatrixWorld();",
  `
  const distance=2.45, lead=-.95+.36*(race.time-2802);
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
const dir = "../scratch/tops";
fs.mkdirSync(dir, { recursive: true });
try {
  const page = await b.newPage({ viewport: { width: 960, height: 600 } });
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
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const r = race(),
      draw = await create("high", 61300);
    for (const q of r.group) {
      q.s = 61300 - 5 * q.id;
      q.v = 5.5;
    }
    r.time = 2800;
    r.p.x = 0;
    r.power = 315;
    for (let i = 0; i < 80; i++) r.tick(0.025);
    draw(r, 1, false);
    window.frame = (i) => {
      if (i === 50) r.power = 570;
      r.tick(0.025);
      r.tick(0.025);
      draw(r, 0.05, false);
      return [
        r.p.tops,
        r.p.stand,
        document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.96)
          .split(",")[1],
      ];
    };
  });
  await page.waitForLoadState("networkidle");
  for (let i = 0; i < 80; i++) {
    const [tops, stand, data] = await page.evaluate((i) => frame(i), i);
    assert.deepEqual(errors, []);
    if (i % 10 === 0) console.log(i, tops, stand);
    if (i === 36) assert.equal(tops, 1);
    if (i === 70) assert.equal(stand, 1);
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
  "../Breakaway-climbing.mp4",
]);
