import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1152, height: 720 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 1200));
  });
  if (process.argv[2])
    await page.route("**/engine.js", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: fs.readFileSync(process.argv[2], "utf8"),
      }),
    );
  await page.goto("http://localhost:3000");
  await page.evaluate(
    async ([mode, start, bikes]) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode, start);
      const canvas = document.querySelector("canvas"),
        gl = canvas.getContext("webgl2");
      const r = race();
      r.camera = "shoulder";
      window.shot = (s, w, n, phase) => {
        for (const q of r.group) {
          const slot = (q.id * 31) % 176;
          q.s = slot < n ? s + 2.75 * Math.floor(slot / 2) : s - 500;
          q.x = n === 1 ? 0 : slot % 2 ? -1.08 : 0.52;
          q.phase = phase + q.id;
          q.v = 9;
        }
        if (bikes) {
          Object.assign(r.p, { x: 0, gear: 5 });
          Object.assign(r.group[8], {
            s: s + 0.65,
            x: -1.18,
            gear: phase,
            phase: 1.24,
          });
          Object.assign(r.group[9], { s: s + 3.9, x: 0.64, gear: 5 });
        }
        r.weather = w;
        draw(r, 1, false);
        if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL failure");
        return canvas.toDataURL("image/jpeg", 0.98).split(",")[1];
      };
    },
    [
      process.env.MODE || "performance",
      process.env.LIGHT ? 49486 : 61300,
      !!process.env.BIKES,
    ],
  );
  const shots = process.env.REFLECT
    ? [
        [61300, 1, 8, 1],
        [14490, 1, 10, 2],
        [14490, 0, 10, 2],
        [14490, 2, 10, 2],
      ]
    : process.env.BIKES
      ? [
          [61300, 0, 1, 0],
          [14430, 0, 1, 12],
        ]
      : process.env.LIGHT
        ? [
            [49486, 0, 1, 2],
            [23370, 0, 6, 2],
            [49486, 1, 1, 2],
          ]
        : [
            [16800, 0, 1, 2],
            [62720, 0, 8, 1],
            [64480, 0, 1, 4],
            [61300, 0, 1, 0],
            [16736, 0, 16, 1],
            [3420, 0, 10, 2],
            [14430, 0, 6, 3],
            [61300, 1, 1, 0],
            [63970, 2, 4, 1],
          ];
  for (const args of shots) {
    await page.evaluate((a) => window.shot(...a), args);
    await page.waitForLoadState("networkidle");
    const data = await page.evaluate((a) => window.shot(...a), args);
    assert.deepEqual(errors, []);
    const file =
      (process.env.REFLECT
        ? "../scratch/mirror-" + (process.env.MODE || "performance") + "-"
        : process.env.BIKES
          ? "../scratch/bike-" + (process.env.MODE || "performance") + "-"
          : process.env.LIGHT
            ? "../scratch/light-" + (process.env.MODE || "performance") + "-"
            : "../scratch/shade-") +
      (process.argv[2] ? "old-" : "") +
      args.slice(0, 2).join("-") +
      ".jpg";
    fs.writeFileSync(file, Buffer.from(data, "base64"));
    console.log(file);
  }
} finally {
  await browser.close();
}
