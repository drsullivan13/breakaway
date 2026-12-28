import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
function ride(start, weather) {
  const r = race();
  r.group.splice(1);
  Object.assign(r.p, { s: start, x: 0, v: 7 });
  r.power = 320;
  r.weather = weather;
  return r;
}
for (const start of [3420, 28205, 57995, 16615]) {
  for (const weather of [0, 1, 2]) {
    const restart = [];
    for (const hz of [8, 30, 60, 144]) {
      const tick = (r, n) => {
        for (let i = 0; i < n; i++) r.tick(1 / hz);
      };
      let prior = Infinity;
      for (const input of [0.25, 0.5, 0.75, 1]) {
        const r = ride(start, weather);
        r.brake = input;
        tick(r, hz);
        assert(r.p.v < prior);
        assert.equal(r.p.watts, 0);
        assert(Math.abs(r.p.lever - input) < 1e-5);
        prior = r.p.v;
        if (input !== 1) continue;
        tick(r, hz * 3);
        assert.equal(r.p.v, 0);
        const pos = r.p.s;
        tick(r, hz);
        assert.equal(r.p.s, pos);
        assert.equal(r.power, 320);
        r.brake = 0;
        tick(r, hz);
        assert.equal(r.p.watts, 320);
        assert(r.p.s > pos);
        restart.push(r.p.v);
      }
    }
    console.log(
      start,
      weather,
      restart.map((v) => v.toFixed(3)),
    );
    assert(Math.max(...restart) - Math.min(...restart) < 0.06);
  }
}
