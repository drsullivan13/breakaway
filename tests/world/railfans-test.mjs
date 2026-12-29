import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { Object3D, Vector3, MeshBasicMaterial, Texture } from "three";
import { railGroup, crowdMaterial } from "../../src/render/scenery/spectators.js";
import { spectatorZone } from "../../src/stage/summit.js";
const { finishRoad, roadEnd } = await import("../../src/stage/finish-road.js");
const { at, shoulder, direction, roadSlope, angle, clamp } =
  await import("../../src/race.js");
const model = new Object3D(),
  pt = new Vector3();
function frame(s) {
  if (s > 65000) {
    finishRoad(model, s - 65000);
    return model.matrix;
  }
  const d = s - clamp(s, 0, 65000);
  s -= d;
  model.position.set(at(s, 0), at(s), at(s, 1));
  model.rotation.set(Math.atan(roadSlope(s)), direction(s), 0, "YXZ");
  model.translateZ(-d);
  model.updateMatrix();
  return model.matrix;
}
const m = new MeshBasicMaterial({ map: new Texture() });
m.userData.cheerDepth = crowdMaterial(m);
let people = 0,
  min = Infinity,
  max = 0;
const ids = new Set(),
  sections = new Map();
{
  const group = railGroup(m, frame, shoulder);
  for (let s = -16; s < roadEnd; s += 8) {
    if (s >= 0 && !spectatorZone(s)) continue;
    for (let side of [-1, 1])
      if (side * angle(direction(s + 18) - direction(s - 10)) >= -0.38)
        group.add(s, side);
  }
  const mesh = group.finish();
  assert(mesh);
  assert.equal(mesh.customDepthMaterial, m.userData.cheerDepth);
  const g = mesh.geometry;
  const { position, reaction, uv } = g.attributes;
  people += position.count / 9;
  for (let i = 0; i < position.count; i++) {
    const s = reaction.getX(i);
    pt.fromBufferAttribute(position, i).applyMatrix4(frame(s).clone().invert());
    const clearance = Math.abs(pt.x) - shoulder(s) + 0.24;
    min = Math.min(min, clearance);
    assert(clearance > 0.02);
    if (i % 3 === 0) assert.equal(reaction.getZ(i), 0);
    if (i % 9 === 4) {
      const id =
        Math.floor(uv.getX(i) * 4) + 4 * Math.floor((1 - uv.getY(i)) * 3);
      ids.add(id);
      const section = Math.floor(s / 8);
      if (!sections.has(section)) sections.set(section, new Set());
      const here = sections.get(section);
      assert(!here.has(id));
      here.add(id);
    }
  }
  for (let s = -88; s <= 65160; s += 8) {
    mesh.updateCrowd(s);
    const { start: first, count } = g.drawRange;
    assert.equal(mesh.visible, count > 0);
    assert(first + count <= g.index.count);
    max = Math.max(max, count / 3);
    for (let i = first; i < first + count; i += 24)
      assert(Math.abs(reaction.getX(g.index.getX(i)) - s) < 72);
  }
}
assert.equal(ids.size, 12);
assert(max <= 17 * 2 * 5 * 8);
console.log({ people, min, max });
