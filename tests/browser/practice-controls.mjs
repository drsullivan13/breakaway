import { restoreFetch } from "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { launchBrowser, trackErrors } from "../helpers/browser.mjs";
const { race } = await import("../../src/race.js");
restoreFetch();
const r = race();
const drill = process.argv.includes("--wind")
  ? "wind"
  : process.argv.includes("--descent")
    ? "descent"
    : "finish";
const desktop = process.argv.includes("--desktop");
const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: desktop
      ? { width: 1280, height: 800 }
      : { width: 390, height: 844 },
    isMobile: !desktop,
    hasTouch: true,
  });
  const errors = trackErrors(page);
  page.setDefaultTimeout(90000);
  const key = "breakaway-stage17-v1";
  const saved = r.checkpoint();
  await page.addInitScript(
    ({ key, saved }) => {
      if (location.search) localStorage.setItem(key, saved);
    },
    { key, saved },
  );
  const check = async () =>
    assert.equal(
      (await page.evaluate((k) => localStorage.getItem(k), key)) === saved,
      true,
    );
  const path = "../scratch/" + drill + (desktop ? "-desktop" : "-mobile");
  await page.goto(
    "http://localhost:3000/?practice=" +
      drill +
      (process.argv.includes("--track") ? "&camera=track" : ""),
  );
  await page.waitForSelector("#start:enabled");
  assert.equal(await page.locator("#continue").count(), 0);
  await page.screenshot({ path: path + "-menu.jpg" });
  await page.tap("#start");
  if (drill === "descent") {
    await page.waitForSelector("#start-signal");
    assert.equal(await page.locator('[data-code="KeyW"].active').count(), 0);
    await page.tap("#pad-menu");
    await page.tap('[data-code="KeyW"]');
    await page.waitForSelector('[data-code="KeyW"].active', {state: "attached"});
  }
  await page.waitForFunction(() =>
    document.querySelector("#numbers").innerText.includes("m left"),
  );
  if (drill === "wind") {
    await page.waitForSelector(".draft-scale");
    await page.tap("#pad-menu");
    await page.tap('[data-code="KeyW"]');
    await page.waitForSelector('[data-code="KeyW"].active', {state: "attached"});
    assert(
      await page
        .locator(".draft-meter")
        .evaluate((el) => el.getBoundingClientRect().right <= innerWidth),
    );
  }
  await page.screenshot({ path: path + "-race.jpg" });
  await page.tap("#pause");
  await check();
  await page.tap("#resume");
  await page.locator("#rate").evaluate((button) => {
    for (let i = 0; i < 3; i++) button.click();
  });
  await page.waitForSelector("dialog.finished[open]", { timeout: 180000 });
  await check();
  if (drill === "wind")
    assert.match(await page.innerText("#info"), /Average draft.*%/);
  if (drill === "descent")
    assert.match(await page.innerText("#info"), /Exit speed.*km.h/);
  await page.screenshot({ path: path + "-result.jpg" });
  await page.tap("#resume");
  assert.equal(await page.innerText("#rate"), "1×");
  await page.tap("#pause");
  await page.tap("#quit");
  await page.waitForSelector("#continue");
  await check();
  assert.deepEqual(errors, []);
  console.log(
    "Practice start, pause, results, retry, return and checkpoint passed",
  );
} finally {
  await browser.close();
}
