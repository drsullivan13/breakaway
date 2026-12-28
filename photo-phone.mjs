import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import fs from "node:fs";
fs.mkdirSync("../scratch", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [],
    requested = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 260));
  });
  p.on("request", (r) => {
    if (r.url().includes("/d618/")) requested.push(r.url().split("/").pop());
  });
  p.setDefaultTimeout(60000);
  await p.goto("http://localhost:3000");
  await p.evaluate(async () => {
    const { race } = await import("./race.js");
    const sim = race();
    for (const q of sim.group) q.s = 687 - 3 * q.id;
    sim.weather = 1;
    localStorage.setItem("breakaway-stage17-v1", sim.checkpoint());
  });
  await p.reload();
  await p.tap("#continue");
  await p.waitForSelector("#speed");
  assert.deepEqual(requested, []);
  for (const [name, mode] of [
    ["rain", 1],
    ["sun", 0],
    ["snow", 2],
  ]) {
    if (mode !== 1) {
      await p.tap("#pause");
      await p.selectOption("#weather", String(mode));
      await p.tap("#resume");
    }
    await p.waitForFunction(
      (mode) => document.getElementById("attribution").hidden === !!mode,
      mode,
    );
    await p.screenshot({
      path: "../scratch/d618-" + name + ".jpg",
      quality: 95,
    });
    console.log(name, requested);
  }
  assert(requested.includes("650.webp") || requested.includes("715.webp"));
  assert(!requested.includes("0.webp"));
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
