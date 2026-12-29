import { shaderProbe } from "../bench/shader-probe.mjs";
import assert from "node:assert/strict";
import { reliefShader } from "../../src/render/terrain/alpine.js";
import { launchBrowser } from "../helpers/browser.mjs";

// A flat, uniformly wooded survey isolates the canopy from the photo
// underneath. Compare the same patch translated by each scan period.
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000/");
  const probe = await page.evaluateHandle(shaderProbe, {
    size: 512,
    fragment: `
      #define texture2D texture
      uniform vec3 cameraPosition;
      uniform vec2 offset;
      out vec4 pixel;
      ${reliefShader}
      void main(){
        vec2 p=vec2(21000.,14000.)+offset+gl_FragCoord.xy;
        vec3 light=woodLight(p,1300.,1.,1200.,0.,vec3(.03,.06,.02));
        pixel=vec4(light*.33,1.);
      }`,
  });
  const stats = await page.evaluate(async ({ gl, program }) => {
    const n = gl.drawingBufferWidth;
    const bytes = new Uint8Array(await (await fetch("woodlight.mip")).arrayBuffer());
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    for (let size = n, level = 0, start = 0; size; size >>= 1, level++) {
      gl.texImage2D(gl.TEXTURE_2D, level, gl.R8, size, size, 0, gl.RED,
        gl.UNSIGNED_BYTE, bytes, start);
      start += size * size;
    }
    const offset = gl.getUniformLocation(program, "offset");
    function sample(x, y) {
      const pixels = new Uint8Array(n * n * 4);
      gl.uniform2f(offset, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.readPixels(0, 0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      if (gl.getError() !== gl.NO_ERROR) throw Error("Forest render failed");
      return pixels;
    }
    const base = sample(0, 0);
    function correlation(x, y) {
      const other = sample(x, y);
      // Pearson correlation of the crown lighting in the green channel.
      let xy = 0, xx = 0, yy = 0, xSum = 0, ySum = 0;
      for (let i = 1; i < base.length; i += 4) {
        const a = base[i], b = other[i];
        xSum += a;
        ySum += b;
        xy += a * b;
        xx += a * a;
        yy += b * b;
      }
      const count = n * n;
      return (xy - xSum * ySum / count) /
        Math.sqrt((xx - xSum ** 2 / count) * (yy - ySum ** 2 / count));
    }
    return {
      near: correlation(1, 0),
      east: correlation(285, 0),
      north: correlation(0, 285),
      rotated: correlation(.6 * 493, -.8 * 493),
      across: correlation(.8 * 493, .6 * 493),
    };
  }, probe);
  console.log(stats);
  assert(stats.near > 0.2);
  for (const key of ["east", "north", "rotated", "across"])
    assert(Math.abs(stats[key]) < 0.15, key);
} finally {
  await browser.close();
}
