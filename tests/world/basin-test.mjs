import { basinSampler, spurSampler } from "../../tools/basin.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pitch = 28.06;
function exposure(fn) {
  return basinSampler(fn, pitch)(0, 0, fn(0, 0));
}
for (let i = 0; i < 360; i++) {
  const x = Math.cos((i * Math.PI) / 180),
    z = Math.sin((i * Math.PI) / 180);
  const plane = (u, v) => 1200 + pitch * (u * x + v * z);
  assert(Math.abs(exposure(plane) - 1) < 1e-12);
  const fold = (u, v) => pitch * 0.14 * Math.abs(u * x + v * z);
  const detail = (fn) => spurSampler(fn, pitch)(0, 0, fn(0, 0));
  assert(Math.abs(detail(plane)) < 1e-12);
  const river = detail((u, v) => plane(u, v) + fold(u, v));
  const spur = detail((u, v) => plane(u, v) - fold(u, v));
  assert(river < -.2 && river >= -.32);
  assert(spur > .2 && spur <= .26);
  const valley = exposure((u, v) => plane(u, v) + fold(u, v));
  const ridge = exposure((u, v) => plane(u, v) - fold(u, v));
  assert(valley > 0.82 && valley < 0.86);
  assert(ridge > 1.14 && ridge < 1.18);
}
assert.equal(
  exposure((u, v) => pitch * Math.hypot(u, v)),
  0.62,
);
assert.equal(
  exposure((u, v) => -pitch * Math.hypot(u, v)),
  1.22,
);

const data = readFileSync("dist/relief.bin");
assert.equal(data.length, 2048 * 1024);
assert(!data.includes(0) && !data.includes(255));
console.log("360 orientations, steep slopes and full survey passed");
