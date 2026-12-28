// Inspect a temporary build just before the main pass. Count updates only
// for objects belonging to the race scene, excluding the independent camera.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { build } from "esbuild";
import { launchBrowser } from "./browser.mjs";

const source = readFileSync("view.js", "utf8");
const render = "    renderer.render(scene, cam);";
assert(source.includes(render));
const contents = source.replace(render, "    return inspect(scene);") + `
const updates = new Map();
const update = T.Object3D.prototype.updateMatrixWorld;
T.Object3D.prototype.updateMatrixWorld = function(force) {
  updates.set(this, (updates.get(this) || 0) + 1);
  return update.call(this, force);
};
export function beginFrame() { updates.clear(); }
function inspect(scene) {
  if (scene.matrixWorldAutoUpdate) throw Error("Automatic scene traversal enabled");
  let calls = 0;
  const snapshot = new Map();
  scene.traverse(node => {
    calls += updates.get(node) || 0;
    snapshot.set(node, node.matrixWorld.clone());
  });
  scene.updateMatrixWorld(true);
  for (const [node, matrix] of snapshot) {
    if (!node.matrixWorld.equals(matrix))
      throw Error("Stale world matrix for " + node.type + " " + node.id);
  }
  return { calls, objects: snapshot.size };
}
`;
const result = await build({
  stdin: { contents, resolveDir: process.cwd() },
  bundle: true, minify: true, format: "esm", write: false, external: ["./race.js"],
});
const browser = await launchBrowser();
try {
  for (const mode of ["performance", "high"]) {
    const page = await browser.newPage({ viewport: { width: 740, height: 450 } });
    await page.route("**/engine.js", route => route.fulfill({
      contentType: "text/javascript", body: result.outputFiles[0].text,
    }));
    await page.goto("http://localhost:3000");
    const frames = await page.evaluate(async mode => {
      const { create, beginFrame } = await import("/engine.js");
      const { race } = await import("/race.js");
      const draw = await create(mode, 0);
      const r = race();
      return [10, 12, 3519, 3521, 3521, 45150, 64950, 20].map((s, i) => {
        const d = s - r.p.s;
        for (const q of r.group) q.s += d;
        r.rear = i === 4;
        r.weather = i === 5 ? 1 : i === 6 ? 2 : 0;
        r.tick(1 / 60);
        beginFrame();
        return draw(r, 1 / 60, false);
      });
    }, mode);
    for (const { calls, objects } of frames) {
      assert(objects > 100);
      assert(calls <= (mode === "high" ? 6 : 4));
    }
    console.log(mode, frames);
    await page.close();
  }
} finally {
  await browser.close();
}
