import assert from "node:assert/strict";
import { Vector3 } from "three";
import { buildBike } from "../../src/render/bikes/player-bike.js";
import {
  chainPath,
  wheels,
  chainOffset,
  frontTeeth,
  driveRatio,
} from "../../src/render/bikes/drivetrain.js";
import { advanceCranks } from "../../src/render/riders/cycling-motion.js";

for (const low of [true, false]) {
  const g = {},
    m = {};
  buildBike(g, m, low);
  const path = chainPath(low);
  const last = path.at(-1);
  assert(Math.abs(last.distance - 120 * 0.0127) < 1e-6);
  for (const key of ["y", "z", "ny", "nz"])
    assert.equal(last[key], path[0][key]);
  let spans = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i];
    assert(b.distance > a.distance);
    const wheel = wheels[b.wheel];
    assert(
      Math.abs(Math.hypot(b.y - wheel.y, b.z - wheel.z) - Math.abs(wheel.r)) <
        1e-9,
    );
    if (a.wheel === b.wheel) continue;
    spans++;
    for (const pt of [a, b])
      assert(Math.abs((b.y - a.y) * pt.ny + (b.z - a.z) * pt.nz) < 1e-8);
  }
  assert.equal(spans, 4);
  const { position, normal, uv } = g.driveChain.attributes;
  assert.equal(uv.getX(uv.count - 1), 60);
  assert.equal(m.driveChain.map.generateMipmaps, true);
  const idx = g.driveChain.index.array;
  const v = new Vector3(),
    a = new Vector3(),
    b = new Vector3(),
    n = new Vector3();
  for (let j = 0; j < idx.length; j += 3) {
    v.fromBufferAttribute(position, idx[j]);
    a.fromBufferAttribute(position, idx[j + 1]).sub(v);
    b.fromBufferAttribute(position, idx[j + 2]).sub(v);
    n.fromBufferAttribute(normal, idx[j]);
    assert(a.cross(b).dot(n) > 0);
  }
  assert(idx.length / 3 <= (low ? 340 : 620));
  for (const item of Object.values(g)) {
    assert(item.attributes.position.array.every(Number.isFinite));
    assert(item.attributes.normal.array.every(Number.isFinite));
    assert(Math.max(...item.index.array) < item.attributes.position.count);
  }
  console.log(
    low ? "Performance" : "High",
    idx.length / 3,
    "chain triangles, four tangent runs, closed loop",
  );
}
const tau = Math.PI * 2;
for (let i = -360; i <= 360; i++) {
  const p = (i * tau) / 360;
  const u = chainOffset(p);
  assert(u >= 0 && u < 1);
  const delta = chainOffset(p + tau / frontTeeth) - u;
  assert(Math.abs(Math.abs(delta) - 0.5) < 1e-9);
  assert(Math.abs(wheels[1].r * driveRatio - wheels[0].r) < 1e-10);
}
const rider = { phase: 2.2, id: 0, stand: 0, v: 13, watts: 0 };
for (let i = 0; i < 60; i++) advanceCranks(rider, 1 / 60, 0, 0);
const settled = rider.phase;
for (let i = 0; i < 60; i++) advanceCranks(rider, 1 / 60, 0, 0);
assert.equal(settled, rider.phase);
assert.equal(rider.rpm, 0);
rider.watts = 300;
advanceCranks(rider, 0.01, 0, 0);
assert(
  rider.phase > settled && chainOffset(rider.phase) !== chainOffset(settled),
);
console.log("Link pitch, freewheel and drive resumption passed");
