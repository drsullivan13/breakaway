import fs from "node:fs";
import { build } from "esbuild";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
// Hold the camera and lighting fixed to isolate changes inside the rim.
const bundle = await build({
  stdin: {
    resolveDir: process.cwd(),
    contents: `
import * as T from "three";
import {buildBike} from "./player-bike.js";
import {spokeLayer} from "./wheel-spokes.js";
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setSize(960,320);
const scene=new T.Scene();
scene.background=new T.Color(0xc5cdd2);
const cam=new T.OrthographicCamera(-1.14,1.14,.38,-.38,.01,10);
cam.position.set(2,0,0);
cam.lookAt(0,0,0);
const geo={},mats={};
buildBike(geo,mats,false);
const rims=new T.InstancedMesh(geo.carbonWheel,mats.carbonWheel,3);
const spokes=spokeLayer(false);
const light=new T.DirectionalLight(0xffeccc,2.4);
light.position.set(3,5,1);
scene.add(rims,spokes.mesh,light,new T.HemisphereLight(0xffffff,0x777777,1.8));
let previous;
export function frame(i){
  spokes.reset(i/60);
  for(let j=0;j<3;j++){
    const speed=[0,1.5,12][j];
    const matrix=new T.Matrix4().makeRotationX(-i*speed/(60*.344)).setPosition(0,0,(1-j)*.76);
    rims.setMatrixAt(j,matrix);
    rims.setColorAt(j,new T.Color(0xffcd03));
    spokes.add(matrix,speed,true);
  }
  rims.instanceMatrix.needsUpdate=true;
  spokes.finish();
  renderer.render(scene,cam);
  const gl=renderer.getContext(), pixels=new Uint8Array(960*320*4);
  gl.readPixels(0,0,960,320,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
  const delta=[0,0,0];let n=0;
  if (previous) for(let y=50;y<270;y++)for(let x=50;x<270;x++){
    const d=(x-159.5)**2+(y-159.5)**2;if(d<45**2||d>105**2)continue;
    for(let j=0;j<3;j++) {const k=4*(y*960+x+j*320);delta[j]+=Math.abs(pixels[k+1]-previous[k+1]);} n++;
  }
  previous=pixels;
  window.changes=delta.map(d=>d/Math.max(1,n));
  return renderer.domElement.toDataURL().split(",")[1];
}`,
  },
  bundle: true,
  format: "esm",
  write: false,
});
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 700));
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/spoke-demo.js", (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: bundle.outputFiles[0].text,
    }),
  );
  await page.route("**/demo.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<link rel="icon" href="data:,">',
    }),
  );
  await page.goto("http://localhost:3000/demo.html");
  fs.mkdirSync("../scratch/spoke-demo", { recursive: true });
  for (let i = 0; i < Number(process.env.FRAMES || 12); i++) {
    const data = await page.evaluate(
      async (i) => (await import("/spoke-demo.js")).frame(i),
      i,
    );
    assert.deepEqual(errors, []);
    if (i) {
      const [still, slow, fast] = await page.evaluate(() => window.changes);
      console.log({ still, slow, fast });
      assert(still < 0.05 && slow > 0.4 && fast < 0.08);
    }
    fs.writeFileSync(
      "../scratch/spoke-demo/" + i + ".png",
      Buffer.from(data, "base64"),
    );
  }
} finally {
  await browser.close();
}
