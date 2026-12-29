import assert from "node:assert/strict";
import { Matrix4 } from "three";
import { ventedShell, fieldHelmet } from "../../src/render/riders/helmet.js";
import { legSurface, pedalStroke } from "../../src/render/riders/rider-leg.js";
import { detailSelection, riderFeatures, roadModel, backNumber, rearFace } from "../../src/render/riders/rider-detail.js";

for (const low of [true, false]) {
  for (const mesh of [ventedShell(low), fieldHelmet(low)]) {
    const { position, normal } = mesh.attributes;
    for (const a of Object.values(mesh.attributes))
      assert(a.array.every(Number.isFinite));
    assert(Math.max(...mesh.index.array) < position.count);
    for (let i = 0; i < position.count; i++)
      assert(
        Math.abs(
          Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) - 1,
        ) < 0.001,
      );
    mesh.computeBoundingBox();
    assert(mesh.boundingBox.max.y > 0.15 && mesh.boundingBox.max.y < 0.18);
    assert(mesh.boundingBox.max.z > 0.15);
  }
  const legs = legSurface(low);
  const pick = detailSelection(legs.rivals, low ? 3.5 : 7);
  const riders = Array.from({ length: 64 }, (_, id) => ({
    id,
    x: 0,
    s: 100 + id * 0.1,
  }));
  const player = riders[0],
    helper = riders[62];
  helper.s = 100.02;
  const frame = new Matrix4();
  for (let i = 0; i < 60; i++) {
    const delivery = i % 3 === 0 ? helper : null;
    const choice = pick(riders, player, delivery, 1, 0.5);
    assert.equal(choice[0], 1);
    if (delivery) assert(choice[delivery.id]);
    assert.equal(
      choice.reduce((a, b) => a + b),
      legs.rivals + 1,
    );
    legs.reset();
    for (const q of riders)
      if (choice[q.id])
        for (const side of [-1, 1])
          legs.add(
            frame,
            pedalStroke(i * 0.4, side, 0.01, 0),
            side,
            0x765421,
            0x559aea,
          );
    legs.finish();
    const geo = legs.mesh.geometry;
    assert.equal(
      geo.drawRange.count,
      low ? geo.index.count : 924 * 3 * 2 * (legs.rivals + 1),
    );
    for (const a of Object.values(geo.attributes))
      assert.equal(a.array.length, a.updateRanges[0].count);
    riders.reverse();
  }
  const select = detailSelection(1, 3.5);
  const a = { id: 1, x: 0, s: 101 },
    b = { id: 2, x: 0, s: 101.1 };
  assert(select([b, a], player, null, 0, 1)[1]);
  b.s = 100.94;
  assert(select([a, b], player, null, 0, 1)[1]);
  b.s = 99.98;
  assert(select([a, b], player, null, 0, 1)[2]);
  assert(select([a, b], player, a, 0, 1)[1]);
  assert(!select([player], player, null, 0, 1)[1]);
  console.log(
    low ? "Performance" : "High",
    legs.rivals,
    "rivals, helmet geometry, full buffers, delivery priority and stability passed",
  );
}

// Two riders trade places repeatedly at each model boundary. Both
// approach from outside, then drift apart after six small oscillations.
for (const low of [true, false]) {
  const range = low ? 5 : 23;
  for (const [feature, edge] of [[roadModel, range], [backNumber, 15], [rearFace, 10]]) {
    for (const hz of [12, 30, 60, 120]) {
      const select = riderFeatures(low);
      let switches = 0, last = false, prior = false, unbuffered = 0;
      for (let frame = 0; frame < 8 * hz; frame++) {
        const t = frame / hz;
        const gap = edge + (t < 1 || t >= 7 ? 2 : 0.24 * Math.cos(t * 2 * Math.PI));
        const inside = feature === roadModel ? gap <= edge : gap < edge;
        if (prior !== inside) unbuffered++;
        prior = inside;
        const next = !!(select(175, gap, false, true) & feature);
        if (last !== next) switches++;
        last = next;
        assert.equal(select(1, edge + 0.1, false, true) & feature, 0);
      }
      assert.equal(unbuffered, 12);
      assert.equal(switches, 2);
    }
  }
  const select = riderFeatures(low);
  assert(select(3, range + 2, true, false) & roadModel);
  assert(!(select(3, range + 2, false, false) & roadModel));
  assert(select(4, 9, false, true) & rearFace);
  assert(!(select(4, 9, false, false) & rearFace));
  assert(select(5, range, false, false) & roadModel);
  assert(select(5, range + 0.6, false, false) & roadModel);
  assert(!(riderFeatures(low)(5, range + 0.6, false, false) & roadModel));
}
