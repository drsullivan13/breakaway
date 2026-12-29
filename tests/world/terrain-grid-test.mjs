import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { farDistance } from "../../src/render/terrain/mountain-blend.js";
import { mountainGrid, regularGrid } from "../../src/render/terrain/terrain-grid.js";
import "../../tools/node-stage.mjs";
const { at } = await import("../../src/race.js");
const heights = new Int16Array(readFileSync("dist/terrain.bin").buffer);

function referenceGrid(n) {
  const indices = [];
  for (let k = 1; k < n; k++)
    for (let j = 1; j < n; j++) {
      const i = k * n + j;
      indices.push(i - n - 1, i - 1, i, i - n - 1, i, i - n);
    }
  return new Uint16Array(indices);
}

for (const cols of [25, 49]) {
  const tail = [0, cols, cols + 1];
  assert.deepEqual(
    regularGrid(cols, tail),
    new Uint16Array([...referenceGrid(cols), ...tail]),
  );
}

for (const soft of [true, false]) {
  let calls = 0,
    oldCalls = 0,
    detailedCount = 0,
    count = 0;
  const { cols, step, elevation, tile } = mountainGrid(
    heights,
    soft,
    (s, axis) => {
      calls++;
      return at(s, axis);
    },
  );
  const reference = referenceGrid(cols);
  const indices = new Set();
  const zeros = new Set();
  const edges = new Map();
  let shared = 0;
  const padded = new T.BufferGeometry();
  padded.setIndex(new T.BufferAttribute(referenceGrid(cols + 2), 1));
  const survey = new T.BufferAttribute(
    new Float32Array((cols + 2) ** 2 * 3),
    3,
  );
  padded.setAttribute("position", survey);
  for (let z = 128; z <= 896; z += 128)
    for (let x = 384; x <= 2176; x += 128) {
      const { geometry: g, detailed } = tile(x, z);
      count++;
      let expected = false;
      for (let s = 0; s <= 65000; s += 500) {
        oldCalls += 2;
        if (
          Math.max(
            Math.abs((x + 64) * 28.06 - at(s, 0)),
            Math.abs((z + 64) * 28.06 - at(s, 1)),
          ) <= 5900
        ) {
          expected = true;
          break;
        }
      }
      assert.equal(detailed, expected);
      if (detailed) detailedCount++;
      else {
        zeros.add(g.attributes.ridgeDelta);
        // Validate the sparse coverage mask against every road station,
        // allowing another 100 m for camera movement and interpolation.
        for (let s = 0; s <= 65000; s += 5) {
          const d = Math.max(
            Math.abs((x + 64) * 28.06 - at(s, 0)),
            Math.abs((z + 64) * 28.06 - at(s, 1)),
          );
          assert(d > farDistance + 100);
        }
      }
      indices.add(g.index);
      assert.deepEqual(g.index.array, reference);
      const { position, normal, uv, color } = g.attributes;
      assert.equal(!!uv, !soft);
      assert.equal(!!color, !soft);
      // Compare every slope with Three.js on a full ring of extra faces.
      for (let row = -1; row <= cols; row++)
        for (let col = -1; col <= cols; col++) {
          const sample = (z + row * step) * 640 + (x + col * step) / 2;
          survey.setXYZ(
            (row + 1) * (cols + 2) + col + 1,
            col * step * 28.06,
            heights[sample],
            row * step * 28.06,
          );
        }
      padded.computeVertexNormals();
      const expectedNormal = padded.attributes.normal;
      const tint = new T.Color();
      for (let i = 0; i < cols * cols; i++) {
        const u = x + (i % cols) * step,
          v = z + Math.floor(i / cols) * step;
        const h = heights[v * 640 + u / 2];
        assert.equal(elevation[i], h);
        assert.equal(position.getX(i), Math.fround(u * 28.06));
        assert.equal(position.getY(i), h);
        assert.equal(position.getZ(i), Math.fround(v * 28.06));
        const index = (Math.floor(i / cols) + 1) * (cols + 2) + (i % cols) + 1;
        for (let axis = 0; axis < 3; axis++)
          assert(
            Math.abs(
              normal.array[3 * i + axis] -
                expectedNormal.array[3 * index + axis],
            ) < 0.00001,
          );
        if (u % 128 === 0 || v % 128 === 0) {
          const key = v * 640 + u / 2;
          const values = [
            normal.getX(i),
            normal.getY(i),
            normal.getZ(i),
            color?.getX(i),
            color?.getY(i),
            color?.getZ(i),
          ];
          if (edges.has(key)) {
            assert.deepEqual(values, edges.get(key));
            shared++;
          } else edges.set(key, values);
        }
        if (soft) continue;
        assert.equal(uv.getX(i), Math.fround((u - 255.5) / 2048));
        assert.equal(uv.getY(i), Math.fround(1 - (v + 0.5) / 1024));
        tint.set(
          h > 2520
            ? 0xb4b3aa
            : h > 2080
              ? 0x8a8874
              : h > 1660
                ? 0x73804a
                : 0x335331,
        );
        const light = color.getX(i) / tint.r;
        assert(light >= 0.739999 && light <= 1.140001);
        tint.multiplyScalar(light);
        assert(Math.abs(color.getY(i) - tint.g) < 1e-7);
        assert(Math.abs(color.getZ(i) - tint.b) < 1e-7);
      }
    }
  assert.equal(shared, soft ? 6120 : 12136);
  assert.equal(count, 105);
  assert.equal(calls, 262);
  assert.equal(indices.size, detailedCount + 1);
  assert.equal(zeros.size, 1);
  assert([...zeros][0].array.every((x) => x === 0));
  const sharedBytes =
    (count - detailedCount - 1) * (reference.byteLength + cols * cols * 4);
  const omittedBytes = soft ? count * cols * cols * 20 : 0;
  console.log({
    soft,
    count,
    detailedCount,
    calls,
    oldCalls,
    sharedBytes,
    omittedBytes,
  });
}
