import assert from "node:assert/strict";
import fs from "node:fs";
import { spectatorZone } from "./summit.js";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { shoulder, at, direction } = await import("./race.js");
function point(s, x) {
  const a = direction(s);
  return [at(s, 0) + x * Math.cos(a), at(s, 1) - x * Math.sin(a)];
}
let minimum = Infinity,
  station = 0;
for (let side of [-1, 1]) {
  const rail = [];
  for (let s = 0; s <= 65000; s++)
    if (spectatorZone(s) || (spectatorZone(s - 1) && s > 0))
      rail[s] = point(s, side * (shoulder(s) - 0.24));
  for (let s = 0; s < 65000; s += 0.25) {
    if (!spectatorZone(s)) continue;
    const [x, z] = point(s, side * Math.min(2.68, shoulder(s) - 0.61));
    for (let i = Math.floor(s) - 16; i <= s + 16; i++) {
      if (!rail[i] || !rail[i + 1]) continue;
      const [a, b] = rail[i],
        dx = rail[i + 1][0] - a,
        dz = rail[i + 1][1] - b;
      const t = Math.max(
        0,
        Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)),
      );
      const d = Math.hypot(x - a - t * dx, z - b - t * dz);
      if (d < minimum) {
        minimum = d;
        station = s;
      }
    }
  }
}
console.log({ minimum, station });
assert(minimum > 0.32);
