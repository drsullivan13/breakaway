import { launchBrowser } from "./browser.mjs";
import { build } from "esbuild";
import assert from "node:assert/strict";
import * as T from "three";
import { precipitation } from "../precipitation.js";

for (const soft of [false, true]) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 100);
  const update = precipitation(scene, soft);
  const race = { time: 7200, weather: 0, wind: 1 };
  camera.position.set(50000, 2000, 20000);
  camera.updateMatrixWorld();
  update(race, camera, 600, 2000, false);
  race.weather = 1;
  update(race, camera, 600, 2000, true);
  assert.equal(scene.children.length, 0);
  update(race, camera, 600, 2000, false);
  const mesh = scene.children[0];
  const { seed } = mesh.geometry.attributes;
  const u = mesh.material.uniforms;
  assert.equal(seed.array.byteLength, soft ? 24576 : 49152);
  assert.equal(mesh.geometry.instanceCount, seed.count);
  assert.equal(mesh.material.depthWrite, false);
  assert.equal(mesh.material.depthTest, true);
  const start = u.offset.value.clone();
  race.time += 0.125;
  camera.position.z -= 2;
  camera.updateMatrixWorld();
  update(race, camera, 600, 2000, false);
  assert.deepEqual(u.velocity.value.toArray(), [5, -7.8, 16]);
  const shift = u.offset.value.clone().sub(start).multiplyScalar(20);
  for (const [i, delta] of [0.625, -0.975, 2].entries()) {
    const cycles = (shift.getComponent(i) - delta) / 20;
    assert(Math.abs(cycles - Math.round(cycles)) < 1e-10);
  }
  update(race, camera, 600, 2000, false);
  assert.deepEqual(u.velocity.value.toArray(), [5, -7.8, 16]);
  race.weather = 2;
  race.wind = -1;
  camera.position.z += 10;
  race.time += 0.125;
  update(race, camera, 300, 600, false);
  assert.deepEqual(u.velocity.value.toArray(), [-2.75, -1.35, 0]);
  assert.equal(u.snow.value, 1);
  assert.equal(seed.version, 0);
  update(race, camera, 300, 600, true);
  assert(!mesh.visible);
  assert.equal(scene.children.length, 1);
}

// Isolate precipitation from road spray and animated foliage. Read the
// framebuffer to check actual coverage, occlusion, pause and draw calls.
const bundle = await build({
  stdin: {
    contents: `
    import * as T from "three";
    import { precipitation } from "./precipitation.js";
    const renderer = new T.WebGLRenderer();
    renderer.setSize(480, 320);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(65, 1.5, .1, 50);
    const wall = new T.Mesh(new T.PlaneGeometry(5, 5), new T.MeshBasicMaterial({color:0}));
    wall.position.z = -.5;
    scene.add(wall);
    const update = precipitation(scene, true);
    const gl = renderer.getContext();
    const data = new Uint8Array(480 * 320 * 4);
    window.draw = (weather, time, reduced=false, block=false) => {
      wall.visible = block;
      update({ weather, time, wind: 0 }, camera, 320, 1000, reduced);
      renderer.render(scene, camera);
      gl.readPixels(0,0,480,320,gl.RGBA,gl.UNSIGNED_BYTE,data);
      let light = 0;
      for (let i=0;i<data.length;i+=4) light += data[i];
      return {light,calls:renderer.info.render.calls};
    };
  `,
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  minify: true,
});
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  for (const weather of [1, 2]) {
    const [first, paused, moved, reduced, covered, dry] = await page.evaluate(
      (w) => [
        window.draw(w, 10),
        window.draw(w, 10),
        window.draw(w, 10.1),
        window.draw(w, 10.2, true),
        window.draw(w, 10.3, false, true),
        window.draw(0, 10.4),
      ],
      weather,
    );
    assert(first.light > 0 && first.calls === 1);
    assert.deepEqual(first, paused);
    assert.notEqual(moved.light, first.light);
    assert.equal(covered.light, 0);
    assert.deepEqual(reduced, { light: 0, calls: 0 });
    assert.deepEqual(dry, reduced);
    console.log({ weather, first, moved, covered });
  }
} finally {
  await browser.close();
}
