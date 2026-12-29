import {
  insertRider,
  riderInRange,
  rockSelection,
  rockSource,
  screeLayer,
  shadowRange,
} from "../../src/render/visibility.js";
import * as T from "three";
import assert from "node:assert/strict";

for (const sense of [1, -1]) {
  const p = { s: 7000, id: 0 };
  // In camera order, later wheels need no road pose or projection.
  const ordered = [p];
  for (let id = 1; id < 176; id++) {
    const q = { id, s: p.s + id * sense };
    assert.equal(riderInRange(ordered, q, p, sense), id < 64);
    if (id < 64) insertRider(ordered, q, p, sense);
  }
  const helper = { s: 7000 + 120 * sense, id: 1 };
  const lineup = Array.from({ length: 174 }, (_, i) => ({
    id: i + 2,
    s: p.s + sense * (1 + ((i * 47) % 174)),
  }));
  lineup.push(p);
  lineup.unshift(helper);
  const candidates = lineup.splice(1);
  for (const rider of candidates)
    if (riderInRange(lineup, rider, p, sense))
      insertRider(lineup, rider, p, sense, helper);
  assert.equal(lineup[0], helper);
  assert.equal(lineup[1], p);
  assert.equal(lineup.length, 64);
  for (let j = 2; j < 64; j++) assert.equal((lineup[j].s - p.s) * sense, j - 1);
}
// Compare against a full stable sort, including ties at the cut and
// a player or helper who would otherwise be outside the first 64.
for (const sense of [1, -1]) {
  for (let size = 1; size <= 176; size++) {
    const rows = Array.from({ length: size }, (_, i) => ({
      id: i,
      s: (i * 41 + size) % 27,
    }));
    const player = rows.at(-1);
    const helper = size % 2 ? null : rows[0];
    const priority = (r) => (r === helper ? -2 : r === player ? -1 : 0);
    const expected = [...rows]
      .sort((a, b) => priority(a) - priority(b) || sense * (a.s - b.s))
      .slice(0, 64);
    const candidates = rows.splice(helper ? 1 : 0);
    const tracked = new Proxy(rows, {
      set(target, key, value) {
        assert(
          key === "length" || Number(key) < 64,
          "Sorted a discarded rider",
        );
        target[key] = value;
        return true;
      },
    });
    for (const q of candidates)
      if (riderInRange(tracked, q, player, sense))
        insertRider(tracked, q, player, sense, helper);
    assert.deepEqual(rows, expected);
  }
}
const geo = new T.BoxGeometry();
const wheel = new T.InstancedMesh(geo, new T.MeshBasicMaterial(), 12);
geo.userData.shadowIndices = 9;
geo.setDrawRange(2, 33);
shadowRange(wheel);
for (const n of [5, 0, 12, 3]) {
  wheel.sunCount = n;
  wheel.onBeforeShadow();
  assert.equal(wheel.count, n);
  assert.deepEqual(geo.drawRange, { start: 0, count: 9 });
  wheel.onAfterShadow();
  assert.equal(wheel.count, 12);
  assert.deepEqual(geo.drawRange, { start: 2, count: 33 });
}

const rocks = new T.InstancedMesh(
  new T.BoxGeometry(),
  new T.MeshBasicMaterial(),
  32,
);
const matrix = new T.Matrix4(),
  color = new T.Color();
for (let i = 0; i < 32; i++) {
  rocks.setMatrixAt(i, matrix.makeTranslation(i * 4, 0, -6));
  rocks.setColorAt(i, color.setRGB(i / 32, 0, 1));
}
// slice() preserves the subclass for the immutable source buffers.
class InstanceBuffer extends Float32Array {
  subarray() {
    assert.fail("Allocated a temporary view during instance selection");
  }
}
for (const attr of [rocks.instanceMatrix, rocks.instanceColor])
  attr.array = new InstanceBuffer(attr.array);
