import fs from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const before = process.argv[2];
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  fs.mkdirSync("../scratch", { recursive: true });
  for (const mode of ["high", "performance"]) {
    if (process.env.MODE && process.env.MODE !== mode) continue;
    const page = await browser.newPage({
      viewport: { width: 900, height: 576 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 600));
    });
    if (before)
      await page.route("**/engine.js", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(before),
        }),
      );
    await page.addInitScript(() => {
      // Seed procedural colours only in the comparison, for repeatable distant ridges.
      let random = 149;
      Math.random = () =>
        (random = (Math.imul(random, 1664525) + 1013904223) >>> 0) / 4294967296;
      let fetch = window.fetch;
      const decode = window.createImageBitmap;
      const tiles = new WeakSet();
      window.loading = 0;
      window.decoded = 0;
      window.fetch = async (...args) => {
        if (!/^(?:compact\/)?(valley|ridges)\//.test(String(args[0])))
          return fetch(...args);
        loading++;
        try {
          const res = await fetch(...args);
          const blob = res.blob.bind(res);
          res.blob = async () => {
            const data = await blob();
            tiles.add(data);
            return data;
          };
          return res;
        } catch (e) {
          loading--;
          throw e;
        }
      };
      window.createImageBitmap = async (...args) => {
        const terrain = tiles.has(args[0]);
        try {
          const b = await decode(...args);
          if (terrain) decoded++;
          return b;
        } finally {
          if (terrain) loading--;
        }
      };
    });
    await page.goto("http://localhost:3000");
    await page.evaluate(async (mode) => {
      const { create } = await import("./engine.js"),
        { race } = await import("./race.js");
      const draw = await create(mode, 62720);
      const canvas = document.querySelector("canvas"),
        gl = canvas.getContext("webgl2");
      let calls, triangles, top;
      for (const name of [
        "drawElements",
        "drawArrays",
        "drawElementsInstanced",
        "drawArraysInstanced",
      ]) {
        const orig = gl[name].bind(gl);
        gl[name] = (...a) => {
          if (a[0] === gl.TRIANGLES) {
            const vertices = name.includes("Elements") ? a[1] : a[2],
              n = name.includes("Instanced") ? a.at(-1) : 1;
            calls++;
            triangles += (vertices / 3) * n;
            top[vertices] = (top[vertices] || 0) + (vertices / 3) * n;
          }
          orig(...a);
        };
      }
      const r = race();
      window.capture = (s, rear, n) => {
        for (const q of r.group) {
          const slot = (q.id * 31) % 176;
          q.s =
            slot < n
              ? s +
                (rear ? -1 : 1) *
                  (Math.floor(slot / 3) * 2.85 + (slot % 3) * 0.28)
              : s - 450;
          q.x = [0, -1.02, 1.04][slot % 3];
          q.phase = q.id * 0.53;
          q.v = 8;
        }
        r.group.sort((a, b) => b.s - a.s);
        r.camera = "pack";
        r.rear = rear;
        calls = triangles = 0;
        top = {};
        draw(r, 1, false);
        if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL failed");
        return {
          calls,
          triangles,
          top: Object.entries(top)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 9),
          jpg: canvas.toDataURL("image/jpeg", 0.98).split(",")[1],
        };
      };
    }, mode);
    for (const [s, rear, n] of [
      [62720, false, 96],
      [62720, true, 96],
      [16736, false, 96],
      [3420, false, 96],
      [62720, false, 1],
    ]) {
      if (process.env.STATION && s !== Number(process.env.STATION)) continue;
      if (process.env.REAR_ONLY && !rear) continue;
      const args = [s, rear, n];
      await page.evaluate((a) => window.capture(...a), args);
      await page.waitForLoadState("networkidle");
      await page.waitForFunction(() => loading === 0 && decoded > 0);
      const { jpg, ...stats } = await page.evaluate(
        (a) => window.capture(...a),
        args,
      );
      assert.deepEqual(errors, []);
      const name = mode + "-" + s + "-" + (rear ? "rear" : n);
      console.log(name, JSON.stringify(stats));
      fs.writeFileSync(
        "../scratch/settled-field-" + (before ? "old-" : "") + name + ".jpg",
        Buffer.from(jpg, "base64"),
      );
    }
    await page.close();
  }
} finally {
  await browser.close();
}
