import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright-core";

// Use the fixed camera from snow-view.mjs. A dark rectangle used to
// start at x=934 where a boulder's shadow entered the sun map.
const file = process.argv[2] ?? "../scratch/powder-high-63970.jpg";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  const samples = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = "data:image/jpeg;base64," + data;
    await image.decode();
    if (image.width !== 1056 || image.height !== 600)
      throw Error("Expected a 1056 × 600 capture");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, -925, -250);
    function band(x) {
      const pixels = ctx.getImageData(x, 0, 6, 20).data;
      let total = 0;
      for (let i = 0; i < pixels.length; i += 4) total += pixels[i + 1];
      return total / 120;
    }
    return [band(0), band(13), band(31)];
  }, fs.readFileSync(file).toString("base64"));
  console.log("Snow brightness across the former shadow edge", samples);
  assert(samples.every((n) => n > 95 && n < 220));
  assert(
    Math.max(...samples) - Math.min(...samples) < 9,
    "Hard shadow edge on snow",
  );
} finally {
  await browser.close();
}
