import assert from "node:assert/strict";
import * as T from "three";
import "../../tools/node-stage.mjs";
import { roadStrip, vergeHeight } from "../../src/stage/verge-height.js";
const { understory } = await import("../../src/render/road/roadside.js");
const { sampleRoadPose, alignRoadPose } = await import("../../src/sim/road-pose.js");
const { edgeShift, pavementShift, urban } = await import("../../src/stage/road-layout.js");
const { spectatorZone } = await import("../../src/stage/summit.js");
const { roundabout, shoulder, section, verge, length } = await import("../../src/race.js");

const pose = new Float64Array(4);
const base = new T.Object3D(), point = new T.Vector3();
const mat = new T.MeshBasicMaterial();
for (const low of [true, false]) {
  let cards = 0;
  for (let start = 800; start < length; start += 160) {
    const plants = understory(start, low), batch = new T.Group();
    const pos = [], stations = [];
    // Include neighbouring sections so the first and last patches are
    // checked against the road on both sides of each mesh boundary.
    for (let s = start - 4; s <= Math.min(length, start + 164); s += 2) {
      sampleRoadPose(pose, 0, s, 0);
      alignRoadPose(base, pose, 0, s);
      base.updateMatrix();
      for (const lane of roadStrip) {
        const side = Math.sign(lane);
        point.set(side * shoulder(s), 0, 0).applyMatrix4(base.matrix);
        const shift = pavementShift(s, side);
        pos.push(point.x + (shift?.x ?? 0), point.y, point.z + (shift?.z ?? 0));
      }
      if (s < start || s >= start + 160 || s >= length) continue;
      plants.mark();
      if (s <= 910 || spectatorZone(s) || roundabout(s) || urban(s)) continue;
      // Isolate rural shoulder cards from terrain-dependent hillside growth.
      for (const side of [-1, 1]) {
        if (edgeShift.has(side * s)) continue;
        const j = section(s) + (side > 0 ? 2 : 0);
        plants.add(base.matrix, s, side, shoulder(s), verge[j], verge[j + 1] * 0.01);
        for (let i = 0; i < (low ? 5 : 10); i++) stations.push(s);
      }
    }
    plants.finish(batch, mat);
    if (!stations.length) continue;
    const hit = vergeHeight(new Float32Array(pos), roadStrip.length, start - 4);
    const p = batch.children[0].geometry.attributes.position.array;
    assert.equal(p.length, stations.length * 12);
    cards += stations.length;
    for (let k = 0; k < p.length; k += 12) {
      const s = stations[k / 12];
      for (let i = k; i < k + 12; i += 3) {
        const gust = low || i < k + 6 ? 0 : 0.081;
        assert.equal(hit(s, p[i] - gust, p[i + 2]), undefined, String(s));
        if (gust) assert.equal(hit(s, p[i] + gust, p[i + 2]), undefined, String(s));
      }
    }
  }
  assert(cards > (low ? 200000 : 400000));
  console.log({ low, cards });
}
