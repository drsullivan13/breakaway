import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { at, direction, shoulder, length } = await import("../race.js");
const { clearMeadow, clearTree } = await import("../road-clearance.js");

// Exhaustive reference independent of the block bounds and sample alignment.
function reference(s, x, z, tree) {
  for (let k = -320; k <= 320; k += tree ? 5 : 10) {
    if (tree ? Math.abs(k) <= 12 : Math.abs(k) < 20) continue;
    if (!tree && (s + k < 0 || s + k > length)) continue;
    const dx = x - at(s + k, 0);
    const dz = z - at(s + k, 1);
    if (dx * dx + dz * dz < (tree ? 49 : 121)) return false;
  }
  return true;
}

for (const tree of [false, true]) {
  const check = tree ? clearTree : clearMeadow;
  let tested = 0,
    blocked = 0;
  for (let row = 0; row <= length; row += tree ? 4 : 2) {
    const s = tree ? row + Math.sin(row * 17) * 1.55 : row;
    const yaw = direction(s);
    const offset = tree ? 10 + Math.sin(row * 0.25) * 3.3 : shoulder(s) + 6;
    for (const side of [-1, 1]) {
      const x = at(s, 0) + side * offset * Math.cos(yaw);
      const z = at(s, 1) - side * offset * Math.sin(yaw);
      const clear = check(s, x, z);
      assert.equal(clear, reference(s, x, z, tree), "Station " + s);
      tested++;
      if (!clear) blocked++;
    }
  }
  assert(blocked > 0 && blocked < tested);
  console.log(tree ? "Trees" : "Meadow", { tested, blocked });
}
