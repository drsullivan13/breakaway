import { chromium } from "playwright-core";
import { escape } from "./relay-scenario.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (f) => new Response(fs.readFileSync(f));
const { race } = await import("./race.js");
const r = escape(race);
for (let i = 0; i < 1000 && r.relay?.signal === undefined; i++) r.tick(0.125);
assert(r.relay?.signal);
const last = r.group.find((q) => q.id === r.relay.line.at(-1));
Object.assign(r.p, { s: last.s - 2.85, v: last.v, x: last.x });
r.power = 490;
r.followId = last.id;
const snapshots = [];
for (let i = 1; i <= 128; i++) {
  r.tick(0.125);
  if ([2, 28, 56, 84, 112, 128].includes(i)) {
    console.log(
      i,
      r.relay?.off,
      r.followId,
      r.group.map((q) => [q.id, +(q.s - r.p.s).toFixed(2), +q.x.toFixed(2)]),
    );
    snapshots.push(JSON.parse(r.checkpoint()));
  }
}
fs.mkdirSync("../scratch", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage({ viewport: { width: 940, height: 570 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 350));
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async (snapshots) => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const draw = await create("high", snapshots[0].riders[0].s);
    for (const n of document.querySelectorAll("body>*:not(canvas)"))
      n.hidden = true;
    window.shot = (i) => {
      const saved = snapshots[i];
      const r = race(saved);
      r.group = r.group.filter((q) => saved.riders.some((m) => m.id === q.id));
      r.camera = "pack";
      draw(r, 1, false);
    };
    shot(0);
  }, snapshots);
  await page.waitForLoadState("networkidle");
  for (let i = 0; i < snapshots.length; i++) {
    await page.evaluate((i) => shot(i), i);
    await page.screenshot({
      path: "../scratch/turn-" + i + ".jpg",
      quality: 97,
    });
    assert.deepEqual(errors, []);
  }
} finally {
  await b.close();
}
