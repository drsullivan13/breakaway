import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as T from "three";
import { cutting, cliffMaterial } from "../../src/render/road/cutting.js";
const { shoulder, at } = await import("../../src/race.js");
const { stations, photoCache, stationAt, photoStart } =
  await import("../../src/render/terrain/panorama.js");
const credits = fs.readFileSync("dist/d618/credits.txt", "utf8");
// Keep both quality tiers and the bake manifest in sync with the camera.
const expected = stations.map((s) => s + ".webp").sort();
for (const dir of ["dist/d618", "dist/compact/d618"])
  assert.deepEqual(
    fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".webp"))
      .sort(),
    expected,
  );
assert.deepEqual(
  Array.from(credits.matchAll(/^(\d+) https:/gm), (match) => Number(match[1])),
  stations,
);
for (const [i, s] of stations.entries()) {
  const webp = fs.readFileSync("dist/d618/" + s + ".webp");
  assert.equal(webp.toString("ascii", 8, 12), "WEBP");
  assert.equal(stationAt(s), i);
}
let disposed = 0,
  closed = 0,
  loaded = 0;
const texture = () => ({
  dispose() {
    disposed++;
  },
  image: {
    close() {
      closed++;
    },
  },
});
const cache = photoCache(async () => {
  loaded++;
  return texture();
});
for (let s = 0; s < 900; s++) {
  const i = stationAt(s);
  await cache.move(i);
  assert(cache.count() <= 3);
  assert(cache.get(i));
  if (s < 420) assert(cache.get(i + 1));
  else {
    assert.equal(cache.count(), 1);
    assert.equal(stations[i], 775);
  }
}
assert.equal(loaded, stations.length);
cache.move(-1);
assert.equal(closed, loaded);
assert.equal(disposed, loaded);
const requests = [];
const busy = photoCache(
  (s, signal) =>
    new Promise((resolve, reject) =>
      requests.push({ s, signal, resolve, reject }),
    ),
);
const stale = busy.move(8);
busy.move(2);
for (const req of requests.slice(0, 3)) {
  assert(req.signal.aborted);
  req.resolve(texture());
}
await stale;
assert.equal(closed, loaded + 3);
assert.equal(busy.get(8), undefined);
requests[3].reject(Error("Missing"));
requests[4].resolve(texture());
requests[5].resolve(texture());
await busy.move(2);
assert(!busy.get(2) && busy.get(3));
busy.move(-1);
assert.equal(closed, loaded + 5);
for (const soft of [true, false]) {
  let prev = null;
  const row = (soft ? 7 : 13) * 3;
  const fractures = { value: new T.Texture() };
  const material = cliffMaterial(new T.Texture(), fractures);
  const shader = { uniforms: {}, fragmentShader: T.ShaderLib.lambert.fragmentShader };
  material.onBeforeCompile(shader);
  assert.equal(shader.uniforms.cragMap, fractures);
  assert(shader.fragmentShader.includes("dFdx(heightField)"));
  for (const start of [480, 640, 800]) {
    const batch = new T.Group();
    cutting(
      batch,
      start,
      (s) => new T.Matrix4().makeTranslation(0, 0, -s),
      shoulder,
      material,
      soft,
    );
    const g = batch.children[0].geometry;
    const p = g.attributes.position.array;
    assert(p.every(Number.isFinite));
    for (let i = 0; i < p.length; i += 3)
      assert(p[i] - shoulder(-p[i + 2]) > 0.8);
    if (prev) assert.deepEqual(prev, p.slice(0, row));
    prev = p.slice(-row);
  }
}
console.log(
  `${stations.length} licensed textures, 3-view streaming, jumps, cancellation, fallback, cliff seams and clearance passed`,
);

let writes = 0,
  photoRequests = 0,
  releases = 0;
