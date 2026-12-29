import { launchBrowser, manualRaceFrames } from "../helpers/browser.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const b = await launchBrowser();
try {
  const page = await b.newPage({ viewport: { width: 1200, height: 800 } });
  page.setDefaultTimeout(90000);
  const errors = [];
  let workers = 0;
  page.on("worker", (w) => {
    if (w.url().endsWith("finish-worker.js")) workers++;
  });
  await page.addInitScript((fallback) => {
    window.finishBatches = [];
    window.Worker = class extends Worker {
      constructor(url, options) {
        const finish = String(url).endsWith("finish-worker.js");
        if (finish && fallback) throw Error("Unavailable");
        super(url, options);
        if (finish)
          this.addEventListener("message", ({ data }) => {
            window.finishBatches.push([data?.start, data?.finishers.length]);
          });
      }
    };
  }, !!process.env.FALLBACK);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { race } = await import("/race.js");
    const r = race();
    r.time = 9000;
    for (const q of r.group) q.s = 64998.8 - 3 * q.id;
    for (let id = 8; id < 25; id++) {
      Object.assign(r.group[id], {
        s: 65000,
        v: 0,
        finish: 8962.25 + ((id - 16 + 17) % 17) * 2.32,
      });
    }
    r.timing[1300] = 8962.25;
    r.stats.splits = [
      { km: 15, time: 2500 },
      { km: 37, time: 4900 },
    ];
    r.timing[300] = 2490;
    r.timing[740] = 4870;
    localStorage.setItem("breakaway-stage17-v1", r.checkpoint());
  });
  await page.addInitScript(manualRaceFrames);
  await page.reload();
  await page.waitForSelector("#continue");
  // The main race is ready. Finishing must work with the stage files offline.
  const repeats = [];
  await page
    .context()
    .route(
      /\/(route\.pack|physics\.wasm|road\.bin|verge\.bin|places\.json)$/,
      (route) => {
        repeats.push(route.request().url());
        return route.abort();
      },
    );
  await page.click("#continue");
  await page.waitForFunction(() => !!window.ride);
  const canvas = await page.locator("canvas[data-quality]").elementHandle();
  await page.click("#rate");
  await page.click("#pause");
  await page.click("#resume");
  assert.equal(await page.innerText("#rate"), "4×");
  await page.evaluate(() => window.ride(performance.now() + 16));
  await page.waitForSelector("dialog[open]");
  assert.match(await page.innerText("dialog"), /Stage complete/);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("dialog[open]").count(), 1);
  await page.waitForSelector(".export:enabled");
  assert.equal(workers, process.env.FALLBACK ? 0 : 1);
  assert.deepEqual(repeats, []);
  if (!process.env.FALLBACK) {
    const batches = await page.evaluate(() => window.finishBatches);
    let count = 18;
    for (const [start, added] of batches) {
      assert.equal(start, count);
      assert(added > 0);
      count += added;
    }
    assert.equal(count, 176);
    console.log("New finishers", count - 18, "in", batches.length, "batches");
  }
  assert.equal(await page.locator("#info tbody tr").count(), 176);
  assert.equal(
    await page.locator("#info tr[aria-current] td").first().innerText(),
    "18",
  );
  await page.click(".find-rider");
  assert(
    await page.locator("tr[aria-current]").evaluate((el) => {
      const r = el.getBoundingClientRect(),
        s = el.closest(".result-scroll").getBoundingClientRect();
      return r.top > s.top + 25 && r.bottom <= s.bottom;
    }),
  );
  const download = page.waitForEvent("download");
  await page.click(".export");
  const file = await download;
  const lines = fs
    .readFileSync(await file.path(), "utf8")
    .trim()
    .split(/\r?\n/);
  assert.equal(lines.length, 177);
  assert.match(lines[18], /^18,17,VELOCE,.*Yes$/);
  await page.click(".result-tabs button:nth-child(2)");
  assert.equal(await page.locator("#info tbody tr").count(), 8);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "../scratch/team-finish.jpg", quality: 97 });
  for (const width of [320, 390, 844]) {
    await page.setViewportSize({ width, height: width === 844 ? 390 : 740 });
    assert(
      await page
        .locator("dialog[open]")
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    );
    assert(
      await page
        .locator(".result-scroll")
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    );
  }
  await page.click(".result-tabs button:nth-child(3)");
  assert.match(await page.innerText("dialog[open]"), /Col du Portet/);
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.click(".result-tabs button:first-child");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("breakaway-stage17-v1")),
    null,
  );
  await page.screenshot({ path: "../scratch/results-page.jpg" });
  await page.click("#resume");
  assert.equal(await page.innerText("#rate"), "1×");
  assert(await canvas.evaluate((el) => el === document.querySelector("canvas[data-quality]")));
  assert.equal(await page.evaluate(() =>
    JSON.parse(localStorage.getItem("breakaway-stage17-v1")).elapsed), 0);
  await page.evaluate(() => window.ride(performance.now() + 16));
  await page.waitForFunction(() =>
    document.querySelector("#numbers").textContent.includes("65.0 km"),
  );
  assert.deepEqual(errors, []);
  console.log("Stage finish, report, save deletion and race restart passed");
} finally {
  await b.close();
}
