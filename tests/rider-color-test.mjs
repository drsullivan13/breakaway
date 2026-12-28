import assert from "node:assert/strict";
import { Color, InstancedMesh } from "three";
import { teams } from "../teams.js";
import { riderColor, setRiderColor } from "../rider-color.js";

const swatches = [
  0,
  0xffffff,
  0xc38359,
  ...teams.flatMap(([, a, b]) => [a, b]),
];
const mesh = new InstancedMesh(undefined, undefined, swatches.length);
const reference = new InstancedMesh(undefined, undefined, swatches.length);
function frame(colors, changed) {
  mesh.colorsChanged = false;
  for (const [index, hex] of colors.entries()) {
    assert.equal(riderColor(hex), riderColor(hex));
    setRiderColor(mesh, index, hex);
    reference.setColorAt(index, new Color(hex));
  }
  assert.equal(mesh.colorsChanged, changed);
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