const label = {
  style: {},
  set hidden(value) {
    writes++;
    this.isHidden = value;
  },
};
global.document = {
  createElement: () => label,
  querySelector: () => ({ append() {} }),
};
global.fetch = async () => {
  photoRequests++;
  return { ok: true, blob: async () => ({}) };
};
global.createImageBitmap = async () => ({
  close() {
    releases++;
  },
});
const scene = new T.Scene();
const update = photoStart(scene, false, 0);
const { first, second, blend, travel } =
  scene.children[0].children[0].material.uniforms;
const camera = new T.PerspectiveCamera();
await update.ready;
assert(update(0, camera));
assert(!label.isHidden);
const initialWrites = writes;
const start = first.value,
  next = second.value;
assert(start && next && start !== next);
for (let s = 1; s < 20; s++) {
  assert(update(s, camera));
  const weight = T.MathUtils.smoothstep(s / 20, 0.28, 0.72);
  assert.equal(first.value, weight === 1 ? next : start);
  assert.equal(travel.value.x, weight === 1 ? s - 20 : s);
  assert.equal(blend.value, weight === 1 ? 0 : weight);
  if (blend.value > 0) assert.equal(second.value, next);
}
assert.equal(writes, initialWrites);
assert(!update(19, camera, true));
assert(label.isHidden);
assert(update(19, camera));
for (let s = 900; s <= 65000; s++) assert(!update(s, camera));
assert.equal(writes, initialWrites + 3);
assert(label.isHidden);
assert.equal(photoRequests, 3);
assert.equal(releases, 3);
assert.equal(first.value, null);
assert.equal(second.value, null);
update(0, camera);
await new Promise((resolve) => setImmediate(resolve));
assert(update(0, camera));
assert(!update(-1, camera));
assert.equal(releases, 6);
console.log("Panorama visibility, exit and re-entry passed");

// A single anchored view spans both recordings. Walk through the former
// transitions in both directions, including a rear glance and a jump.
const valleyScene = new T.Scene();
const ride = photoStart(valleyScene, true, 395);
const view = valleyScene.children[0].children[0].material.uniforms;
await ride.ready;
await new Promise((resolve) => setImmediate(resolve));
const afterEntry = photoRequests;
function place(s) {
  camera.position.set(at(s, 0), at(s) + 2, at(s, 1));
  ride(s, camera);
}
place(407.5);
assert(view.entering.value);
assert.equal(view.blend.value, 0.5);
const valley = view.second.value;
assert(valley);
for (const s of [
  416, 420, 545, 562.5, 580, 680, 730, 760, 775, 790, 817, 860, 899, 550,
]) {
  place(s);
  assert(view.ridge.value && !view.entering.value);
  assert.equal(view.first.value, valley);
  assert.equal(view.blend.value, 0);
  assert.equal(view.progress.value, s);
  assert(view.offset.value.length() < 1);
  assert.equal(view.offset.value.length() === 0, s === 775);
  assert.equal(photoRequests, afterEntry);
}
const shift = view.offset.value.clone();
camera.position.x += 1;
ride(550, camera);
assert(view.offset.value.x > shift.x);
assert(!ride(550, camera, true));
assert(label.isHidden);
assert(ride(550, camera));
assert.equal(view.first.value, valley);
assert(!ride(900, camera));
assert.equal(view.first.value, null);
assert.equal(view.second.value, null);
assert(label.isHidden);
console.log(
  "Continuous D618 ridge, camera parallax and rear-view recovery passed",
);

for (const missing of [0, 20]) {
  global.fetch = async (url) => ({
    ok: url !== `d618/${missing}.webp`,
    blob: async () => ({}),
  });
  const scene = new T.Scene();
  const show = photoStart(scene, false, 0);
  await show.ready;
  await new Promise((resolve) => setImmediate(resolve));
  const { first, blend, travel } =
    scene.children[0].children[0].material.uniforms;
  for (const s of [0, 10, 19]) {
    assert(show(s, camera));
    assert(first.value);
    assert.equal(blend.value, 0);
    assert.equal(travel.value.x, missing === 0 ? s - 20 : s);
  }
  show(900, camera);
}
console.log("Panorama crossfade and single-photo fallback passed");
