import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const mode of ["performance", "high"]) {
    const page = await browser.newPage({
      viewport: { width: 1120, height: 700 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 640));
    });
    await page.goto("http://localhost:3000");
    await page.click("#help");
    await page.selectOption("#quality", mode);
    await page.click("#resume");
    await page.reload();
    await page.waitForSelector("#profile svg");
    assert.equal(await page.inputValue("#quality"), mode);
    await page.evaluate(async () => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(document.getElementById("quality").value);
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((el) => (el.hidden = true));
      window.renderAt = (s, w) => {
        const r = race();
        for (const q of r.group) q.s += s;
        r.weather = w;
        draw(r, 1);
        r.tick(0.1);
        draw(r, 0.1);
        // A panorama must never occlude the player. Sample the jersey around screen centre.
        if (s === 20) {
          const canvas = document.querySelector("canvas"),
            gl = canvas.getContext("webgl2");
          const w = Math.floor(canvas.width * 0.1),
            h = Math.floor(canvas.height * 0.23);
          const pixels = new Uint8Array(w * h * 4);
          gl.readPixels(
            Math.floor(canvas.width * 0.45),
            Math.floor(canvas.height * 0.33),
            w,
            h,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            pixels,
          );
          let yellow = 0;
          for (let i = 0; i < pixels.length; i += 4)
            if (
              pixels[i] > 110 &&
              pixels[i + 1] > 70 &&
              pixels[i + 2] < pixels[i + 1] * 0.45 &&
              pixels[i] > pixels[i + 1] * 1.09
            )
              yellow++;
          if (yellow < w * h * 0.035)
            throw Error("Opening jersey not visible: " + yellow / (w * h));
        }
      };
    });
    for (const [s, w] of [
      [20, 0],
      [3420, 0],
      [61300, 0],
      [61994, 0],
      [19120, 0],
      [3420, 2],
      [64990, 1],
    ]) {
      await page.evaluate(([s, w]) => window.renderAt(s, w), [s, w]);
      await page.waitForLoadState("networkidle");
      await page.evaluate(([s, w]) => window.renderAt(s, w), [s, w]);
      await page.screenshot({
        path: "../scratch/" + mode + s + "-" + w + ".jpg",
        quality: 95,
      });
      assert.deepEqual(errors, []);
      console.log(mode, s, w, "OK");
    }
    await page.close();
  }
} finally {
  await browser.close();
}
