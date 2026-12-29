import assert from "node:assert/strict";
import { Matrix4, Vector3 } from "three";
import { armSurface } from "../../src/render/riders/rider-arm.js";
import { legSurface, pedalStroke } from "../../src/render/riders/rider-leg.js";

const frame = new Matrix4();
const shoulder = new Vector3(0, 0.304, 0);
const elbow = new Vector3();
const wrist = new Vector3();
for (const low of [true, false]) {
  const legs = legSurface(low);
  const capacity = 2 * (legs.rivals + 1);
  const arms = armSurface(low, capacity);
  const surfaces = [arms, legs];
  const skin = 0xc38359, kit = 0xffcc00;
  function draw(phase, count, change = {}) {
    for (const surface of surfaces) surface.reset();
    wrist.set(0, -0.315 * Math.cos(phase), -0.315 * Math.sin(phase));
    for (let i = 0; i < count; i++) {
      const tone = i === 1 ? change.skin ?? skin : skin;
      const team = i === 1 ? change.kit ?? kit : kit;
      const side = i === 1 && change.swap ? -1 : i % 2 ? 1 : -1;
      arms.add(frame, shoulder, elbow, wrist, tone, 1);
      legs.add(frame, pedalStroke(phase, side, 0, 0), side, tone, team);
    }
    for (const surface of surfaces) surface.finish();
  }
  function check(armChanged, legChanged) {
    for (const surface of surfaces) {
      const { color } = surface.mesh.geometry.attributes;
      const changed = surface === arms ? armChanged : legChanged;
      const size = color.array.length / capacity;
      assert.deepEqual(color.updateRanges, changed ? [{ start: size, count: size }] : []);
      color.clearUpdateRanges();
    }
  }
  draw(0, capacity);
  const original = surfaces.map(s => s.mesh.geometry.attributes.color.array.slice());
  let bytes = 0;
  for (const surface of surfaces) {
    const { color } = surface.mesh.geometry.attributes;
    assert.deepEqual(color.updateRanges, [{ start: 0, count: color.array.length }]);
    bytes += color.array.byteLength;
    color.clearUpdateRanges();
  }
  // Motion, culling and re-entry leave the same colors on the GPU.
  draw(0.5, capacity);
  draw(1, 0);
  draw(1.5, capacity);
  check(false, false);
  draw(2, capacity, { kit: 0x133388 });
  check(false, true);
  draw(2.5, capacity, { kit: 0x133388, skin: 0xdfac80 });
  check(true, true);
  assert.notDeepEqual(arms.mesh.geometry.attributes.color.array, original[0]);
  assert.notDeepEqual(legs.mesh.geometry.attributes.color.array, original[1]);
  draw(3, capacity);
  check(true, true);
  for (const [i, surface] of surfaces.entries())
    assert.deepEqual(surface.mesh.geometry.attributes.color.array, original[i]);
  draw(3.5, capacity, { swap: true });
  check(false, true);
  console.log({ low, capacity, unchangedColorBytesSkipped: bytes });
}
