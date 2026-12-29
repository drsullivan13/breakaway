import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";
import { markingAt, markingShader, scanOrigin } from "../../src/render/road/road-markings.js";
import "../../tools/node-stage.mjs";
const { canopyCoordinates } = await import("../../src/render/terrain/canopy.js");

// Compare both shipping shader stages with explicit stroke intersections.
// Render one pixel per case in a single draw, including both mesh copies
// at a scan wrap and 8 mm footprints near the end of the route.
const probes = [];
for (const [period, stroke] of [[13, 3], [13 / 3, 3], [2, 0.55]]) {
  for (const width of [0.008, 0.17, 1.6, 3.6, 7, 13, 37]) {
    for (const m of [-26, 0, 62790, 62998, 63000, 63005, 63010, 63015, 63064, 63128, 63192]) {
      for (const shift of [0, stroke / 2 - 0.002, stroke / 2, period / 2]) {
        const metres = m + shift;
        const origins = period === 2 ? [0] : [scanOrigin(metres / 5), scanOrigin((metres - 160) / 5)];
        for (const origin of new Set(origins)) {
          if (period === 2 && m > 0) continue;
          let sum = 0;
          const start = metres - width / 2, end = start + width;
          for (let i = Math.floor(start / period); i <= Math.ceil(end / period); i++) {
            const left = Math.max(start, i * period - stroke / 2);
            const right = Math.min(end, i * period + stroke / 2);
            sum += Math.max(0, right - left);
          }
          probes.push([metres / 5, metres / 5 - origin, width, period, stroke, sum / width]);
        }
      }
    }
  }
}
const styles = [0, 1, 2];
const codes = [-1, ...[0, 1].flatMap((flag) =>
  styles.map((i) => markingAt(styles, i * 13, flag)))];
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  const [pixels, wear] = await page.evaluate(({ probes, canopyCoordinates, markingShader, codes }) => {
    const canvas = document.createElement("canvas");
    canvas.width = probes.length;
    canvas.height = 1;
    const gl = canvas.getContext("webgl2", { antialias: false });
    const program = gl.createProgram();
    function attach(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    attach(gl.VERTEX_SHADER, `
      layout(location=0) in vec2 coord;
      layout(location=1) in vec3 shape;
      out float paintMetres;
      out vec2 aggregateShift;
      out vec4 wearPlace;
      out vec3 params;
      out float decoded;
      void main(){
        vec2 uv=vec2(0.,coord.x);
        const float codes[7]=float[7](${codes.map((x) => x.toFixed(1)).join(",")});
        vec4 roadPlace=vec4(0.,0.,codes[gl_VertexID%7],coord.y);
        float markingStyle, edgeInset, kerb;
        vec3 chalkPlace=vec3(0.),vChalk;
        vec2 canopyUV;
        ${canopyCoordinates}
        decoded=(markingStyle+1.+3.*kerb)/6.;
        params=shape;
        gl_Position=vec4((float(gl_VertexID)+.5)*2./${probes.length}.-1.,0.,0.,1.);
        gl_PointSize=1.;
      }`);
    attach(gl.FRAGMENT_SHADER, `
      in float paintMetres;
      in vec2 aggregateShift;
      in vec4 wearPlace;
      uniform bool showWear;
      in vec3 params;
      in float decoded;
      out vec4 pixel;
      ${markingShader}
      void main(){
        if(showWear){
          pixel=vec4(15.*(wearPlace.x-.5)+.5,fract(wearPlace.y),5.*wearPlace.z,wearPlace.w);
          return;
        }
        pixel=vec4(paintCoverage(paintMetres,params.x,params.y,params.z),.5+2.*aggregateShift,decoded);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(probes.flat()), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 8);
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.drawArrays(gl.POINTS, 0, probes.length);
    const data = new Uint8Array(probes.length * 4);
    gl.readPixels(0, 0, probes.length, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
    const paint = [...data];
    gl.uniform1i(gl.getUniformLocation(program, "showWear"), 1);
    gl.drawArrays(gl.POINTS, 0, probes.length);
    gl.readPixels(0, 0, probes.length, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
    return [paint, [...data]];
  }, { probes, canopyCoordinates, markingShader, codes });
  // Both road sections must sample the same stone where the local
  // origin changes. Neither axis should lock to the 5 m scan period.
  const shifts = new Map(), repairs = new Map();
  let worst = 0;
  for (const [i, probe] of probes.entries()) {
    assert(Math.abs(pixels[4 * i + 3] / 255 - (i % 7) / 6) < 0.004);
    const shift = pixels.slice(4 * i + 1, 4 * i + 3);
    if (shifts.has(probe[0])) assert.deepEqual(shift, shifts.get(probe[0]));
    shifts.set(probe[0], shift);
    const field = wear.slice(4 * i, 4 * i + 4);
    if (repairs.has(probe[0])) assert.deepEqual(field, repairs.get(probe[0]));
    repairs.set(probe[0], field);
    const m = probe[0] * 5;
    const age = Math.sin(m * 0.021);
    const v = (m + 1.6 * Math.sin(m * 0.073) + 3.4 * age) / 64;
    const delta = field[1] / 255 - v;
    assert(Math.abs(delta - Math.round(delta)) < 0.004);
    assert(Math.abs(field[3] / 255 - (0.72 + 0.28 * age)) < 0.004);
    const error = Math.abs(pixels[4 * i] / 255 - probe[5]);
    worst = Math.max(worst, error);
    assert(error < 0.01, JSON.stringify({ probe, error }));
  }
  for (const axis of [0, 1]) {
    const values = [63000, 63005, 63010, 63015, 63064, 63128, 63192].map((m) => shifts.get(m / 5)[axis]);
    assert(Math.max(...values) - Math.min(...values) > 60);
  }
  const repeats = [63000, 63064, 63128, 63192].map(m => repairs.get(m / 5));
  for (const axis of [1, 3])
    assert(new Set(repeats.map(field => field[axis])).size >= 3);
  console.log({ samples: probes.length, worst });
} finally {
  await browser.close();
}
