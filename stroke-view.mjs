import { chromium } from "playwright-core";
import { build } from "esbuild";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1100, height: 620 },
  });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const js = await build({
    stdin: {
      contents: `
import * as T from "three";
import {legSurface,pedalStroke} from "./rider-leg.js";
import {raceKit,packShoe} from "./rider-kit.js";
const render=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
render.setSize(1100,620);
document.body.style.margin="0";
document.body.appendChild(render.domElement);
const scene=new T.Scene();
scene.background=new T.Color(0x374554);
scene.add(new T.HemisphereLight(0xf9faff,0xb4a2a2,1.36));
const key=new T.DirectionalLight(0xffefd7,2.5);
key.position.set(-2,3,2);
scene.add(key);
const edge=new T.DirectionalLight(0xcce6fc,1.35);
edge.position.set(1,2,-3);scene.add(edge);
const camera=new T.OrthographicCamera(-.55,.55,.31,-.31,.01,8);
const geo={}, mat={};
raceKit(geo,mat,false);packShoe(geo,mat,false);
const legs=legSurface(false);
scene.add(legs.mesh);
const shoes=[-1,1].map(()=>{const m=new T.Mesh(geo.shoe,mat.shoe);scene.add(m);return m});
const frame=new T.Matrix4();
window.shot=(phase,shoe)=>{
 legs.reset();
 for(const side of [-1,1]){
 const l=pedalStroke(phase,side,0,0);
 legs.add(frame,l,side,0xc28963,0xffd41f);
 const m=shoes[side>0?1:0];m.rotation.x=l.pitch;m.position.copy(l.pedal);
 }
 legs.finish();
 if(shoe){
 legs.mesh.visible=false;shoes[0].visible=false;
 shoes[1].position.set(0,0,0);shoes[1].rotation.x=0;
 camera.position.set(.74,.48,.54);camera.zoom=3;camera.lookAt(0,.05,0);
 }else{
 camera.position.set(1.5,.65,2.1);camera.zoom=.65;camera.lookAt(0,.53,0);
 }
 camera.updateProjectionMatrix();
 render.render(scene,camera);
 return render.domElement.toDataURL("image/jpeg",.97).split(",")[1]
}
`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
  });
  await page.addScriptTag({ content: js.outputFiles[0].text });
  fs.mkdirSync("../scratch", { recursive: true });
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
    const jpg = await page.evaluate(
      (i) => window.shot((i * Math.PI) / 4, i === 8),
      i,
    );
    fs.writeFileSync(
      "../scratch/stroke-" + i + ".jpg",
      Buffer.from(jpg, "base64"),
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
