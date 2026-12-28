import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race, shoulder } = await import("./race.js");
import { descent } from "./descent-scenario.mjs";
for (const rate of [8, 20, 24, 48, 60, 120])
  for (const weather of [0, 1, 2]) {
    const r = descent(race, weather),
      train = r.group.slice();
    const points = [16696, 16737, 16798];
    let passes = 0,
      min = 100,
      at = 0;
    const samples = train.map(() => []);
    for (let i = 0; i < 40 * rate && samples.at(-1).length < 3; i++) {
      r.tick(1 / rate);
      train.forEach((q, j) => {
        if (q.passId >= 0 && q.s < 16758) passes++;
        if (
          j &&
          Math.abs(train[j - 1].x - q.x) < 0.6 &&
          train[j - 1].s - q.s < min
        ) {
          min = train[j - 1].s - q.s;
          at = q.s;
        }
        assert(Math.abs(q.x) < shoulder(q.s) - 0.6);
        if (q.s >= points[samples[j].length])
          samples[j].push([+q.x.toFixed(2), +q.v.toFixed(2)]);
      });
    }
    assert.equal(r.followId, 13);
    assert.equal(passes, 0);
    assert(min > 2.2, "Rider overlap near " + at);
    for (const path of samples) {
      assert.equal(path.length, 3);
      const [[entry, vIn], [apex, vTurn], [exit, vOut]] = path;
      assert(entry < -0.6 && apex > 0.15 && exit < -0.25);
      assert(vIn > vTurn && vOut > vTurn);
    }
    console.log(rate, weather, min);
  }
