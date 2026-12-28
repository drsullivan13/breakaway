import { smoothEdges } from "../road-edge.js";
import { fetchAsset } from "./assets.mjs";
import { cameraOffset } from "../camera-road.js";
import { spectatorZone } from "../summit.js";
import assert from "node:assert/strict";
global.fetch = fetchAsset;
const { direction, shoulder, at } = await import("../race.js");
const edgeShift = smoothEdges(at, direction, shoulder);
const chunks = new Map();
const rail = [];
for (let n = 0; n <= 406; n++) {
  const data = [];
  for (let s = n * 160 || -32; s <= Math.min(65000, n * 160 + 160); s++) {
    const d = direction(s),
      x = at(s, 0),
      z = at(s, 1);
    if (spectatorZone(s)) rail[s] = [];
    for (const side of [-1, 1]) {
      const a = side * Math.cos(d),
        b = -side * Math.sin(d);
      if (s % 2 === 0) {
        const shift = edgeShift.get(side * s);
        data.push(x + a * shoulder(s) + (shift?.x ?? 0), 0, z + b * shoulder(s) + (shift?.z ?? 0));
      }
      if (s % 2 === 0 && side < 0) data.push(x, 0, z);
      if (rail[s])
        rail[s].push([
          x + a * (shoulder(s) - 0.24),
          z + b * (shoulder(s) - 0.24),
        ]);
    }
  }
  chunks.set(n, {
    road: {
      geometry: {
        attributes: { position: { array: Float32Array.from(data) } },
      },
    },
  });
}
let minimum = Infinity,
  worst,
  checked = 0;
for (let s = 10; s < 64994; s += 0.5) {
  const d = direction(s);
  for (const side of [-1, 1]) {
    const a = side * Math.min(2.68, shoulder(s) - 0.61);
    const origin = {
      x: at(s, 0) + a * Math.cos(d),
      z: at(s, 1) - a * Math.sin(d),
    };
    for (const back of [2.35, 3.22, 2.45, -3.18, 4.52]) {
      const yaw = d + side * Math.sign(back) * 0.184;
      const sin = Math.sin(yaw),
        cos = Math.cos(yaw);
      const desired =
        back === 2.45
          ? Math.min(1.28, shoulder(s) - a - 0.55)
          : back < 0
            ? 1.43 * side
            : 0;
      const offset = cameraOffset(chunks, s, origin, sin, cos, back, desired);
      assert(
        Math.abs(offset) <= Math.max(Math.abs(desired), 0.46 * Math.abs(back) + 1e-9),
      );
      if (!spectatorZone(s)) continue;
      const x = origin.x + sin * back + cos * offset,
        z = origin.z + cos * back - sin * offset;
      for (let i = Math.floor(s) - 9; i <= s + 9; i++) {
        if (!rail[i] || !rail[i + 1]) continue;
        const k = side > 0 ? 1 : 0;
        const [u, v] = rail[i][k],
          dx = rail[i + 1][k][0] - u,
          dz = rail[i + 1][k][1] - v;
        const t = Math.max(
          0,
          Math.min(1, ((x - u) * dx + (z - v) * dz) / (dx * dx + dz * dz)),
        );
        const distance = Math.hypot(x - u - dx * t, z - v - dz * t);
        if (distance < minimum) {
          minimum = distance;
          worst = { s, side, back, offset };
        }
      }
      checked++;
    }
  }
}
console.log({ minimum, worst, checked });
assert(minimum > 0.1);
