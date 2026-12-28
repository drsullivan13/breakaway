import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    const { create } = await import("./engine.js"),
      { race } = await import("./race.js");
    const r = race();
    r.group.splice(1);
    r.p.s = 3435;
    const draw = await create("high", 3435);
    const gl = document.querySelector("canvas").getContext("webgl2");
    const use = gl.useProgram.bind(gl);
    let loc, prog, grass, meadow;
    gl.useProgram = (program) => {
      use(program);
      if (!program) return;
      if (!grass) {
        grass = gl.getUniformLocation(program, "grassTime");
        if (grass) meadow = program;
      }
      if (loc) return;
      loc = gl.getUniformLocation(program, "treeTime");
      if (loc) prog = program;
    };
    window.sample = (wind) => {
      r.wind = wind;
      draw(r, 0.09, false);
      if (!prog) throw Error("No animated foliage drawn");
      if (!meadow) throw Error("No animated meadow drawn");
      const time = gl.getUniform(prog, loc);
      if (
        gl.getUniform(meadow, grass) !== time ||
        gl.getUniform(meadow, gl.getUniformLocation(meadow, "grassWind")) !==
          wind
      )
        throw Error("Tree and meadow wind out of sync");
      return [
        time,
        gl.getUniform(prog, gl.getUniformLocation(prog, "crosswind")),
      ];
    };
  });
  const read = (wind) => page.evaluate((w) => window.sample(w), wind);
  const a = await read(-1),
    b = await read(1);
  assert(b[0] > a[0]);
  assert.equal(a[1], -1);
  assert.equal(b[1], 1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const c = await read(1),
    d = await read(1);
  assert.deepEqual(c, d);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const e = await read(1);
  assert(e[0] > d[0]);
  assert.deepEqual(errors, []);
  console.log({ a, b, c, d, e });
} finally {
  await browser.close();
}
