import { mkdirSync } from "node:fs";
mkdirSync("../scratch", { recursive: true });
import { chromium } from "playwright-core";

const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const page = await b.newPage({ viewport: { width: 1280, height: 800 } });
page.on("pageerror", console.error);
page.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 600));
});
await page.goto("http://localhost:3000");
await page.evaluate(async () => {
  const { create } = await import("./engine.js"),
    { race } = await import("./race.js");
  let draw = await create("high"),
    r = race();
  document
    .querySelectorAll("body>*:not(canvas)")
    .forEach((el) => (el.hidden = true));
  window.show = (s, weather = 0) => {
    let d = s - r.p.s;
    for (let q of r.group) q.s += d;
    r.weather = weather;
    r.time += 0.15;
    r.p.v = 18;
    draw(r, 1);
  };
  window.show(20);
});
for (const weather of [0, 1, 2]) {
  for (const s of [475, 3420]) {
    await page.evaluate(([s, w]) => window.show(s, w), [s, weather]);
    await page.waitForTimeout(1300);
    await page.evaluate(([s, w]) => window.show(s, w), [s, weather]);
    await page.screenshot({
      path: "../scratch/weather" + weather + "_" + s + ".jpg",
    });
  }
}
await b.close();
