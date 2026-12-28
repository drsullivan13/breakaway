import { mkdirSync } from "node:fs";
mkdirSync("../scratch", { recursive: true });
import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
let page = await b.newPage({ viewport: { width: 1100, height: 690 } });
page.on("pageerror", console.error);
page.on("console", (m) => console.log(m.text().slice(0, 400)));
await page.goto("http://localhost:3000");
await page.waitForTimeout(550);
const shot = (name) =>
  page.screenshot({
    path: "../scratch/" + name + ".jpg",
    quality: 85,
    timeout: 20000,
  });
await shot("cover");
await page.setViewportSize({ width: 390, height: 844 });
await shot("mobile");
await page.setViewportSize({ width: 970, height: 615 });
await page.click("#start");
await page.waitForSelector("#numbers", { timeout: 20000 });
await page.waitForTimeout(800);
await shot("play");
await page.keyboard.press("t");
await page.waitForTimeout(200);
console.log(await page.locator("#hud").innerText());
await page.setViewportSize({ width: 390, height: 844 });
await shot("phoneplay");
await b.close();
