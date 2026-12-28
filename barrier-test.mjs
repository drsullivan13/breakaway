import fs from "node:fs";
import assert from "node:assert/strict";
import { Object3D, Vector3 } from "three";
import { barrier } from "./barrier.js";
import { spectatorZone } from "./summit.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { finishRoad, roadEnd } = await import("./finish-road.js");
const { at, shoulder, direction, roadSlope, angle, clamp } =
  await import("./race.js");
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
const mesh = barrier(frame, shoulder, roadEnd);
const g = mesh.geometry;
const { position, normal, color } = g.attributes;
for (const attr of [position, normal, color])
  assert(attr.array.every(Number.isFinite));
assert(g.index.array.every((i) => i < position.count));
let offset = 0,
  drapes = 0,
  peak = 0;
const local = new Vector3();
for (let s = -16; s < roadEnd; s += 4) {
  mesh.updateRange(s);
  peak = Math.max(peak, g.drawRange.count / 3);
  if (s >= 0 && !spectatorZone(s)) continue;
  assert(mesh.visible);
  for (const side of [-1, 1]) {
    for (let meter = 0; meter < 4; meter++) {
      for (let i = 0; i < 10; i++) {
        const t = s + meter + Math.floor(i / 5);
        local
          .fromBufferAttribute(position, offset++)
          .applyMatrix4(frame(t).clone().invert());
        assert(Math.abs(side * local.x - shoulder(t) + 0.24) < 0.036);
        assert(local.y >= 1.009 && local.y <= 1.07);
      }
    }
    if (offset === position.count || color.getX(offset) === color.getX(0))
      continue;
    drapes++;
    const first = offset + (side < 0 ? 0 : 84);
    const last = offset + (side < 0 ? 84 : 0);
    assert(color.getX(last) > color.getY(last) * 3);
    assert(color.getX(first) < color.getX(last));
    for (let j = 0; j < 126; j++) {
      pt.fromBufferAttribute(position, offset++);
      const t =
        s +
        1.19 +
        (1.62 * (Math.floor(j / 42) * 6 + (Math.floor(j / 6) % 7))) / 18;
      local.copy(pt).applyMatrix4(frame(t).clone().invert());
      assert(side * local.x > Math.min(2.68, shoulder(t) - 0.61) + 0.32);
    }
  }
}
assert.equal(offset, position.count);
assert(drapes > 100);
assert(peak < 5000);
for (const s of [2000, 32000, 64000]) {
  mesh.updateRange(s);
  assert(!mesh.visible);
  assert.equal(g.drawRange.count, 0);
}
console.log({ drapes, peak });
