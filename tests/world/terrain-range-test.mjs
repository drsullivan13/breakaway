import assert from "node:assert/strict";
import * as T from "three";
import { terrainRange } from "../../src/render/terrain/terrain-range.js";
import { coarse } from "../../src/render/terrain/alpine.js";

// Compare every skipped triangle to an independent plane test. Ground tiles
// and mountain transitions use the same selector with different index spans.
const camera = new T.PerspectiveCamera(57, 1.5, 0.09, 13400);
const volume = new T.Frustum(),
  projection = new T.Matrix4();
const box = new T.Box3(),
  point = new T.Vector3();
let tested = 0,
  skipped = 0;
for (const n of [25, 49]) {
  const geometry = new T.BufferGeometry();
  const positions = [],
    full = [],
    delta = [];
  for (let z = 0; z < n; z++)
    for (let x = 0; x < n; x++) {
      const i = z * n + x;
      positions.push(
        38000 + x * 4,
        1300 + 35 * Math.sin(x * 0.08 + z * 0.15),
        15000 + z * 4,
      );
      delta.push(200 * ((i % 5) - 2), 180 * ((i % 7) - 3));
      if (x && z) full.push(i - n - 1, i - 1, i, i - n - 1, i, i - n);
    }
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  const reduced = coarse(n, n === 25 ? 4 : 2);
  const grid = new T.Uint16BufferAttribute([...full, ...reduced.array], 1);
  const near = terrainRange(geometry, grid, 0, full.length);
  const far = terrainRange(geometry, grid, full.length, reduced.count);
  geometry.setAttribute("ridgeDelta", new T.Int16BufferAttribute(delta, 2));
  const ridge = terrainRange(geometry, reduced);
  const samples = [
    [near, grid, 0, full.length, false],
    [far, grid, full.length, reduced.count, false],
    [ridge, reduced, 0, reduced.count, true],
  ];
  for (let k = 0; k < 60; k++) {
    camera.position.set(38000 + 2 * n, 1305 + 20 * Math.cos(k), 15000 + 2 * n);
    camera.rotation.set(Math.sin(k) * 0.4, (k * Math.PI) / 30, 0.02, "YXZ");
    camera.aspect = k % 2 ? 390 / 844 : 16 / 9;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    volume.setFromProjectionMatrix(
      projection.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    for (const [select, index, start, count, morph] of samples) {
      select(volume);
      assert.equal(geometry.index, index);
      const a = geometry.drawRange.start,
        b = a + geometry.drawRange.count;
      assert(a >= start && b <= start + count && a <= b);
      assert.equal((a % 3) + (b % 3), 0);
      for (let j = start; j < start + count; j += 3) {
        tested++;
        if (j >= a && j < b) continue;
        skipped++;
        box.makeEmpty();
        for (let i = j; i < j + 3; i++) {
          const vertex = index.array[i];
          point.fromBufferAttribute(geometry.attributes.position, vertex);
          box.expandByPoint(point);
          if (morph) {
            const y = point.y;
            for (let t = 0; t < 2; t++) {
              point.y = y + delta[2 * vertex + t] / 16;
              box.expandByPoint(point);
            }
          }
        }
        assert(
          !volume.intersectsBox(box),
          "Skipped a potentially visible triangle",
        );
      }
    }
  }
}
assert(skipped > 0 && skipped < tested);
console.log({ tested, skipped });
