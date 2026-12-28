import assert from "node:assert/strict";
import { snowTracks } from "./snow-tracks.js";
import fs from "node:fs";

function run(steps, count = 1, start = 121) {
  const tracks = snowTracks();
  const group = Array.from({ length: count }, (_, id) => ({
    id,
    s: start,
    x: -1,
    v: 8,
    crossSpeed: 1,
  }));
  const race = { p: group[0], group, weather: 0, time: 0 };
  tracks.update(race);
  assert.equal(tracks.texture.value, null);
  race.weather = 2;
  tracks.update(race);
  const map = tracks.texture.value;
  assert.equal(map.image.data.length, 131072);
  for (let j = 1; j <= steps; j++) {
    race.time = (2 * j) / steps;
    for (const q of group) {
      q.s = start + race.time * 8;
      q.x = race.time - 1;
    }
    group.reverse();
    tracks.update(race);
  }
  const version = map.version;
  tracks.update(race);
  race.time++;
  tracks.update(race);
  assert.equal(map.version, version);
  return { race, tracks, data: map.image.data };
}
const { race, tracks, data } = run(120);
for (const steps of [2, 16, 30, 60, 288]) {
  const other = run(steps).data;
  assert(data.every((v, i) => Math.abs(v - other[i]) <= 1));
}
const marked = run(2, 3).data;
let rows = 0;
for (let j = 0; j < 512; j++) {
  const row = data.subarray(j * 256, (j + 1) * 256);
  if (!row.some(Boolean)) continue;
  rows++;
  const station = (j + 0.5) / 4 + (j < 100 ? 128 : 0);
  const x = (row.indexOf(Math.max(...row)) + 0.5) / 32 - 4;
  assert(Math.abs(x - ((station - 121) / 8 - 1)) < 0.017);
  assert(Math.max(...row) <= 137);
  assert.equal(Math.max(...marked.subarray(j * 256, (j + 1) * 256)), 255);
}
assert.equal(rows, 64);
for (const start of [-4, 63970]) assert(run(16, 1, start).data.some(Boolean));
for (let i = 0; i < 150; i++) {
  race.time++;
  race.p.s++;
  race.p.x = 2;
  tracks.update(race);
}
assert(
  data.every((v, i) => !v || i % 256 > 175),
  "old tracks wrapped around",
);
race.weather = 1;
tracks.update(race);
race.weather = 2;
tracks.update(race);
assert(!data.some(Boolean));
race.time++;
race.p.s += 3;
tracks.update(race);
assert(data.some(Boolean));
tracks.update({ ...race });
assert(!data.some(Boolean), "old checkpoint history");
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race: create } = await import("./race.js");
const stage = create();
stage.weather = 2;
for (const q of stage.group) q.s += 63970;
tracks.update(stage);
let total = 0;
for (let i = 0; i < 240; i++) {
  stage.tick(0.05);
  const start = performance.now();
  tracks.update(stage);
  total += performance.now() - start;
}
assert.equal(stage.group.length, 176);
assert(data.some(Boolean));
console.log(
  "Line changes, repeats, wrap, weather, pause, reload and full field passed",
  total / 240,
  "ms per CPU update",
);
