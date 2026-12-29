import assert from "node:assert/strict";
import { armSurface } from "../../src/render/riders/rider-arm.js";
import { legSurface } from "../../src/render/riders/rider-leg.js";
import { kitDepth } from "../../src/render/riders/rider-depth.js";
import { shadowRange } from "../../src/render/visibility.js";
import * as T from "three";

for (const [mesh, vertices, faces] of [
  [armSurface(false, 22).mesh, 12 * 15, 336],
  [legSurface(false).mesh, 14 * 34, 924],
]) {
  const g = mesh.geometry;
  for (const active of [22, 2, 0, 6, 22]) {
    const count = active * faces * 3;
    g.setDrawRange(0, count);
    mesh.onBeforeShadow();
    const { start, count: length } = g.drawRange;
    assert.equal(start, 22 * faces * 3);
    assert.equal(start + g.userData.shadowIndices * 22, g.index.count);
    assert.equal(length, active * g.userData.shadowIndices);
    assert(length <= count / 3);
    for (let i = 0; i < length; i++) {
      assert.equal(
        Math.floor(g.index.getX(start + i) / vertices),
        Math.floor(i / g.userData.shadowIndices),
      );
    }
    mesh.onAfterShadow();
    assert.deepEqual(g.drawRange, { start: 0, count });
  }
}
const geo = {
  jersey: new T.PlaneGeometry(1, 1, 40, 14),
  bibPanel: new T.PlaneGeometry(1, 1, 28, 8),
};
kitDepth(geo);
for (const g of Object.values(geo)) {
  const mesh = new T.InstancedMesh(g, new T.MeshBasicMaterial(), 40);
  shadowRange(mesh);
  mesh.sunCount = 32;
  mesh.onBeforeShadow();
  const { start, count } = g.drawRange;
  assert.equal(mesh.count, 32);
  assert.equal(start + count, g.index.count);
  assert(count < start * 0.4);
  for (let i = start; i < start + count; i++)
    assert(g.index.getX(i) < g.attributes.position.count);
  mesh.onAfterShadow();
  assert.equal(mesh.count, 40);
  assert.deepEqual(g.drawRange, { start: 0, count: start });
}
console.log(
  "Sun pass ranges restored for jerseys, shorts and 0–22 animated limbs",
);
