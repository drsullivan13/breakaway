import assert from "node:assert/strict";
import { Object3D } from "three";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { surfaceContact } from "../render/bikes/surface-contact.js";
import { fitWheels } from "../render/bikes/wheel-contact.js";
import { vergeHeight } from "../verge-height.js";
import { balance } from "../cycling-motion.js";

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
assert(Math.abs(contact.front.metres - 160.51) < 1e-8);
assert(Math.abs(contact.rear.metres - 159.49) < 1e-8);
for (const wheel of [contact.front, contact.rear])
  assert(Math.abs(wheel.x + 1.2) < 1e-8);

// A narrow raised seam crosses only the left half of the road. Both
// wheels can cross it entirely between draws.
const strip = new Uint8Array(256 * 2048 * 2);
for (let j = 33 * 32; j < 33 * 32 + 4; j++)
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

const data = gunzipSync(readFileSync("pavement.pack"));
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
