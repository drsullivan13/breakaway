import assert from "node:assert/strict";
import { Color, InstancedMesh, InstancedBufferAttribute } from "three";
import { teams } from "../../src/sim/teams.js";
import { riderColor, setRiderColor, setTrim, setKitIndex } from "../../src/render/riders/rider-color.js";

const swatches = [
  0,
  0xffffff,
  0xc38359,
  ...teams.flatMap(([, a, b]) => [a, b]),
];
const mesh = new InstancedMesh(undefined, undefined, swatches.length);
const reference = new InstancedMesh(undefined, undefined, swatches.length);
const trim = new InstancedBufferAttribute(new Float32Array(swatches.length * 3), 3);
// Each rider has one helmet and two consecutive thigh instances.
const pairs = new InstancedBufferAttribute(new Float32Array(trim.array.length), 3, false, 2);
function frame(colors, changed) {
  const oldColor = mesh.instanceColor?.version;
  const oldTrim = trim.version;
  for (const [index, hex] of colors.entries()) {
    assert.equal(riderColor(hex), riderColor(hex));
    setRiderColor(mesh, index, hex);
    setTrim(trim, index, hex);
    setTrim(pairs, index * 2, hex);
    setTrim(pairs, index * 2 + 1, hex);
    reference.setColorAt(index, new Color(hex));
  }
  assert.equal(mesh.instanceColor.version !== oldColor, changed);
  assert.equal(trim.version !== oldTrim, changed);
  assert.deepEqual(trim.array, reference.instanceColor.array);
  assert.deepEqual(pairs.array, trim.array);
  assert.equal(pairs.version, trim.version);
  for (const attr of [mesh.instanceColor, trim, pairs]) {
    assert.equal(attr.updateRanges.length, Number(changed));
    if (changed && oldColor !== undefined)
      assert.deepEqual(attr.updateRanges[0], { start: 0, count: 6 });
    attr.clearUpdateRanges();
  }
  assert.deepEqual(mesh.instanceColor.array, reference.instanceColor.array);
}
frame(swatches, true);
frame(swatches, false);
frame(swatches.slice(0, 2), false);
frame(swatches, false);
const pass = swatches.slice();
[pass[0], pass[1]] = [pass[1], pass[0]];
frame(pass, true);
frame(pass, false);
frame(swatches, true);
console.log(
  "Team colors match Three.js through passes and changes in visible rider count",
);

// Simulate a pass during culling, followed by a shorter visible pack.
const bib = new InstancedBufferAttribute(new Float32Array(160), 1);
setKitIndex(bib, 7, 175);
setKitIndex(bib, 2, 4);
assert.deepEqual(bib.updateRanges, [{ start: 2, count: 6 }]);
const range = bib.updateRanges[0];
bib.clearUpdateRanges();
setKitIndex(bib, 7, 175);
assert.equal(bib.updateRanges.length, 0);
setKitIndex(bib, 7, 0);
assert.equal(bib.updateRanges[0], range);
assert.deepEqual(bib.updateRanges, [{ start: 7, count: 1 }]);
assert.equal(bib.getX(7), 0);
