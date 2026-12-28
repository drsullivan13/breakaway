import { nearest, rockSelection, shadowRange } from "../visibility.js";
import * as T from "three";
import assert from "node:assert/strict";

for (const sense of [1, -1]) {
  const p = { s: 7000, id: 0 };
  const helper = { s: 7000 + 120 * sense, id: 1 };
  const lineup = Array.from({ length: 174 }, (_, i) => ({
    id: i + 2,
    s: p.s + sense * (1 + ((i * 47) % 174)),
  }));
  lineup.push(p);
  lineup.unshift(helper);
  nearest(lineup, p, sense, helper);
  assert.equal(lineup[0], helper);
  assert.equal(lineup[1], p);
  assert.equal(lineup.length, 64);
  for (let j = 2; j < 64; j++) assert.equal((lineup[j].s - p.s) * sense, j - 1);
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
console.log(
  "Forward and rear order, wheel ranges, shadow-only rocks and camera reversals passed",
);
