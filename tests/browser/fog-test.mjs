import assert from "node:assert/strict";
import { fogDensity, stormDensity, terrainFog } from "../../src/render/terrain/fog.js";
import { launchBrowser } from "../helpers/browser.mjs";
import { shaderProbe } from "../bench/shader-probe.mjs";

// Each pixel spans 50 m. Measure the shader directly from the rider
// to beyond the sky sphere, with a channel for each weather mode.
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  const probe = await page.evaluateHandle(shaderProbe, {
    size: 256,
    fragment: `
      out vec4 pixel;
      ${terrainFog}
      float mist(float metres,float weather){
        float density=weather<.5?${fogDensity[0]}:${stormDensity};
        return terrainMist(metres*density,weather);
      }
      void main(){
        float m=(gl_FragCoord.x-.5)*50.;
        pixel=vec4(mist(m,0.),mist(m,1.),mist(m,2.),1.);
      }`,
  });
  const row = await page.evaluate(({ gl }) => {
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const data = new Uint8Array(256 * 4);
    gl.readPixels(0, 0, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
    return Array.from(data);
  }, probe);
  for (let i = 0; i < 256; i++) {
    for (let w = 0; w <= 2; w++) {
      const index = i * 4 + w;
      if (i) assert(row[index] >= row[index - 4]);
      const path = i * 50 * fogDensity[w];
      if (!w || path <= 0.5)
        assert(Math.abs(row[index] - 255 * (1 - Math.exp(-path * path))) < 1);
    }
    if (i < 128) assert.equal(row[4 * i + 2], row[8 * i + 1]);
  }
  const rain = metres => row[4 * (metres / 50) + 1];
  assert(rain(2000) > 150 && rain(2000) < 220);
  assert(rain(5000) > rain(2000) && rain(5000) < 250);
  assert.equal(rain(11300), 255);
  console.log("Rain opacity at 2, 5 and 11.3 km", [2000, 5000, 11300].map(rain));
} finally {
  await browser.close();
}
