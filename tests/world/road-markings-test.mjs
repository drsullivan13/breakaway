import assert from "node:assert/strict";
import "../../tools/node-stage.mjs";
import {
  grainAlong,
  markingAt,
  scanOrigin,
  pavementVertex,
  markingProfile,
  strokeMetres,
  cycleMetres,
} from "../../src/render/road/road-markings.js";

const { finishStage, length, roadDistance, courseMetres } =
  await import("../../src/race.js");
const { roadEnd } = await import("../../src/stage/finish-road.js");
const marks = markingProfile(finishStage.profiles);
assert.equal(cycleMetres, 13);
assert.equal(strokeMetres, 3);
assert(marks.byteLength < 5000);
const at = (metres) => markingAt(marks, metres);
assert.equal(at(roadDistance(25570)), 0);
assert.equal(at(roadDistance(16660)), 1);
assert.equal(at(roadDistance(16728)), 2);

// The renderer interpolates style at 2 m intervals. Even on the most
// stretched triangle the switch must land inside the shared stroke.
let transitions = 0,
  largest = 0;
for (let s = -32; s < roadEnd; s += 2) {
  const distance = (t) =>
    t < 0 ? t : roadDistance(t) + Math.max(0, t - length);
  const a = distance(s),
    b = distance(s + 2);
  assert(b >= a && b - a < strokeMetres);
  if (at(a) === at(b)) continue;
  assert.equal(Math.abs(at(a) - at(b)), 1, String(s));
  const boundary = Math.floor(b / cycleMetres) * cycleMetres;
  const error = Math.abs(0.5 * (a + b) - boundary);
  assert(error < strokeMetres / 2);
  largest = Math.max(largest, error);
  transitions++;
}
assert(transitions > 0);
for (const sign of [-1, 1]) {
  const roadDistances = Array.from({ length: 17 }, (_, i) => i * 13);
  const bends = roadDistances.map((_, i) => (i === 8 ? sign / 24 : 0));
  const profile = markingProfile({ roadDistances, bends });
  assert.deepEqual(
    [...profile],
    [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 1, 0, 0, 0, 0],
  );
}
console.log({ transitions, largest, bytes: marks.byteLength });

// The asphalt scan, grain, aggregate and wet ripples must retain their
// phase at every shared row in both compressed and JPEG orientations.
const scales = [1, grainAlong, 1.73, 0.21];
const f = Math.fround;
const uv = [],
  place = [];
let previous,
  wraps = 0,
  seam = 0,
  globalError = 0,
  localError = 0;
for (let start = 0; start < roadEnd; start += 160) {
  const begin = start || -32;
  const origin = scanOrigin(courseMetres(begin) / 5);
  for (let s = begin; s <= Math.min(start + 160, roadEnd); s += 2) {
    const roadV = courseMetres(s) / 5;
    uv.length = place.length = 0;
    pavementVertex(uv, place, 3, 4, roadV, s, 1, origin);
    assert.deepEqual(uv, [0.6, roadV]);
    const local = f(place[3]);
    assert(Math.abs(local) < 100);
    globalError = Math.max(globalError, Math.abs(f(roadV) - roadV) * 5000);
    localError = Math.max(localError, Math.abs(local + origin - roadV) * 5000);
    if (s === begin && start && previous !== local) {
      wraps++;
      for (const scale of scales) {
        for (const flip of [false, true]) {
          const sample = (v) => f(f(flip ? 1 - v : v) * f(scale));
          const delta = sample(previous) - sample(local);
          seam = Math.max(seam, Math.abs(delta - Math.round(delta)) * 1024);
        }
      }
    }
    previous = local;
  }
}
assert(wraps > 120 && seam < 0.04);
assert(localError < 0.02 && globalError > 100 * localError);
console.log({
  wraps,
  seamTexels: seam,
  globalErrorMM: globalError,
  localErrorMM: localError,
});

// Measure the coordinate step seen by the fine aggregate layer as
// the camera advances on the summit approach. Include section changes.
for (const kmh of [22, 65]) {
  for (const hz of [30, 60, 120]) {
    const step = kmh / (3.6 * hz);
    let global = 0,
      local = 0;
    const sample = (v) => f(f(1 - f(v)) * f(1.73));
    const delta = (a, b) => {
      const d = b - a + (step * 1.73) / 5;
      return Math.abs(d - Math.round(d)) * 1024;
    };
    let start = 63040;
    const first = courseMetres(start);
    let origin = scanOrigin(first / 5);
    let a = sample(first / 5),
      b = sample(first / 5 - origin);
    for (let i = 1; i <= hz * 60; i++) {
      const metres = first + i * step;
      if (metres >= courseMetres(start + 160)) {
        start += 160;
        origin = scanOrigin(courseMetres(start) / 5);
      }
      const x = sample(metres / 5),
        y = sample(metres / 5 - origin);
      global = Math.max(global, delta(a, x));
      local = Math.max(local, delta(b, y));
      a = x;
      b = y;
    }
    assert(local < 0.04 && global > 1);
    console.log({ kmh, hz, global, local });
  }
}
