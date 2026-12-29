import assert from "node:assert/strict";
import { Object3D } from "three";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { surfaceContact } from "../../src/render/bikes/surface-contact.js";
import { fitWheels } from "../../src/render/bikes/wheel-contact.js";
import { vergeHeight } from "../../src/stage/verge-height.js";
import { balance } from "../../src/render/riders/cycling-motion.js";

const road = new Map();
for (const begin of [158, 160]) {
  const pos = [], uv = [];
  for (const s of [begin, begin + 2])
    for (const x of [-4, 4]) {
      pos.push(x, 0, -s);
      uv.push(x / 5, s / 5);
    }
  road.set(Math.floor(begin / 160), { roadY: vergeHeight(pos, 2, begin, uv) });
}
const bike = new Object3D();
const contact = surfaceContact();
bike.position.set(-1.2, 0, -160);
fitWheels(bike, 160, road, contact);
assert(Math.abs(contact.front.station - 160.51) < 1e-8);
assert(Math.abs(contact.rear.station - 159.49) < 1e-8);
assert(Math.abs(contact.front.metres - 160.51) < 1e-8);
assert(Math.abs(contact.rear.metres - 159.49) < 1e-8);
for (const wheel of [contact.front, contact.rear])
  assert(Math.abs(wheel.x + 1.2) < 1e-8);

// A narrow raised seam crosses only the left half of the road. Both
// wheels can cross it entirely between draws.
const strip = new Uint8Array(256 * 2048 * 2);
// At 161 m the warped tile position is 31.031 m.
for (let j = 31 * 32 + 1; j < 31 * 32 + 5; j++)
  for (let i = 0; i < 128; i++) strip[(j * 256 + i) * 2] = 255;
function traverse(x, weather = 0, s = 160, v = 12) {
  contact.reset();
  const r = { p: { s, v }, time: 0, weather };
  return [0, 0.75, 1.25, 1.75].map((distance) => {
    r.time = distance / 12;
    for (const wheel of [contact.front, contact.rear]) wheel.x = x;
    contact.front.metres = 160.51 + distance;
    contact.rear.metres = 159.49 + distance;
    return contact.update(r, strip);
  });
}
const [start, fork, fading, rear] = traverse(-1.2);
assert(start === 0 && fork > rear && rear > fading && fading > 0);
assert.deepEqual(traverse(1.2), [0, 0, 0, 0]);
assert.deepEqual(traverse(-1.2, 0, 16010), [0, 0, 0, 0]);
assert.deepEqual(traverse(-1.2, 0, 160, 0), [0, 0, 0, 0]);
assert(traverse(-1.2, 2)[1] < fork);
fitWheels(bike, 160, new Map(), contact);
assert.equal(contact.update({ p: {}, time: 1 }, strip), 0);

const rider = { id: 0, v: 12, phase: 0, drive: 0 };
const flat = balance(rider, 0, 0, 1, 0);
const loaded = balance(rider, 0, 0, 1, 0, 0, 0, 1);
assert(flat.sy - loaded.sy > 0.009 && flat.sy - loaded.sy < 0.013);
assert.equal(flat.lift, loaded.lift);

const data = gunzipSync(readFileSync("dist/pavement.pack"));
function mean(hz) {
  const sim = { p: { v: 12 }, weather: 0 };
  contact.reset();
  let total = 0;
  for (let i = 0; i < hz * 36; i++) {
    sim.time = i / hz;
    sim.p.s = sim.time * sim.p.v;
    contact.front.x = contact.rear.x = 1.5;
    contact.front.metres = sim.p.s + 0.51;
    contact.rear.metres = sim.p.s - 0.51;
    total += contact.update(sim, data);
  }
  return total / (hz * 36);
}
const samples = [8, 15, 30, 60, 120].map(mean);
console.log({ fork, rear, samples });
assert(Math.min(...samples) > 0.04);
assert(Math.max(...samples) < 1.25 * Math.min(...samples));

