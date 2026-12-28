import assert from "node:assert/strict";
import fs from "node:fs";
import { dragArea } from "./handling.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race, grade, at, roadBend } = await import("./race.js");

// Recover the height change from kinetic energy and resistive losses.
// A freely rolling bike gets no energy from pedals or brakes.
function coast(s, x, hz, steer = 0) {
  const r = race(),
    p = r.p;
  r.group.splice(1);
  r.power = 0;
  r.steer = steer;
  Object.assign(p, { s, x, v: 3 });
  let distance = 0,
    height = 0,
    recovered = 0;
  for (let i = 0; i < hz * 0.5; i++) {
    const { v, s: start } = p,
      area = dragArea(p, false);
    r.tick(1 / hz);
    assert.equal(p.watts, 0);
    assert.equal(r.braking, 0);
    const mean = (p.v + v) * 0.5,
      ds = mean / hz;
    const dh = grade(start) * (p.s - start);
    const weight = 9.81 * (p.mass + 8);
    const air = 0.5 * 1.225 * Math.exp(-at(start) / 9000) * area * mean * mean;
    const rolling = 0.004 * weight * (1 - 0.5 * (dh / ds) ** 2);
    const kinetic = 0.5 * (p.mass + 9.4) * (p.v * p.v - v * v);
    recovered -= (kinetic + (air + rolling) * ds) / weight;
    height += dh;
    distance += ds;
  }
  return {
    error: Math.abs(recovered - height),
    distance,
    progress: p.s - s,
    v: p.v,
    dx: p.x - x,
  };
}
let worst = 0,
  drift = 0;
for (const s of [985, 14540, 16730, 25665, 41135, 57995, 63035]) {
  const side = Math.sign(roadBend(s));
  for (const hz of [8, 30, 60, 144]) {
    const lines = [-1.5, 0, 1.5].map((x) => coast(s, x * side, hz));
    const change = coast(s, 0, hz, 1);
    assert(change.dx > 0.05);
    for (const result of lines) worst = Math.max(worst, result.error);
    drift = Math.max(drift, change.error);
    for (let i = 0; i < 2; i++) {
      assert(lines[i].progress > lines[i + 1].progress);
      assert((lines[i + 1].v - lines[i].v) * grade(s) > 0);
    }
  }
}
console.log({ worst, drift });
assert(worst < 0.00001);
assert(drift < 0.0005);

// Carry speed out of the Portet switchback or save distance at its apex.
function climb(x, hz) {
  const r = race(),
    p = r.p;
  r.group.splice(1);
  r.power = 300;
  Object.assign(p, { s: 57975, x, v: 4 });
  let distance = 0;
  while (p.s < 58015 && r.time < 20) {
    const initial = p.v;
    r.tick(1 / hz);
    distance += (initial + p.v) / (2 * hz);
  }
  assert(p.s >= 58015);
  assert.equal(p.x, x);
  return { x, distance, seconds: r.time, exitKmh: p.v * 3.6 };
}
for (const hz of [8, 30, 60, 144]) {
  const lines = [-1.5, 0, 1.5].map((x) => climb(x, hz));
  if (hz === 60) console.table(lines);
  for (const key of ["distance", "seconds", "exitKmh"]) {
    assert(lines[0][key] < lines[1][key]);
    assert(lines[1][key] < lines[2][key]);
  }
}
