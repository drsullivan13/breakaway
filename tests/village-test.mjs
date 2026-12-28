import { fetchAsset } from "./assets.mjs";
import { streets } from "../street.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { village, pavement } from "../village.js";
global.fetch = fetchAsset;
const { places, at, direction, shoulder } = await import("../race.js");
const { urban, edgeShift } = await import("../road-layout.js");
const { terrainHeight } = await import("../woodland.js");
const surface = terrainHeight(new Uint16Array(readFileSync("near.bin").buffer));
const texture = readFileSync("hamlet.ktx2");
for (const i of [20, 24]) assert.equal(texture.readUInt32LE(i) % 12, 0);
const mat = new T.MeshBasicMaterial(),
  materials = { wall: mat, slate: mat };
for (const soft of [true, false]) {
  let buildings = 0,
    churches = 0,
    maxTriangles = 0,
    segments = 0;
  const frame = new T.Object3D();
  for (let n = 0; n < 407; n++) {
    let seed = n + 814;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const homes = places.homes[n] ?? [];
    const batch = new T.Group();
    const street =
      n < 6
        ? null
        : streets({
            at,
            direction,
            shoulder,
            urban,
            edgeShift,
            ground: surface,
            homes: places.homes,
            shade: () => 0,
          });
    village(batch, homes, rand, surface, at, materials, soft, street, n * 160);
    buildings += homes.length;
    churches += homes.filter((x) => x[7]).length;
    if (homes.length) assert.equal(batch.children.length, 2);
    else assert(batch.children.length <= 1);
    pavement(
      batch,
      n * 160,
      (s) => {
        frame.position.set(at(s, 0), at(s), at(s, 1));
        frame.rotation.set(0, direction(s), 0);
        frame.updateMatrix();
        return frame.matrix;
      },
      shoulder,
      urban,
      mat,
      () => 0,
      street,
      edgeShift,
    );
    if (batch.children.length) segments++;
    let total = 0;
    for (const mesh of batch.children) {
      const g = mesh.geometry;
      for (const attr of Object.values(g.attributes))
        assert(attr.array.every(Number.isFinite));
      const pos = g.attributes.position;
      assert(g.index.array.every((i) => i < pos.count));
      total += g.index.count / 3;
      for (let i = 0; i < g.index.count; i += 3) {
        const pts = Array.from(g.index.array.subarray(i, i + 3), (k) =>
          new T.Vector3().fromBufferAttribute(pos, k),
        );
        for (let k = 0; k < 3; k++)
          assert(
            pts[k].distanceTo(pts[(k + 1) % 3]) < 65,
            "oversized face at " + n,
          );
      }
      if (mesh === batch.children[0] && homes.length)
        assert(g.attributes.uv.array.every((t) => t > 0 && t < 1));
      g.dispose();
    }
    maxTriangles = Math.max(maxTriangles, total);
  }
  assert.equal(churches, 11);
  assert(maxTriangles <= (soft ? 6600 : 8500), "village triangle budget");
  console.log({ soft, buildings, churches, segments, maxTriangles });
}

// An end-on house has a different visible slope depending on approach.
// With a four-metre eave there is no chimney after the window panels.
for (const soft of [true, false]) {
  for (const sign of [-1, 1]) {
    for (const width of [9, 16]) {
      const batch = new T.Group();
      const home = [100, 0, 0, 4, width, 6, 0, 0];
      const route = (s, axis) => axis === 1 ? sign * (100 - s) : 0;
      village(batch, [home], () => 0.5, () => 0, route, materials, soft);
      assert.equal(batch.children.length, 2);
      const p = batch.children[0].geometry.attributes.position;
      const pitch = 0.7;
      const ridge = 4 - 0.14 + 3 * pitch;
      for (let i = p.count - (width === 9 ? 8 : 16); i < p.count; i++) {
        const depth = sign * p.getZ(i);
        assert(depth > 0 && depth < 3);
        assert(Math.abs(p.getX(i)) < width / 2);
        const lift = p.getY(i) - (ridge - depth * pitch);
        const glass = (p.count - i - 1) % 8 < 4;
        assert(Math.abs(lift - (glass ? 0.075 : 0.045)) < 1e-5);
      }
    }
  }
}
