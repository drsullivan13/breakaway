import { surveys } from "../survey.js";
import { launchBrowser } from "./browser.mjs";
import assert from "node:assert/strict";
const browser = await launchBrowser();
try {
  const desktop = !!process.env.DESKTOP;
  const page = await browser.newPage({
    viewport: desktop
      ? { width: 1280, height: 800 }
      : { width: 390, height: 844 },
    hasTouch: !desktop,
    isMobile: !desktop,
  });
  page.setDefaultTimeout(120000);
  const base = process.argv[2] || "http://localhost:3000";
  if (process.env.MBPS) {
    const session = await page.context().newCDPSession(page);
    await session.send("Network.enable");
    await session.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 60,
      downloadThroughput: Number(process.env.MBPS) * 125000,
      uploadThroughput: 375000,
    });
  }
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.addInitScript(() => {
    performance.setResourceTimingBufferSize(500);
    const ready = new MutationObserver(() => {
      const hud = document.getElementById("hud");
      if (hud && !hud.hidden) {
        window.raceVisible = performance.now();
        ready.disconnect();
      }
    });
    ready.observe(document, {
      attributes: true,
      subtree: true,
      attributeFilter: ["hidden"],
    });
  });
  await page.goto(base);
  await page.waitForSelector("#profile svg");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    window.tap = performance.now();
    document.querySelector("#start").click();
  });
  await page.waitForFunction(() => window.raceVisible);
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            window.paintWindow = performance.now();
            resolve();
          }),
        ),
      ),
  );
  await page.waitForLoadState("networkidle");
  const stats = await page.evaluate(() => {
    const resources = performance
      .getEntriesByType("resource")
      .filter((r) => r.name.startsWith(location.origin + "/"))
      .map((r) => ({
        path: new URL(r.name).pathname.slice(1),
        initiator: r.initiatorType,
        bytes: r.encodedBodySize,
        start: r.startTime,
        end: r.responseEnd,
      }));
    const sum = (a) => a.reduce((s, t) => s + t.bytes, 0);
    return {
      menu: sum(resources.filter((t) => t.start < window.tap)),
      beforeHUD: sum(resources.filter((t) => t.end <= window.raceVisible)),
      all: sum(resources),
      twoFramesMs: Math.round(window.paintWindow - window.tap),
      startMs: Math.round(window.raceVisible - window.tap),
      resources,
    };
  });
  console.log(JSON.stringify(stats));
  assert.deepEqual(errors, []);
  assert(stats.resources.some((t) => t.path === "engine.js"));
  if (!process.argv[2]) {
    const scripts = stats.resources.filter((t) => t.path.endsWith(".js"));
    assert.equal(new Set(scripts.map((t) => t.path)).size, scripts.length);
    for (const path of ["app.js", "race.js", "packed.js"])
      assert(scripts.some((t) => t.path === path), path);
    for (const path of ["route.pack", "physics.wasm"]) {
      const requests = stats.resources.filter((t) => t.path === path);
      assert.equal(requests.length, 1, path);
      assert.equal(requests[0].initiator, "link", path);
    }
    for (const path of ["road.bin", "verge.bin", "places.json"])
      assert(!stats.resources.some((t) => t.path === path), path);
    for (const [name, { pack }] of Object.entries(surveys)) {
      assert.equal(stats.resources.filter((t) => t.path === pack).length, 1, pack);
      assert(!stats.resources.some((t) => t.path === name + ".bin"));
    }
    assert(stats.resources.some((t) => t.path === "compact/d618/0.webp"));
    for (const name of [
      "sky",
      "france",
      "granite",
      "grass_path_2",
      "rocky_terrain_02",
    ]) {
      assert(
        stats.resources.some((t) => t.path === "compact/" + name + ".webp"),
      );
      assert(!stats.resources.some((t) => t.path === name + ".jpg"));
    }
    assert(stats.menu < 1650000);
    assert(stats.beforeHUD < 13000000);

    // Older browsers should never download a pack they cannot decode.
    await page.addInitScript(() => {
      window.DecompressionStream = undefined;
    });
    const fallback = [];
    page.on("request", (request) => fallback.push(new URL(request.url()).pathname));
    await page.reload();
    await page.waitForSelector("#profile svg");
    assert(!fallback.includes("/route.pack"));
    for (const path of ["/road.bin", "/verge.bin", "/places.json"])
      assert.equal(fallback.filter((p) => p === path).length, 1, path);
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
}
