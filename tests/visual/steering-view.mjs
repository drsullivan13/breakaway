import { forkYaw } from "../../src/render/bikes/steering.js";
import fs from "node:fs";
import assert from "node:assert/strict";
import { serveModule, launchBrowser } from "../helpers/browser.mjs";
const browser = await launchBrowser();
fs.mkdirSync("../scratch", { recursive: true });
try {
  for (const mode of ["performance", "high"]) {
    const errors = [];
    const page = await browser.newPage({
      viewport:
        mode === "high"
          ? { width: 1200, height: 720 }
          : { width: 844, height: 390 },
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 700));
    });
    await serveModule(page, "tests/helpers/descent-scenario.mjs");
    await page.goto("http://localhost:3000");
    const sample = await page.evaluate(async (mode) => {
      const { race, rollBend } = await import("/race.js"),
        { descentPractice } = await import("/practice/descent-practice.js"),
        { create } = await import("/engine.js");
      const r = descentPractice(race());
      r.camera = "track";
      if (mode === "performance") {
        r.action("KeyW");
        r.weather = 1;
        for (let i = 0; i < 1200 && r.p.s < 16737; i++) r.tick(0.025);
      } else {
        const { hairpinKeys, hairpinBrake } = await import("/tests/helpers/descent-scenario.mjs");
        for (let i = 0; i < 246 && r.p.s < 16737; i++) {
          r.steer = hairpinKeys[i] ?? r.steer;
          r.brake = hairpinBrake[i] ?? r.brake;
          r.tick(1 / 48);
          r.tick(1 / 48);
        }
      }
      const p = r.p;
      const draw = await create(mode, p.s);
      window.shot = () => {
        draw(r, 1, false);
        return document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.97)
          .split(",")[1];
      };
      draw(r, 1, false);
      return {
        v: p.v, bank: p.bank, steerLoad: p.steerLoad,
        curvature: rollBend(p.s, p.x, p.v, p.id),
      };
    }, mode);
    await page.waitForLoadState("networkidle");
    const frame = await page.evaluate(() => window.shot());
    assert.deepEqual(errors, []);
    const angle = forkYaw(sample, sample.curvature);
    console.log(mode, (angle * 180) / Math.PI);
    assert.equal(sample.steerLoad !== undefined, mode === "high");
    assert(angle < -0.02);
    fs.writeFileSync(
      "../scratch/steering-" + mode + ".jpg",
      Buffer.from(frame, "base64"),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
