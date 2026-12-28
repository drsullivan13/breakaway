import assert from "node:assert/strict";
import { build } from "esbuild";
import { launchBrowser } from "./browser.mjs";

// Exercise Three's single-channel upload path in a real WebGL2 context.
const bundle = await build({
  stdin: {
    contents:
      'export { snowTracks } from "./snow-tracks.js"; export { WebGLRenderer } from "three";',
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: "esm",
  write: false,
});
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  await page.route("**/snow-test.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: bundle.outputFiles[0].text,
    }),
  );
  await page.goto("http://localhost:3000/snow-tracks.js");
  const result = await page.evaluate(async () => {
    const { snowTracks, WebGLRenderer } = await import("./snow-test.js");
    const renderer = new WebGLRenderer();
    const gl = renderer.getContext();
    const tracks = snowTracks();
    const group = [
      { id: 0, s: 121, x: 0, v: 8 },
      { id: 1, s: 125, x: 1, v: 8 },
    ];
    const r = { group, p: group[0], time: 0, weather: 2 };
    const fb = gl.createFramebuffer();
    const pixels = new Uint8Array(256 * 512 * 4);
    const upload = gl.texSubImage2D.bind(gl);
    let bytes = 0,
      calls = 0;
    gl.texSubImage2D = (...args) => {
      if (args[6] === gl.RED) {
        calls++;
        bytes += args[4] * args[5];
      }
      upload(...args);
    };
    function draw(expectedCalls) {
      const before = calls;
      tracks.flush(renderer);
      if (calls - before !== expectedCalls)
        throw Error("Unexpected uploads at " + r.time);
      const map = tracks.texture.value;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        renderer.properties.get(map).__webglTexture,
        0,
      );
      gl.readPixels(0, 0, 256, 512, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (gl.getError() !== gl.NO_ERROR)
        throw Error("WebGL upload or readback failed");
      const mismatch = map.image.data.findIndex((v, i) => pixels[i * 4] !== v);
      if (mismatch !== -1)
        throw Error("Stale snow pixel " + mismatch + " at " + r.time);
    }
    tracks.update(r);
    draw(1);
    draw(0);
    for (let frame = 0; frame < 40; frame++) {
      // Several physics steps per frame, crossing both ends of the ring.
      for (let step = 0; step < 5; step++) {
        r.time += 0.125;
        for (const q of group) {
          q.s++;
          q.x = Math.sin(r.time + q.id) * 2;
        }
        tracks.update(r);
      }
      draw(1);
      draw(0);
    }
    r.weather = 1;
    tracks.update(r);
    r.weather = 2;
    tracks.update(r);
    draw(1);
    r.p.s += 150;
    tracks.update(r);
    draw(1);
    renderer.dispose();
    return { calls, bytes };
  });
  assert.equal(result.calls, 43);
  assert(result.bytes < (43 * 256 * 512) / 2);
  console.log("Snow texture readbacks matched the CPU mask", result);
} finally {
  await browser.close();
}
