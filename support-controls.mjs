import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
const original = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
global.fetch = original;
// Begin just before the domestique moves alongside. Use the real Continue
// path, action buttons and simulated time instead of calling the renderer.
const sim = race();
for (const q of sim.group) q.s += 3420;
sim.bottles = 0;
sim.action("KeyB");
for (let i = 0; i < 125; i++) sim.tick(0.05);
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.addInitScript(
    (saved) => localStorage.setItem("breakaway-stage17-v1", saved),
    sim.checkpoint(),
  );
  await page.goto("http://localhost:3000");
  await page.tap("#continue");
  const button = page.locator("[data-code=KeyB]");
  await page.waitForSelector("[data-code=KeyB][aria-pressed=true]");
  assert.equal(await button.innerText(), "Cancel");
  await page.waitForFunction(
    () => document.querySelector("#notice").innerText.includes("Handing over"),
    null,
    { timeout: 45000 },
  );
  await page.screenshot({ path: "../scratch/support-hud.jpg", quality: 96 });
  await page.waitForFunction(
    () => document.querySelector("[data-code=KeyB]").innerText === "Supply 3",
  );
  assert.equal(await page.locator("[data-code=KeyD]").innerText(), "Drink 2");
  assert.equal(await button.getAttribute("aria-pressed"), "false");
  await button.tap();
  await page.waitForFunction(
    () =>
      document.querySelector("#notice").textContent === "Already fully stocked",
  );
  await page.tap("#pause");
  const saved = JSON.parse(
    await page.evaluate(() => localStorage.getItem("breakaway-stage17-v1")),
  );
  assert.equal(saved.stores, 3);
  assert.equal(saved.stats.deliveries, 1);
  assert.equal(saved.inventory.bottles, 2);
  assert.deepEqual(errors, []);
  console.log(
    "Mobile handoff, restock, duplicate request and saved inventory passed",
  );
} finally {
  await browser.close();
}
