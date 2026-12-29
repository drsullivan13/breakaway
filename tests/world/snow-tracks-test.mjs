import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { snowTracks } from "../../src/render/road/snow-tracks.js";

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
const { race: create } = await import("../../src/race.js");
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

// A wheel disappearing beyond the front of the mask must not leave a
// connecting stripe when the player catches up. No history on first sight.
const player = { id: 0, s: 100, x: 0, v: 8 };
const rival = { id: 1, s: 175, x: 2, v: 12 };
const pursuit = { p: player, group: [rival, player], time: 0, weather: 2 };
const trail = snowTracks();
trail.update(pursuit);
const stripe = () =>
  trail.texture.value.image.data.some(
    (value, index) => index % 256 > 172 && value > 0,
  );
function step(s, lead, riders) {
  pursuit.time++;
  player.previous = player.s;
  rival.previous = rival.s;
  pursuit.maxAdvance = Math.max(s - player.s, lead - rival.s);
  player.s = s;
  rival.s = lead;
  trail.update(pursuit, riders);
}
step(101, 190, [player]);
step(102, 191);
step(120, 192);
assert(!stripe());
step(121, 193);
assert(stripe());

// Compare the full scan with the sorted search, including the smaller
// list supplied by the renderer every fifth step.
const { frameRiders } = await import("../../src/sim/field-order.js");
const spread = create();
spread.weather = 2;
for (const q of spread.group) q.s = 16600 + (80 - q.id) * 12;
spread.p.s = 16600;
const all = snowTracks(),
  local = snowTracks(),
  nearby = [];
const reference = { ...spread, maxAdvance: null };
for (let i = 0; i < 180; i++) {
  spread.tick(0.1);
  reference.time = spread.time;
  all.update(reference);
  local.update(spread, i % 5 ? undefined : frameRiders(spread, nearby));
  assert.deepEqual(
    local.texture.value.image.data,
    all.texture.value.image.data,
  );
}
// Out-of-range riders may be probed by previous station only.
spread.tick(0.1);
for (const q of [spread.group[0], spread.group.at(-1)])
  Object.defineProperty(q, "s", {
    get() {
      throw Error("Read a distant tyre position");
    },
  });
local.update(spread);
console.log("Culled wheel re-entry and stepped snow masks passed");
