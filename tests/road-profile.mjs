// Exercise the real section builder without counting GPU rasterization time.
import { build } from "esbuild";
import { launchBrowser } from "./browser.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const args = process.argv.slice(2);
const previous = args.find(arg => arg !== "--all");
const source = fs.readFileSync(previous || "view.js", "utf8");
const result = await build({
  stdin: {
    resolveDir: process.cwd(),
    contents:
      source +
      `
export function profile(all){
  const cases=all ? Array.from({length:407},(_,n)=>n) : [0,3,4,21,46,100,104,110,123,181,221,262,282,283,300,343,383,390,404,406];
  const sums=[], times=[], longest=[], costs={};
  let allocatedBytes=0, usedBytes=0;
  function checksum(batch){
    let hash=1;
    function add(attr,length=attr?.array.length){
      if(!attr)return;
      const a=attr.array;
      const bytes=new Uint8Array(a.buffer,a.byteOffset,length*a.BYTES_PER_ELEMENT);
      for(let i=0;i<bytes.length;i++)hash=Math.imul(hash^bytes[i],16777619);
    }
    for (const m of batch.children){
      if(m.isInstancedMesh){
        for (const attr of [m.instanceMatrix,m.instanceColor]) {
          if (attr.count < m.count) throw new Error("Scenery capacity exceeded");
          allocatedBytes+=attr.array.buffer.byteLength;
          usedBytes+=m.count*attr.itemSize*attr.array.BYTES_PER_ELEMENT;
          add(attr,m.count*attr.itemSize);
        }
      }else{
        for(const a of Object.values(m.geometry.attributes))add(a);
        add(m.geometry.index);
      }
    }
    for (const array of [batch.grassRows, batch.grassBounds]) if (array) add({array});
    return hash;
  }
  for(let pass=0;pass<(all?1:4);pass++)for(const n of cases){
    const callbacks=[];
    const stream=roadAhead(segment,()=>{},f=>callbacks.push(f));
    let max=0,elapsed=0;
    stream.prepare(n);
    while(callbacks.length){
      const cb=callbacks.shift(),t=performance.now();
      cb({didTimeout:false,timeRemaining:()=>20});
      const dt=performance.now()-t;
      max=Math.max(max,dt);elapsed+=dt;
      // Other render tasks reuse this transform between callbacks.
      place(48950,1,.3,.15);
    }
    const batch=stream.take(n);
    if(all || pass){times.push(elapsed);longest.push(max); (costs[n]??=[]).push([elapsed,max]);}
    if(all || pass===1)sums.push(checksum(batch));
    for(const m of batch.children)if(m.isInstancedMesh)m.dispose();else m.geometry.dispose();
  }
  const q=(a,p)=>+a.sort((x,y)=>x-y)[Math.floor(a.length*p)].toFixed(2);
  return {sums, allocatedBytes, usedBytes, median:q(times,.5),p95:q(times,.95),medianLongest:q(longest,.5),p95Longest:q(longest,.95),village:costs[282]};
}`,
  },
  bundle: true,
  minify: true,
  write: false,
  format: "esm",
  external: ["./race.js"],
});
const b = await launchBrowser();
try {
  for (const mode of ["performance", "high"]) {
    const p = await b.newPage({ viewport: { width: 640, height: 400 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("**/engine.js", (r) =>
      r.fulfill({
        contentType: "text/javascript",
        body: result.outputFiles[0].text,
      }),
    );
    await p.goto("http://localhost:3000");
    const stats = await p.evaluate(async ({mode, all}) => {
      const { create, profile } = await import("../engine.js");
      await create(mode, 16640);
      return profile(all);
    }, { mode, all: args.includes("--all") });
    if (!previous) assert.equal(stats.allocatedBytes, stats.usedBytes);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ mode, ...stats }));
    await p.close();
  }
} finally {
  await b.close();
}
