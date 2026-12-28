import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { radioPanel } from "../radio.js";
global.fetch = fetchAsset;
const { race, rollingResistance } = await import("../race.js");
const {
  instance: {
    exports: { velocityOnRoad, followOnRoad, bridgeOnRoad },
  },
} = await WebAssembly.instantiate(fs.readFileSync("physics.wasm"));
const rows = [
  [0, 0, "Dry"],
  [1, 0, "Wet road"],
  [2, 1.41, "Packed snow"],
  [2, 0, "Loose snow"],
  [2, 2.5, "Loose snow"],
];
let previous = 0;
for (const [weather, x, label] of rows) {
  const c = rollingResistance(weather, x);
  assert(c > previous);
  assert.equal(c, rollingResistance(weather, -x));
  previous = c;
  for (const grade of [0, 0.06, 0.13]) {
    for (const mass of [57, 70, 81]) {
      const watts = followOnRoad(10, mass, grade, 0.19, 2.8, 0, 2000, 0, c);
      assert.equal(
        bridgeOnRoad(10, mass, grade, 0.19, 2.8, 10, 2000, 0, c),
        watts,
      );
      assert.equal(
        velocityOnRoad(10, watts, mass, grade, 0.38, 1, 0, 0.1, 0, c),
        10,
      );
    }
  }
  const r = race();
  r.group.splice(1);
  r.weather = weather;
  Object.assign(r.p, { s: 28205, x, v: 10 });
  assert.equal(r.surfaceCost().rolling, c);
  if (weather) assert(radioPanel(r).includes(label));
  else assert(!radioPanel(r).includes("road-cost"));
  const { watts } = r.surfaceCost();
  const resumed = race(JSON.parse(r.checkpoint()));
  assert.deepEqual(resumed.surfaceCost(), r.surfaceCost());
  console.log(label, x, watts);
}
function solo(weather, x, hz) {
  const r = race();
  r.group.splice(1);
  r.weather = weather;
  r.power = 0;
  Object.assign(r.p, { s: 28205, v: 10, x });
  for (let i = 0; i < 2 * hz; i++) r.tick(1 / hz);
  assert.equal(r.p.watts, 0);
  assert.equal(r.p.x, x);
  return r.p.v;
}
for (const hz of [8, 30, 60, 144]) {
  const speeds = rows.slice(0, 4).map(([w, x]) => solo(w, x, hz));
  console.log(hz, speeds);
  for (let i = 1; i < speeds.length; i++) assert(speeds[i - 1] > speeds[i]);
}
