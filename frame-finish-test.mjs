import fs from "node:fs";
import { build } from "esbuild";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const result = await build({
  stdin: {
    resolveDir: process.cwd(),
    contents: `
import * as T from "three";
import {buildBike} from "./player-bike.js";
import {frameFinish} from "./frame-finish.js";
import {spokeLayer} from "./wheel-spokes.js";
export async function demo(low,side){
 const gfx=new T.WebGLRenderer({antialias:true});
 gfx.setSize(1200,660);
 const scene=new T.Scene(), cam=new T.OrthographicCamera(-1,1,.55,-.55,.01,10);
 scene.background=new T.Color(0xd1d7d9);
 cam.position.set(side*3,.65,.45);
 cam.lookAt(0,.51,0);
 const g={},m={};
 buildBike(g,m,low);
 const sky=await new T.TextureLoader().loadAsync("/sky.jpg");
 sky.wrapS=T.RepeatWrapping;
 frameFinish(m,sky,{value:low?1:0});
 const light=new T.DirectionalLight(0xffeccc,2.7);
 light.position.set(-2,5,1);
 scene.add(light,new T.HemisphereLight(0xffffff,0xaaa799,1.6));
 const spokes=spokeLayer(low);
 function part(id,y,z,color=0xffffff){
  const mesh=new T.InstancedMesh(g[id],m[id],1);
  const mat=new T.Matrix4().makeTranslation(0,y,z);
  mesh.setMatrixAt(0,mat);mesh.setColorAt(0,new T.Color(color)); scene.add(mesh);
  if(id==="carbonWheel")spokes.add(mat,0,true);
 }
 const bike=side===1?0xffcc05:0x1252a9;
 if(side===1){part("carbonFrame",0,0);part("driveChain",0,0);}
 else part("rivalFrame",0,0,bike);
 part("carbonFork",0,0,bike);
 part("crankset",.32,.03);
 part("cassette",.344,.51);
 spokes.reset(0);
 for(const z of [-.51,.51])part("carbonWheel",.344,z,bike);
 spokes.finish();scene.add(spokes.mesh);
 gfx.render(scene,cam);
 const image=gfx.domElement.toDataURL().split(",")[1];
 gfx.dispose();
 return image;
}
`,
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
    if (m.type() === "error") errors.push(m.text().slice(0, 1800));
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/frame-demo.js", (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: result.outputFiles[0].text,
    }),
  );
  await page.route("**/demo.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<link rel="icon" href="data:,">',
    }),
  );
  await page.goto("http://localhost:3000/demo.html");
  fs.mkdirSync("../scratch", { recursive: true });
  for (const low of [false, true])
    for (const side of [1, -1]) {
      const frame = await page.evaluate(
        async ([low, side]) => (await import("/frame-demo.js")).demo(low, side),
        [low, side],
      );
      assert.deepEqual(errors, []);
      const pixels = Buffer.from(frame, "base64");
      assert(pixels.length > 30000);
      fs.writeFileSync(
        "../scratch/bike-finish-" + low + "-" + side + ".png",
        pixels,
      );
      console.log(low, side, pixels.length);
    }
} finally {
  await browser.close();
}
