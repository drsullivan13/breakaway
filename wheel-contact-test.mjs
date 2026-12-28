import assert from "node:assert/strict";
import fs from "node:fs";
import { vergeHeight } from "./verge-height.js";
import { Object3D } from "three";
const prev = global.fetch;
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { at, roadSlope, direction, shoulder } = await import("./race.js");
global.fetch = prev;
const chunks = new Map();
for (let n = 0; n <= 406; n++) {
  const begin = n * 160 || -32,
    points = [];
  for (let s = begin; s <= Math.min(n * 160 + 160, 65068); s += 2) {
    const d = direction(s),
      extra = s - Math.min(65000, Math.max(0, s)),
      slope = roadSlope(s);
    for (const sign of [-1, 1]) {
      const x = sign * shoulder(s),
        dist = extra / Math.hypot(1, slope);
      points.push(
        at(s, 0) + x * Math.cos(d) - dist * Math.sin(d),
        at(s) + dist * slope,
        at(s, 1) - x * Math.sin(d) - dist * Math.cos(d),
      );
    }
  }
  chunks.set(n, { roadY: vergeHeight(Float32Array.from(points), 2, begin) });
}
const bike = new Object3D();
const before = [],
  after = [];
let worst,
  missing = 0;
function error(s) {
  const n = Math.max(0, Math.floor(s / 160)),
    t = Math.floor(s / 2) * 2;
  const a = bike.matrix.elements;
  let err = 0;
  for (const z of [0.51, -0.51]) {
    const x = a[12] + a[8] * z,
      y = a[13] + a[9] * z,
      v = a[14] + a[10] * z;
    const h =
      chunks.get(n).roadY(t, x, v) ??
      chunks.get(n - 1)?.roadY(t, x, v) ??
      chunks.get(n + 1)?.roadY(t, x, v) ??
      chunks.get(n)?.roadY(t - 8, x, v) ??
      chunks.get(n)?.roadY(t + 8, x, v);
    if (h == null) {
      console.log("missing", s, x, v);
      missing++;
      return;
    }
    err = Math.max(err, Math.abs(h - y));
  }
  return err * 1000;
}
const fit = process.argv.includes("--baseline")
  ? null
  : (await import("./wheel-contact.js")).fitWheels;
for (let i = 0; i <= 65000; i++) {
  const s = i === 65000 ? i : i + [0, 0.27, 0.54, 0.89][i % 4],
    d = direction(s);
  for (const side of [-1, 0, 1]) {
    const x = side * Math.min(2.68, shoulder(s) - 0.61);
    bike.position.set(
      at(s, 0) + x * Math.cos(d),
      at(s),
      at(s, 1) - x * Math.sin(d),
    );
    bike.rotation.set(
      Math.atan(roadSlope(s)),
      d + 0.11 * Math.sin(0.45 * s + side),
      0,
      "YXZ",
    );
    bike.updateMatrix();
    const old = error(s);
    if (old == null) continue;
    if (!worst || old > worst.mm) worst = { s, x, mm: old };
    before.push(old);
    if (fit) {
      fit(bike, s, chunks);
      bike.updateMatrix();
      after.push(error(s) ?? old);
    }
  }
}
for (const a of [before, after])
  if (a.length) {
    a.sort((x, y) => x - y);
    console.log({
      count: a.length,
      median: a[Math.floor(a.length * 0.5)],
      p95: a[Math.floor(a.length * 0.95)],
      max: a.at(-1),
      over5mm: a.filter((d) => d > 5).length,
    });
  }
console.log({ missing, worst });

assert.equal(missing, 0);
assert.equal(before.length, 195003);
if (fit) {
  assert.equal(after.length, before.length);
  assert(after.at(-1) < 0.1);
  // When the rider is outside streamed geometry the centreline transform
  // remains usable, including for a helper arriving from behind.
  const previous = bike.matrix.clone();
  fit(bike, 64000, new Map());
  bike.updateMatrix();
  assert(bike.matrix.equals(previous));

  const { spray } = await import("./effects.js");
  let points;
  const mist = spray({
    add: (m) => {
      points = m;
    },
  });
  const tracks = new Float64Array(176 * 6).fill(NaN);
  tracks.set([35, 1.75, 10, 0, -0.15, Math.sqrt(1 - 0.15 ** 2)]);
  const player = { id: 0, v: 9, s: 57070, x: 1.4 };
  const state = {
    weather: 1,
    p: player,
    group: [player, { ...player, id: 1 }],
    time: 0,
  };
  mist(state, tracks);
  const pos = points.geometry.attributes.position;
  assert.equal(points.geometry.drawRange.count, 90);
  assert(Math.abs(pos.getX(0) - 35) < 1e-5);
  assert(Math.abs(pos.getY(0) - (1.75 - 0.04 * 0.15)) < 1e-5);
  assert(Math.abs(pos.getZ(0) - (10 + 0.04 * tracks[5])) < 1e-5);
  state.weather = 2;
  mist(state, tracks);
  assert.equal(points.material.size, 0.038);
  state.weather = 0;
  mist(state, tracks);
  assert.equal(points.visible, false);
  console.log(
    "Off-course fallback, rear tyre spray and weather changes passed",
  );
}

const { clearRock } = await import("./hillside.js");
let clear = 0,
  rejected = 0;
for (let s = 0; s <= 65000; s += 2) {
  const d = direction(s),
    c = Math.cos(d),
    sn = Math.sin(d);
  for (const side of [-1, 1]) {
    bike.rotation.set(0.17, d, 0.11, "XYZ");
    bike.scale.set(0.55, 0.5, 0.71);
    function accepted(offset) {
      const x = side * (shoulder(s) + offset);
      bike.position.set(at(s, 0) + x * c, at(s), at(s, 1) - x * sn);
      bike.updateMatrix();
      return clearRock(bike.matrix);
    }
    assert(!accepted(0.24));
    if (accepted(1.6)) clear++;
    else rejected++;
  }
}
assert(clear > 60000 && rejected > 0);
console.log({ clear, rejected });
