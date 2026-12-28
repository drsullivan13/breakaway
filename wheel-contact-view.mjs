import { build } from "esbuild";
import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const before = process.argv[2];
const source = fs.readFileSync(before || "view.js", "utf8").replace(
  "    cam.updateMatrixWorld();",
  `
    const aim=direction(s), right=Math.cos(aim), lateral=Math.sin(aim);
    cam.position.set(px-right*1.78,at(s)+.44,pz+lateral*1.78);
    cam.lookAt(px,at(s)+.34,pz);
    cam.updateMatrixWorld();`,
);
const result = await build({
  stdin: { contents: source, resolveDir: process.cwd() },
  bundle: true,
  external: ["./race.js"],
  minify: true,
  write: false,
  format: "esm",
});
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of ["performance", "high"]) {
    const page = await b.newPage({ viewport: { width: 1040, height: 540 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 500));
    });
    await page.route("**/engine.js", (r) =>
      r.fulfill({
        contentType: "text/javascript",
        body: result.outputFiles[0].text,
      }),
    );
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { race } = await import("./race.js"),
        { create } = await import("./engine.js");
      const r = race(),
        draw = await create(mode, 57069);
      r.group.splice(1);
      window.shot = (s, x, w) => {
        Object.assign(r.p, {
          s,
          x,
          phase: 1.2,
          v: 3.5,
          crossSpeed: -3.5 * Math.tan(0.11 * Math.sin(0.45 * s + 1)),
        });
        r.weather = w;
        draw(r, 1, false);
        return document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.98)
          .split(",")[1];
      };
      shot(57069.27, 2.16, 0);
    }, mode);
    await page.waitForLoadState("networkidle");
    for (const [s, x, w] of [
      [57069.27, 2.16, 0],
      [57072.54, 1.6, 1],
      [61300, 0, 0],
    ]) {
      const data = await page.evaluate((a) => shot(...a), [s, x, w]);
      assert.deepEqual(errors, []);
      fs.writeFileSync(
        "../scratch/tyres-" +
          mode +
          "-" +
          Math.floor(s) +
          (before ? "-old" : "") +
          ".jpg",
        Buffer.from(data, "base64"),
      );
      console.log(mode, s);
    }
    await page.close();
  }
} finally {
  await b.close();
}
