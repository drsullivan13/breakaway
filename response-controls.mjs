import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(85000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 350));
  });
  await page.addInitScript(() => {
    const next = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (fn) =>
      fn.name === "frame" ? ((window.ride = fn), 0) : next(fn);
    localStorage.setItem("breakaway-graphics", "performance");
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { race } = await import("./race.js");
    const r = race();
    for (const q of r.group) q.s += 55300;
    const leader = r.group[8],
      pacer = r.group[29];
    for (const [b, delta, x] of [
      [r.p, 10, 0.65],
      [pacer, 3, 0],
      [leader, 0, 0],
    ])
      Object.assign(b, { s: 56000 + delta, v: 4.8, x });
    r.time = 8000;
    r.nextMove = r.time + 100;
    r.power = 540;
    for (let i = 0; i < 44; i++) r.tick(0.05);
    if (!pacer.chasing) throw Error("No chase");
    localStorage.setItem("breakaway-stage17-v1", r.checkpoint());
  });
  await page.reload();
  await page.tap("#continue");
  await page.waitForFunction(() => !!window.ride);
  const step = () => page.evaluate(() => window.ride(performance.now()));
  await step();
  const cdp = await page.context().newCDPSession(page);
  const b = await page.locator("#rear").boundingBox();
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: b.x + 14, y: b.y + 14 }],
  });
  async function check(name) {
    await step();
    const mark = page.locator("#mark");
    console.log(
      name,
      await mark.evaluate((el) => [
        el.hidden,
        el.innerText,
        el.className,
        el.style.transform,
      ]),
    );
    await page.screenshot({
      path: "../scratch/response-" + name + ".jpg",
      quality: 97,
    });
    assert(await mark.isVisible());
    assert(await mark.isDisabled());
    assert.equal(await mark.getAttribute("data-target"), "29");
    assert.equal(await mark.locator("b").textContent(), "Pacer chasing");
  }
  await check("touch");
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await step();
  assert(await page.isHidden("#mark"));
  await page.setViewportSize({ width: 1200, height: 760 });
  await page.keyboard.down("l");
  await check("wide");
  await page.keyboard.up("l");
  await step();
  assert(await page.isHidden("#mark"));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
