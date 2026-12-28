import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { reliefShader } from "./alpine.js";

// Run the actual shader's weight calculation against a hemisphere of slopes.
// Replace only the texture reads with an RGB encoding of the selected planes.
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  const pixels = await page.evaluate((shader) => {
    const canvas = document.createElement("canvas");
    canvas.width = 360;
    canvas.height = 91;
    const gl = canvas.getContext("webgl2");
    const program = gl.createProgram();
    function attach(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program, s);
    }
    attach(
      gl.VERTEX_SHADER,
      `
    void main(){
      gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
    }`,
    );
    const start = shader.indexOf("float cliffLight(");
    const end = shader.indexOf("float wallA=", start);
    attach(
      gl.FRAGMENT_SHADER,
      `
    out vec4 pixel;
    ${shader.slice(start, end).replace("float cliffLight", "vec3 cliffLight")}
      return w;
    }
    void main(){
      vec2 angle=radians(floor(gl_FragCoord.xy));
      vec3 n=vec3(cos(angle.x)*sin(angle.y),cos(angle.y),sin(angle.x)*sin(angle.y));
      pixel=vec4(cliffLight(vec2(0.),0.,n,0.,0.),1.);
    }`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.disable(gl.DITHER);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const data = new Uint8Array(360 * 91 * 4);
    gl.readPixels(0, 0, 360, 91, gl.RGBA, gl.UNSIGNED_BYTE, data);
    return Array.from(data);
  }, reliefShader);
  let worst = 1;
  for (let i = 0; i < pixels.length; i += 4) {
    const azimuth = (((i / 4) % 360) * Math.PI) / 180;
    const tilt = (Math.floor(i / 4 / 360) * Math.PI) / 180;
    // The area preserved by a projection is the absolute dot product
    // of the terrain normal and the normal to the texture plane.
    const x = Math.cos(azimuth) * Math.sin(tilt);
    const z = Math.sin(azimuth) * Math.sin(tilt);
    const area = [
      Math.abs(0.6 * x - 0.8 * z),
      Math.abs(0.8 * x + 0.6 * z),
      Math.cos(tilt),
    ];
    const weights = pixels.slice(i, i + 3);
    const total = weights.reduce((a, b) => a + b, 0);
    assert(Math.abs(total - 255) <= 1);
    const retained = area.reduce((v, a, k) => v + a * weights[k], 0) / total;
    worst = Math.min(worst, retained);
    for (let k = 0; k < 3; k++) if (area[k] < 0.1) assert.equal(weights[k], 0);
  }
  assert(worst > 0.575);
  console.log(
    pixels.length / 4,
    "slopes, minimum weighted projected area",
    worst,
  );
} finally {
  await browser.close();
}
