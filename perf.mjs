import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 960, height: 610 } });
page.on("pageerror", console.error);
await page.goto("http://localhost:3000");
await page.click("#start");
await page.waitForSelector("#speed");
console.log(
  await page.evaluate(async () => {
    let t = [],
      gl = document.querySelector("canvas").getContext("webgl2");
    for (let i = 0; i < 18; i++)
      t.push(await new Promise(requestAnimationFrame));
    return [
      gl.getParameter(
        gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL,
      ),
      Math.round((13000 / (t.at(-1) - t[4])) * 10) / 10,
      t.slice(5).map((n, i) => Math.round(n - t[4 + i])),
    ];
  }),
);
await browser.close();
