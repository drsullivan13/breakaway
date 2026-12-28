import { build } from "esbuild";
import { launchBrowser } from "./browser.mjs";
import { mkdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
mkdirSync("../scratch", { recursive: true });
// Inspection camera. Use the race renderer and keep the shipping camera untouched.
const field = process.argv.includes("--field");
const drink = process.argv.includes("--drink");
const source = readFileSync("view.js", "utf8").replace(
  "    cam.updateMatrixWorld();",
  `
 const sideView=race.inspection;
 if(race.inspectField)base.position.add(new V(1.22*cos,0,-1.22*sin));
 const right=race.inspectField?1.32:sideView?.84:.23, backView=race.inspectField?-.26:sideView?.08:.62;
 cam.position.copy(base.position).add(new V(right*cos+backView*sin,sideView?1.49:1.86,-right*sin+backView*cos));
 cam.lookAt(tmp.copy(base.position).add(new V(-.12*sin,1.30,-.12*cos)));
 cam.updateMatrixWorld();`,
);
const bundle = await build({
  stdin: { contents: source, resolveDir: process.cwd() },
  bundle: true,
  external: ["./race.js"],
  write: false,
  format: "esm",
  minify: true,
});
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 640 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 800));
  });
  await page.route("**/engine.js", (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: Buffer.from(bundle.outputFiles[0].contents),
    }),
  );
  await page.goto("http://localhost:3000");
  const mode = process.argv[2] || "high";
  await page.evaluate(
    async ({ mode, field, drink }) => {
      const { create } = await import("../engine.js"),
        { race } = await import("../race.js");
      const draw = await create(mode, 16632);
      document
        .querySelectorAll("body>*:not(canvas)")
        .forEach((el) => (el.hidden = true));
      const r = race();
      const rival = r.group.find((q) => q.id === 8);
      r.group.splice(1);
      if (field) {
        r.inspectField = true;
        r.group.push(rival);
        Object.assign(rival, {
          s: 16632,
          x: 0,
          v: 7,
          phase: 0.8,
          watts: 260,
          feed: { drink: true, slot: 1, elapsed: 0, duration: 4.1 },
        });
      }
      r.p.s = 16632;
      r.p.x = field ? -1.22 : 0;
      r.p.phase = 1.37;
      r.p.v = 7;
      r.water = r.food = 0.4;
      if (!field) r.action(drink ? "KeyD" : "KeyF");
      window.shot = (u) => {
        r.inspection = u > 0.16 && u < 0.8;
        const f = field ? rival.feed : r.p.feed;
        f.elapsed = u * f.duration;
        draw(r, 1, false);
      };
      window.shot(0);
    },
    { mode, field, drink },
  );
  await page.waitForLoadState("networkidle");
  for (const u of [0, 0.18, 0.28, 0.5, 0.73, 0.95]) {
    await page.evaluate((x) => window.shot(x), u);
    await page.screenshot({
      path:
        (field ? "../scratch/field-drink-" : drink ? "../scratch/drink-" : "../scratch/gel-") +
        mode +
        "-" +
        u +
        ".jpg",
      quality: 96,
    });
    assert.deepEqual(errors, []);
    console.log(mode, u);
  }
} finally {
  await browser.close();
}
