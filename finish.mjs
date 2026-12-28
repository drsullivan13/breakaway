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
  window.show = (s) => {
    let d = s - r.p.s;
    for (let q of r.group) q.s += d;
    draw(r, 1);
  };
  window.show(20);
});
for (let n of [63970, 64990, 61300, 27020, 3420]) {
  await page.evaluate((s) => window.show(s), n);
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(600);
  await page.evaluate((s) => window.show(s), n);
  console.log(
    await page.evaluate(() => [
      document.querySelector("#hud a").hidden,
      performance
        .getEntriesByType("resource")
        .filter((t) => t.name.includes("panos"))
        .map((t) => t.name),
    ]),
  );
  await page.screenshot({
    path: "../scratch/quality" + n + ".jpg",
    quality: 94,
  });
}
await b.close();
