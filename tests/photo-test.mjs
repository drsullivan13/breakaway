import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as T from "three";
import { cutting } from "../cutting.js";
global.fetch = fetchAsset;
const { shoulder } = await import("../race.js");
const { stations, photoCache, stationAt, photoStart } =
  await import("../panorama.js");
const credits = fs.readFileSync("d618/credits.txt", "utf8");
for (const [i, s] of stations.entries()) {
  const webp = fs.readFileSync("d618/" + s + ".webp");
  assert.equal(webp.toString("ascii", 8, 12), "WEBP");
  assert(credits.includes("\n" + s + " https://"));
  assert.equal(stationAt(s), i === stations.length - 1 ? -1 : i);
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
  assert(cache.get(i) && cache.get(i + 1));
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
  const materials = { stone: { map: null } };
  for (const start of [480, 640, 800]) {
    const batch = new T.Group();
    cutting(
      batch,
      start,
      (s) => new T.Matrix4().makeTranslation(0, 0, -s),
      shoulder,
      materials,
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
  "32 licensed textures, 3-view streaming, jumps, cancellation, fallback, cliff seams and clearance passed",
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
const update = photoStart(new T.Scene(), false, 0);
const camera = new T.PerspectiveCamera();
await update.ready;
assert(update(0, camera));
assert(!label.isHidden);
const initialWrites = writes;
for (let s = 1; s < 20; s++) assert(update(s, camera));
assert.equal(writes, initialWrites);
assert(!update(19, camera, true));
assert(label.isHidden);
assert(update(19, camera));
for (let s = 900; s <= 65000; s++) assert(!update(s, camera));
assert.equal(writes, initialWrites + 3);
assert(label.isHidden);
assert.equal(photoRequests, 3);
assert.equal(releases, 3);
update(0, camera);
await new Promise((resolve) => setImmediate(resolve));
assert(update(0, camera));
assert(!update(-1, camera));
assert.equal(releases, 6);
console.log("Panorama visibility, exit and re-entry passed");