// Replay an identical diagonal path. Compare both tyres at the same
// instants, including frames with less than one sample of wheel travel.
function path(speed, hz, start = 61000) {
  const sim = { p: { v: speed }, weather: 0 };
  const result = [];
  contact.reset();
  for (let i = 0; i <= hz * 8; i++) {
    sim.time = i / hz;
    sim.p.s = start + speed * sim.time;
    contact.front.x = contact.rear.x = -1.9 + 0.38 * sim.time;
    contact.front.metres = sim.p.s + 0.51;
    contact.rear.metres = sim.p.s - 0.51;
    contact.front.station = sim.p.s + 0.51;
    contact.rear.station = sim.p.s - 0.51;
    const sound = contact.update(sim, data);
    assert.equal(sound, Math.max(contact.front.pulse, contact.rear.pulse));
    if (i % (hz / 8) === 0)
      result.push(contact.front.pulse, contact.rear.pulse);
  }
  return result;
}
let largest = 0;
for (const speed of [2.25, 5, 11.7, 15.5]) {
  const reference = path(speed, 8);
  assert(Math.max(...reference) > 0.01);
  for (const hz of [24, 48, 120, 144, 240]) {
    const actual = path(speed, hz);
    for (let i = 0; i < actual.length; i++)
      largest = Math.max(largest, Math.abs(reference[i] - actual[i]));
  }
}
console.log("Peak pulse difference at shared times", largest);
assert(largest < 1e-7);

// Seated riders rise at the chest, standing riders bend their knees.
for (const stand of [0, 1]) {
  rider.stand = stand;
  const pose = (reach, rear) => balance(rider, 0, reach, 1, 0, 0, 0, 0, true, rear);
  const neutral = pose(0, 0), hit = pose(0, 0.72);
  if (stand) {
    assert(hit.lift < neutral.lift && hit.lift > 0.046);
    assert.equal(hit.pitch, neutral.pitch);
  } else {
    assert.equal(hit.lift, neutral.lift);
    assert(hit.sy > neutral.sy && hit.sy - neutral.sy < 0.005);
  }
  assert.deepEqual(pose(1, 0), pose(1, 0.72));
}

// Count RG byte accesses without changing the renderer. At high refresh
// a slow climb can skip reads, while fast-forward cannot exceed 32 taps.
let reads = 0;
const measured = new Proxy(strip, {
  get(bytes, key) {
    if (key !== "length") reads++;
    return bytes[key];
  },
});
contact.reset();
const sim = { p: { s: 160, v: 2 }, weather: 0, time: 0 };
function sample(distance) {
  contact.front.x = contact.rear.x = -1.2;
  contact.front.metres = 160.51 + distance;
  contact.rear.metres = 159.49 + distance;
  reads = 0;
  contact.update(sim, measured);
  return reads / 8;
}
assert.equal(sample(0), 2);
sim.time = 1 / 144;
assert.equal(sample(2 / 144), 0);
sim.time = 0.25;
assert.equal(sample(0.5), 16);
assert(contact.front.pulse > 0 && contact.rear.pulse === 0);
sim.time = 0.375;
sim.p.v = 10;
assert.equal(sample(1.75), 40);
assert(contact.rear.pulse > contact.front.pulse);
sim.time = 0.625;
sim.p.v = 24;
assert.equal(sample(7.75), 64);
assert.equal(sample(7.75), 0);
contact.reset();
assert.equal(contact.front.pulse + contact.rear.pulse, 0);

// A continuous repair fading into the roundabout has no physical edge.
// Stepping across the fade in one frame must not kick either wheel.
const uniform = new Uint8Array(strip.length);
for (let i = 0; i < uniform.length; i += 2) uniform[i] = 255;
for (const hz of [8, 24, 60, 144]) {
  for (const start of [15974, 16034]) {
    contact.reset();
    let peak = 0;
    for (let i = 0; i <= hz; i++) {
      sim.time = i / hz;
      sim.p.v = 12;
      sim.p.s = start + sim.time * sim.p.v;
      contact.front.station = sim.p.s + 0.51;
      contact.rear.station = sim.p.s - 0.51;
      contact.front.metres = contact.front.station - 500;
      contact.rear.metres = contact.rear.station - 500;
      peak = Math.max(peak, contact.update(sim, uniform));
    }
    console.log({ hz, start, peak });
    assert.equal(peak, 0);
  }
}

// Real repair edges remain audible through both transitions. Compare
// each tyre independently so one pulse cannot hide a mistimed second hit.
const through = path(12, 8, 15965);
for (const hz of [24, 120, 144]) {
  const trace = path(12, hz, 15965);
  for (let i = 0; i < trace.length; i++)
    assert(Math.abs(through[i] - trace[i]) < 1e-7);
}
assert(Math.max(...through) > 0.1);
