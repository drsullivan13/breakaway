import { mkdirSync } from "node:fs";
mkdirSync("../scratch", { recursive: true });
import { launchBrowser } from "../helpers/browser.mjs";
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 960, height: 610 } });
page.on("pageerror", console.error);
await page.goto("http://localhost:3000");
await page.evaluate(async () => {
  let { create } = await import("/engine.js"),
    { race } = await import("/race.js");
  let draw = await create(),
    r = race();
  document
    .querySelectorAll("body>*:not(canvas)")
    .forEach((el) => (el.hidden = true));
  window.show = (s) => {
    let d = s - r.p.s;
    for (let q of r.group) q.s += d;
    draw(r, 1);
  };
  window.show(18);
});
for (let n of [18, 3420, 13100, 36800, 60300, 64960]) {
  await page.evaluate((s) => window.show(s), n);
  await page.waitForTimeout(150);
  await page.screenshot({ path: "../scratch/s" + n + ".jpg" });
}
await b.close();
