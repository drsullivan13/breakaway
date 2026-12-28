// Inspect every kit together under neutral lighting with the actual race
// geometry, texture generator, material hooks and instanced draw path.
import { launchBrowser } from "./browser.mjs";
import { build } from "esbuild";
import { readFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const result = await build({
  stdin: {
    resolveDir: process.cwd(),
    contents:
      readFileSync("view.js", "utf8") +
      `
import { jersey } from "./assets.js";
jersey(geo,false);
armKit(geo,materials,false);
sleeves(geo,false);
for(const item of [materials.jersey,materials.sleeve])fabricFinish(item,climate);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(1800,1140);
const cam=new T.OrthographicCamera(-1.92,1.92,1.216,-1.216,.1,20);
cam.position.z=4;
const scene=new T.Scene(),line=new Batch("riders");
scene.background=new T.Color(0x111724);
const light=new T.DirectionalLight(0xfff3e6,2.3);
light.position.set(-.42,.68,.78);
scene.add(light,new T.HemisphereLight(0xdbe6ff,0xffeddd,1.64),line);
let i=0;
for(const [row,count] of [5,6,6,5].entries())for(let col=0;col<count;col++){
 base.position.set(.632*(col-(count-1)*.5),.60*(1.5-row)-.26,0);
 base.updateMatrix();
 line.shape("jersey",i,0,0,0,1,1,1);
 for(const side of [-1,1]){
  line.rod(i,new V(.176*side,.45,0),new V(.233*side,.244,-.025),1,"sleeve");
 }
 line.shape("number",i*8,0,0,0,1,1,1);
 i++;
}
line.finish();
// Each rider has two separate papers with a common tile on the back.
const numbers=line.parts.number;
const {position,uv,tile}=numbers.geometry.attributes;
if(numbers.count!==22 || position.count!==2*9*7) throw Error("Race number geometry");
for(let j=0;j<22;j++) if(tile.getX(j)!==j*8) throw Error("Wrong race number");
for(let j=0;j<position.count/2;j++){
 const other=j+position.count/2;
 if(position.getX(j)>=0 || position.getX(other)<=0 ||
    uv.getX(j)!==uv.getX(other) || uv.getY(j)!==uv.getY(other))
   throw Error("Race number placement");
}
window.inspectKit=(weather)=>{
 climate.value=weather;
 renderer.render(scene,cam);
 // The race lens uses alpha as a rider mask. This isolated kit viewer
 // skips the lens, so restore opacity before canvas compositing reads RGB.
 const gl=renderer.getContext();
 gl.colorMask(false,false,false,true);
 gl.clearColor(0,0,0,1);
 gl.clear(gl.COLOR_BUFFER_BIT);
 gl.colorMask(true,true,true,true);
 const canvas=renderer.domElement;
 const ctx=document.createElement("canvas").getContext("2d");
 ctx.canvas.width=canvas.width;ctx.canvas.height=canvas.height;
 ctx.drawImage(canvas,0,0);
 const colours=[];
 for(let j=0;j<22;j++){
   const p=new V().setFromMatrixPosition(new T.Matrix4().fromArray(line.parts.jersey.instanceMatrix.array,16*j));
   p.y+=.27;
   p.project(cam);
   const tile=ctx.getImageData((1+p.x)*900-45,(1-p.y)*570-66,90,102).data;
   let rgb=[0,0,0];
   for(let k=0;k<tile.length;k+=4) for(let ch=0;ch<3;ch++)rgb[ch]+=tile[k+ch];
   colours.push(rgb.map(x=>Math.round(x/(90*102))));
 }
 return {colours,gl:renderer.getContext().getError(),png:canvas.toDataURL().split(",")[1]};
};
`,
  },
  bundle: true,
  external: ["./race.js"],
  format: "esm",
  write: false,
  minify: true,
  plugins: [
    {
      name: "inspect-jersey",
      setup(b) {
        b.onLoad({ filter: /\/assets\.js$/ }, ({ path }) => ({
          contents: readFileSync(path, "utf8") + "\nexport {jersey};",
        }));
      },
    },
  ],
});
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 800));
  });
  await page.route("**/inspect-kit.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: Buffer.from(result.outputFiles[0].contents),
    }),
  );
  await page.goto("http://localhost:3000");
  await page.evaluate(async () => {
    await import("../inspect-kit.js");
  });
  const dry = await page.evaluate(() => window.inspectKit(0));
  assert.deepEqual(errors, []);
  assert.equal(dry.gl, 0);
  assert.equal(new Set(dry.colours.map((c) => c.join(","))).size, 22);
  mkdirSync("../scratch", { recursive: true });
  const { writeFileSync } = await import("node:fs");
  writeFileSync("../scratch/jerseys.png", Buffer.from(dry.png, "base64"));
  const wet = await page.evaluate(() => {
    const { colours, gl } = window.inspectKit(1);
    return { colours, gl };
  });
  assert.equal(wet.gl, 0);
  for (let i = 0; i < 22; i++)
    assert.notDeepEqual(dry.colours[i], wet.colours[i]);
  assert.deepEqual(errors, []);
  console.log("All 22 team kits distinct, with dry and wet material response");
} finally {
  await browser.close();
}
