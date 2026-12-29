import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:3000");
  await page.waitForSelector("#profile svg");
  await page.evaluate(async () => {
    const { dashboard } = await import("/ui/telemetry.js");
    const { race } = await import("/race.js");
    const r = race();
    const host = document.querySelector("#raceboard");
    document.querySelector("#hud").hidden = false;
    const display = dashboard(host);
    let now = 0;
    window.showProfile = (s) => {
      r.p.s = s;
      display(r, (now += 250));
      const plot = host.querySelector(".leg-profile");
      return {
        title: host.querySelector("b").textContent,
        distance: plot.querySelector("small").textContent,
        grade: plot.querySelector("strong").textContent,
        height: host.offsetHeight,
        visible: plot.offsetHeight > 0,
        fits: [host, ...host.querySelectorAll(".leg-profile,aside,div")].every(
          (e) => e.scrollWidth <= e.clientWidth + 1,
        ),
      };
    };
    await document.fonts.ready;
  });

  for (const [width, height] of [
    [1280, 800],
    [390, 844],
    [320, 568],
    [844, 390],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    for (const s of [3420, 16615, 29800, 42000, 55000, 64900, 65000]) {
      const row = await page.evaluate((s) => window.showProfile(s), s);
      assert(row.height <= (width > 900 ? 119 : 84));
      assert(row.fits);
      assert.equal(
        row.title,
        s <= 15000
          ? "Peyragudes"
          : s <= 28000
            ? "Loudenvielle"
            : s <= 37000
              ? "Val Louron-Azet"
              : s <= 48500
                ? "Saint-Lary-Soulan"
                : "Col du Portet",
      );
      assert.equal(row.visible, height > 540);
      if (!row.visible) {
        assert.equal(row.distance, "Finished");
        continue;
      }
      assert.equal(
        row.distance,
        s === 65000 ? "Finished" : s >= 64750 ? "To finish" : "Next 250 m",
      );
      assert.equal(
        row.grade,
        {
          3420: "+7.1%",
          16615: "-5.7%",
          29800: "+8.7%",
          42000: "-10.0%",
          55000: "+10.2%",
          64900: "+7.7%",
          65000: "—",
        }[s],
      );
    }
  }
  // A failed module also enables Start for a reload. Verify the real action
  // and the drill-specific SVG before any expensive WebGL setup.
  for (const [drill, button, elevation] of [
    ["descent", "Ride descent", /loss\s*24\s*m/],
    ["wind", "Ride crosswind", /gain\s*17\s*m/],
    ["finish", "Ride final 300 m", /gain\s*26\s*m/],
  ]) {
    await page.goto("http://localhost:3000/?practice=" + drill);
    await page.waitForSelector("#start:enabled");
    assert.equal((await page.textContent("#start")).trim(), button);
    assert.match(await page.textContent(".stats div:nth-child(2)"), elevation);
    assert.equal(await page.locator("#profile circle").count(), 4);
    assert.equal(
      await page.locator("#profile polyline").evaluate((e) => e.points.length),
      61,
    );
    assert.equal(
      await page.locator("#profile text").last().textContent(),
      "Finish",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
