import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { wheelRadius } from "../gearing.js";
global.fetch = fetchAsset;
const { courseMetres, race, roadBend } = await import("../race.js");

// Cross every interior survey boundary on the centre line. Compare the
// actual path in metres with the wheel's rotation, independent of power.
for (const hz of [8, 30, 60, 144]) {
  const sim = race();
  sim.group.splice(1);
  sim.power = 0;
  sim.direct = false;
  const p = sim.p;
  let worst = 0, crossed = 0;
  for (let boundary = 10; boundary < 64995; boundary += 5) {
    const start = boundary - 0.45 * 12 / hz;
    Object.assign(p, { s: start, v: 12, x: 0, crossSpeed: 0, wheelAngle: 0 });
    sim.tick(1 / hz);
    assert.equal(p.x, 0);
    if (p.s > boundary) crossed++;
    const travelled = courseMetres(p.s) - courseMetres(start);
    const error = Math.abs(travelled - p.wheelAngle * wheelRadius);
    worst = Math.max(worst, error);
  }
  console.log({ hz, crossed, worst });
  assert(crossed > 12900);
  assert(worst < 1e-8);
}

// Carry the same wheel distance through inside and outside lines,
// including a long step crossing more than one short segment.
for (const s of [57074.9, 35274.99, 64984.95]) {
  for (const x of [-1.5, 0, 1.5]) {
    const sim = race();
    sim.group.splice(1);
    Object.assign(sim.p, { s, v: 30, x, crossSpeed: 0 });
    sim.power = 0;
    sim.direct = false;
    sim.tick(0.125);
    const p = sim.p;
    const arc = Math.min(1.18, Math.max(0.82, 1 + x * roadBend(s + 0.125 * 15)));
    const expected = (30 + p.v) * 0.0625;
    assert.equal(p.x, x);
    assert(Math.abs((courseMetres(p.s) - courseMetres(s)) * arc - expected) < 1e-8);
  }
}
