import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 760 },
  });
  page.setDefaultTimeout(120000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.goto("http://localhost:3000/");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const draw = await create("high", 61300);
    const r = race();
    r.group.splice(1);
    r.camera = "track";
    Object.assign(r.p, { s: 61300, v: 5.5, x: 0 });
    r.power = 640;
    for (let i = 0; i < 27; i++) r.tick(0.05);
    draw(r, 1, false);
    window.shot = (s) => {
      for (let i = 0; i < 150 && Math.sin(r.p.phase - 0.14) * s < 0.995; i++)
        r.tick(0.01);
      if (
        Math.sin(r.p.phase - 0.14) * s < 0.995 ||
        r.p.stand < 0.99 ||
        !r.p.barLoad
      )
        throw Error("Missed downstroke");
      draw(r, 1, false);
      return [
        r.p.sprintGrip,
        document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.96)
          .split(",")[1],
      ];
    };
  });
  await page.waitForLoadState("networkidle");
  for (const s of [1, -1]) {
    const [sprinting, frame] = await page.evaluate((s) => window.shot(s), s);
    assert(sprinting);
    assert.deepEqual(errors, []);
    fs.writeFileSync(
      "../scratch/attack-" + (s > 0 ? "left" : "right") + ".jpg",
      Buffer.from(frame, "base64"),
    );
    console.log("High detail", s || "sprint", "passed");
  }
} finally {
  await browser.close();
}