// Move a four-section window past the camera. A stationary visible
// section should survive a change of neighbours without a fresh upload.
const prepared = rockSource(rocks);
const sections = Array.from({ length: 5 }, (_, i) => ({
  scree: prepared.slice(i * 6, i * 6 + 6),
}));
const layer = screeLayer(rocks.geometry, rocks.material, 24);
const all = { intersectsSphere: () => true };
const middle = { intersectsSphere: (s) => s.center.x >= 24 && s.center.x < 48 };
layer.setSections(sections.slice(0, 4));
layer.selectRocks(all, middle);
assert.equal(layer.count, 24);
assert.equal(layer.sunCount, 6);
layer.selectRocks(middle, null);
const stableVersion = layer.instanceMatrix.version;
layer.setSections(sections.slice(1));
layer.selectRocks(middle, null);
assert.equal(layer.instanceMatrix.version, stableVersion);
layer.selectRocks(all, null);
assert.equal(layer.count, 24);
for (let i = 0; i < 24; i++) {
  layer.getMatrixAt(i, matrix);
  layer.getColorAt(i, color);
  assert.equal(matrix.elements[12], (i + 6) * 4);
  assert.equal(color.r, (i + 6) / 32);
}
layer.setSections([{}]);
assert(!layer.visible);
assert.equal(layer.count, 0);
layer.setSections([sections[0]]);
layer.selectRocks(all, null);
assert(layer.visible);
assert.equal(layer.count, 6);
layer.getMatrixAt(0, matrix);
assert.equal(matrix.elements[12], 0);

const select = rockSelection(rocks);
function volume(x, width) {
  const cam = new T.OrthographicCamera(-width, width, 8, -8, 0.1, 20);
  cam.position.x = x;
  cam.updateMatrixWorld();
  return new T.Frustum().setFromProjectionMatrix(
    matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
  );
}
for (let frame = 0; frame < 250; frame++) {
  const x = Math.round(Math.sin(frame * 0.076) * 96) + 45;
  const light = frame % 3 ? volume(x - 18, 10) : null;
  const camera = volume(x, 15);
  select(camera, light);
  const expected = [],
    sun = [];
  for (let i = 0; i < 32; i++) {
    const sphere = new T.Sphere(new T.Vector3(i * 4, 0, -6), Math.sqrt(3) / 2);
    if (light?.intersectsSphere(sphere)) sun.push(i);
    else if (camera.intersectsSphere(sphere)) expected.push(i);
  }
  assert.equal(rocks.sunCount, sun.length);
  assert.equal(rocks.count, sun.length + expected.length);
  for (const [i, id] of [...sun, ...expected].entries()) {
    rocks.getMatrixAt(i, matrix);
    rocks.getColorAt(i, color);
    assert.equal(matrix.elements[12], id * 4);
    assert.equal(color.r, id / 32);
  }
  const version = rocks.instanceMatrix.version;
  select(camera, light);
  assert.equal(rocks.instanceMatrix.version, version);
}
// Simulate skipped uploads while a mesh is culled. The next draw must
// include pending changes even if only a different slot moved this time.
const attrs = [rocks.instanceMatrix, rocks.instanceColor];
const gpu = attrs.map((attr) => attr.array.slice());
for (const attr of attrs) attr.clearUpdateRanges();
function drawSelection() {
  for (const [i, attr] of attrs.entries()) {
    for (const { start, count } of attr.updateRanges)
      gpu[i].set(attr.array.slice(start, start + count), start);
    attr.clearUpdateRanges();
    assert.deepEqual(gpu[i], attr.array);
  }
}
function show(ids) {
  select({ intersectsSphere: (s) => ids.includes(s.center.x / 4) }, null);
}
function checkSpan(start, count) {
  for (const attr of attrs)
    assert.deepEqual(attr.updateRanges, [
      { start: start * attr.itemSize, count: count * attr.itemSize },
    ]);
}
show([0, 2, 4, 6, 8, 10]);
drawSelection();
show([0, 2, 5, 6, 8, 10]);
checkSpan(2, 1);
show([0, 2, 5, 6, 9, 10]);
checkSpan(2, 3);
show([]);
show([0, 1]);
checkSpan(1, 4);
drawSelection();
show([0, 1, 5, 6, 9, 10]);
for (const attr of attrs) assert.equal(attr.updateRanges.length, 0);
drawSelection();
console.log(
  "Forward and rear order, wheel ranges, shadow-only rocks and camera reversals passed",
);
