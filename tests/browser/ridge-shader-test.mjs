import { shaderProbe } from "../bench/shader-probe.mjs";
import assert from "node:assert/strict";
import { ridgeShader } from "../../src/render/terrain/ridge.js";
import { launchBrowser } from "../helpers/browser.mjs";

// Probe the real shader with a constant regional survey and two synthetic
// overlapping strips. No stage download or local web server required.
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  const probe = await page.evaluateHandle(shaderProbe, {
    size: 1,
    fragment: `
      uniform vec3 cameraPosition;
      out vec4 pixel;
      ${ridgeShader}
      void main(){
        vec2 metres=vec2(30000.,13000.)+gl_FragCoord.xy-.5;
        vec2 uv=(metres-vec2(7183.36,0.))/vec2(57466.88,28733.44);
        pixel=vec4(ridgePhoto(vec2(uv.x,1.-uv.y),vec3(40./255.)),1.);
      }`,
  });
  const pixels = await page.evaluate(({ gl, program }) => {
    const uniform = (name) => gl.getUniformLocation(program, name);
    const pixel = new Uint8Array(4);
    function sample(a, b, distance = 0, x = 26000) {
      gl.uniform3f(uniform("cameraPosition"), 30000 + distance, 0, 13000);
      for (const [i, light] of [a, b].entries()) {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA,
          gl.UNSIGNED_BYTE, new Uint8Array([light, light, light, 255]));
        gl.uniform1i(uniform("ridgeMap" + i), i);
        gl.uniform3f(uniform("ridgeRect" + i), x, 8000, light == null ? 0 : 1);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return pixel[1];
    }
    return {
      base: sample(null, null), same: sample(40, 40), far: sample(80, 80, 4000),
      edge: sample(80, null, 0, 30000), half: sample(80, null, 3175),
      overlap: sample(20, 60), light: sample(80, null), dark: sample(null, 20),
    };
  }, probe);
  console.log(pixels);
  for (const key of ["same", "far", "edge", "overlap"])
    assert(Math.abs(pixels[key] - pixels.base) <= 1);
  assert(pixels.dark < 17 && pixels.light > 100);
  assert(pixels.base < pixels.half && pixels.half < pixels.light);
} finally {
  await browser.close();
}
