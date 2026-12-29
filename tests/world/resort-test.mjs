import * as T from "three";
import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";

import { descent } from "../helpers/descent-scenario.mjs";
const { island, resort } = await import("../../src/render/scenery/resort.js");
const { at, courseMetres, shoulder, race, roadBend } = await import("../../src/race.js");
// Both mesh resolutions must follow the same asphalt scan as the stage.
for (const soft of [true, false]) {
  const batch = new T.Group();
  batch.shape = () => {};
  const asphalt = new T.MeshBasicMaterial();
  resort(batch, new T.Object3D(), asphalt, new T.MeshBasicMaterial(), soft);
  assert.equal(batch.children.length, 3);
  assert.equal(batch.apron.material, asphalt);
  const n = soft ? 48 : 80;
  const g = batch.apron.geometry;
  assert.equal(g.index.count, n * 10 * 6);
  const { position, uv, roadPlace, chalkPlace } = g.attributes;
  assert.equal(roadPlace.count, position.count);
  assert.equal(chalkPlace.count, position.count);
  assert.ok(chalkPlace.array.every((v) => v === 0));
  for (let i = 0; i < position.count; i++) assert.ok(roadPlace.getZ(i) < 0);
  assert.deepEqual(position.array.slice(0, 33), position.array.slice(-33));
  for (let s = 15990; s <= 16026; s += 2) {
    const angle = Math.atan2(at(s, 1) - island.z, at(s, 0) - island.x);
    const row = (1 + angle / (2 * Math.PI)) * n;
    const i = Math.floor(row);
    const v = T.MathUtils.lerp(uv.getY(i * 11), uv.getY((i + 1) * 11), row - i);
    assert.ok(Math.abs(v * 5 - courseMetres(s)) < 0.15, `${s}: ${v * 5 - courseMetres(s)}`);
  }
}

let clear = Infinity,
  ring = Infinity;
for (let s = 15500; s < 16600; s++) {
  ring = Math.min(
    ring,
    Math.hypot(at(s, 0) - island.x, at(s, 1) - island.z) -
      shoulder(s) -
      island.r,
  );
  for (let k = s + 24; k < s + 600; k += 2) {
    if (Math.abs(at(s) - at(k)) > 2) continue;
    clear = Math.min(
      clear,
      Math.hypot(at(s, 0) - at(k, 0), at(s, 1) - at(k, 1)) -
        shoulder(s) -
        shoulder(k),
    );
  }
}
console.log({ ring, clear });
assert(ring > 2.5 && clear > 3);
for (const weather of [0, 1, 2])
  for (const hz of [8, 30, 60]) {
    const r = descent(race, weather);
    for (const [i, q] of r.group.entries())
      Object.assign(q, { s: 15820 - 4 * i, x: 0, v: 14 });
    let min = Infinity,
      peak = 0;
    for (let i = 0; i < 90 * hz && r.p.s < 16140; i++) {
      r.tick(1 / hz);
      for (const [j, q] of r.group.entries()) {
        assert(Math.abs(q.x) <= shoulder(q.s) - 0.6);
        if (j && Math.abs(r.group[j - 1].x - q.x) < 0.62)
          min = Math.min(min, r.group[j - 1].s - q.s);
        if (q.s >= 15948 && q.s <= 16066)
          peak = Math.max(peak, Math.abs(roadBend(q.s)) * q.v * q.v);
      }
    }
    assert(r.p.s >= 16140 && min > 2.1 && peak < [4.2, 3, 1.65][weather]);
    console.log({ weather, hz, min, peak, s: r.p.s });
  }
