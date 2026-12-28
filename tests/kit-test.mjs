import { launchBrowser } from "./browser.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { fabricNormals } from "../render/riders/tailoring.js";
import { bunchLimbs } from "../bunch.js";
import { riderLimit } from "../visibility.js";
import { equipment } from "../render/bikes/equipment.js";
const map = fabricNormals();
assert.equal(map.image.data.length, 512 * 256 * 4);
let raised = 0;
for (let i = 0; i < map.image.data.length; i += 4) {
  const [x, y, z, a] = map.image.data.subarray(i, i + 4);
  assert.equal(a, 255);
  assert(Math.abs(Math.hypot(x - 128, y - 128, z - 128) - 127) < 2);
  if (z < 248) raised++;
}
assert(raised > 1000);
const wheelIndices = {};
for (const low of [true, false]) {
  const g = {};
  bunchLimbs(g, {}, low);
  const thigh = g.bunchThigh;
  const { color, position, trim } = thigh.attributes;
  const sides = low ? 5 : 6;
  assert.equal(trim.count, riderLimit);
  assert.equal(trim.meshPerAttribute, 2);
  assert.equal(thigh.index.count, sides * 6 * 6);
  let bands = 0;
  for (let i = 0; i < thigh.index.count; i += 3) {
    const indices = thigh.index.array.subarray(i, i + 3);
    const stripe = indices.filter((k) => color.getX(k) < 0);
    if (!stripe.length) continue;
    assert.equal(stripe.length, 3, "Team colour bled onto skin or shorts");
    const heights = Array.from(stripe, (k) => position.getY(k) + 0.5);
    assert(Math.abs(Math.min(...heights) - 0.59) < 1e-6);
    assert(Math.abs(Math.max(...heights) - 0.65) < 1e-6);
    bands++;
  }
  assert.equal(bands, 2 * sides);
  equipment(g, {}, low);
  for (const part of Object.values(g)) {
    assert(part.attributes.position.array.every(Number.isFinite));
    assert(part.attributes.normal.array.every(Number.isFinite));
    assert(Math.max(...part.index.array) < part.attributes.position.count);
  }
  const wheel = g.raceWheel;
  wheelIndices[low ? "performance" : "high"] = wheel.index.count;
  assert(
    wheel.userData.shadowIndices > 0 &&
      wheel.userData.shadowIndices < wheel.index.count,
  );
  if (!low) {
    const { position, normal } = g.raceWheel.attributes;
    let walls = 0;
    for (let i = 0; i < position.count; i++) {
      const radius = Math.hypot(position.getY(i), position.getZ(i));
      if (Math.abs(radius - 0.278) < 0.0001) {
        assert(position.getX(i) * normal.getX(i) > 0);
        walls++;
      }
    }
    assert(walls >= 56);
  }
}
const browser = await launchBrowser();
try {
  for (const mode of ["performance", "high"]) {
    const results = [];
    for (const file of [process.argv[2], "engine.js"].filter(Boolean)) {
      const page = await browser.newPage({
        viewport: { width: 800, height: 500 },
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 500));
      });
      await page.route("**/engine.js", (route) =>
        route.fulfill({
          contentType: "text/javascript",
          body: fs.readFileSync(file, "utf8"),
        }),
      );
      await page.goto("http://localhost:3000");
      const stats = await page.evaluate(
        async ([mode, wheelCount, station, weather]) => {
          const { create } = await import("../engine.js"),
            { race } = await import("../race.js");
          const draw = await create(mode);
          const gl = document.querySelector("canvas").getContext("webgl2");
          const tally = { triangles: 0, calls: 0, completeWheels: 0 };
          for (const name of [
            "drawElements",
            "drawArrays",
            "drawElementsInstanced",
            "drawArraysInstanced",
          ]) {
            const original = gl[name].bind(gl);
            gl[name] = (...args) => {
              tally.calls++;
              if (name === "drawElementsInstanced" && args[1] === wheelCount)
                tally.completeWheels += args.at(-1);
              if (args[0] === gl.TRIANGLES)
                tally.triangles +=
                  ((name.includes("Elements") ? args[1] : args[2]) *
                    (name.includes("Instanced") ? args.at(-1) : 1)) /
                  3;
              original(...args);
            };
          }
          const r = race();
          for (const q of r.group) q.s += station;
          r.camera = "shoulder";
          r.weather = weather;
          draw(r, 1, false);
          gl.readPixels(
            0,
            0,
            1,
            1,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            new Uint8Array(4),
          );
          if (gl.getError() !== gl.NO_ERROR) throw Error("GL failure");
          return tally;
        },
        [
          mode,
          wheelIndices[mode],
          Number(process.env.STATION ?? 3420),
          Number(process.env.WEATHER ?? 0),
        ],
      );
      console.log(mode, file, stats);
      assert.deepEqual(errors, []);
      if (file === "engine.js")
        assert(stats.completeWheels > 0, "Wheel draw range was not restored");
      results.push(stats);
      await page.close();
    }
    if (results.length === 2) {
      assert(results[1].triangles < results[0].triangles * 1.05);
      assert(results[1].calls <= results[0].calls + 2);
    }
  }
} finally {
  await browser.close();
}
