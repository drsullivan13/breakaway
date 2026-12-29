import assert from "node:assert/strict";
import { surveys } from "../../src/render/terrain/survey.js";
import { launchBrowser } from "../helpers/browser.mjs";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const url = "http://localhost:3000";
  await page.route("**/route.pack", (route) => route.abort(), { times: 1 });
  await page.route("**/road.bin", (route) => route.abort(), { times: 1 });
  await page.goto(url);
  await page.waitForFunction(() =>
    document.querySelector("#start").textContent.includes("Reload"),
  );
  await page.tap("#start");
  await page.waitForSelector("#profile svg");
  const key = "breakaway-stage17-v1";
  const original = await page.evaluate(async (key) => {
    const { race } = await import("/race.js");
    const r = race();
    for (const q of r.group) q.s += 3420;
    r.power = 290;
    const value = r.checkpoint();
    localStorage.setItem(key, value);
    return value;
  }, key);
  await page.reload();
  await page.waitForSelector("#continue");
  for (const choice of ["#start", "#continue"]) {
    let proceed;
    const hold = new Promise((resolve) => {
      proceed = resolve;
    });
    await page.route(
      "**/" + surveys.near.pack,
      async (route) => {
        await hold;
        await route.abort();
      },
      { times: 1 },
    );
    await page.route("**/near.bin", (route) => route.abort(), { times: 1 });
    await page.tap(choice);
    await page.waitForFunction(() =>
      /Loading course · [1-5]/.test(
        document.querySelector("#start").textContent,
      ),
    );
    if (choice === "#continue")
      await page.screenshot({
        path: "../scratch/loading-stage.jpg",
        quality: 95,
      });
    proceed();
    await page.waitForFunction(() =>
      document.querySelector("#start").textContent.includes("Load failed"),
    );
    assert.equal(
      await page.evaluate((key) => localStorage.getItem(key), key),
      original,
    );
    await page.tap("#start");
    if (choice === "#start") await page.waitForSelector("#continue");
  }
  await page.waitForSelector("#speed");
  const snapshot = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)),
    key,
  );
  assert.equal(snapshot.effort, 290);
  assert(Math.abs(snapshot.riders.find((q) => q.id === 0).s - 3420) < 10);
  assert.equal(await page.locator("canvas").count(), 1);
  assert.deepEqual(errors, []);
  console.log(
    "Route reload, failed start, preserved checkpoint, Continue retry and first frame passed",
  );
} finally {
  await browser.close();
}
