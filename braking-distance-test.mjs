import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
function stop(hz, weather, v = 12, train = 1, tuck = false, start = 28205) {
  const r = race();
  r.weather = weather;
  r.tuck = tuck;
  r.p.posture = Number(tuck);
  r.group.splice(1, 175, ...r.group.slice(8, 7 + train));
  r.group.forEach((q, j) => Object.assign(q, { s: start - 3 * j, x: 0, v }));
  r.brake = true;
  let peak = 0,
    gap = Infinity,
    brake = 0;
  while ((r.p.v > 0 || (train > 1 && r.time < 7)) && r.time < 12) {
    const old = r.group.map((q) => q.v);
    const ids = r.group.map((q) => q.id);
    r.tick(1 / hz);
    for (const q of r.group) {
      peak = Math.max(peak, (old[ids.indexOf(q.id)] - q.v) * hz);
      for (const b of r.group)
        if (b !== q && Math.abs(b.x - q.x) < 0.62)
          gap = Math.min(gap, Math.abs(b.s - q.s));
    }
    brake = Math.max(brake, r.braking);
  }
  assert.equal(r.p.v, 0);
  assert.equal(r.p.watts, 0);
  return { hz, weather, metres: r.p.s - start, time: r.time, peak, brake, gap };
}
let previous = 0;
for (const weather of [0, 1, 2]) {
  const data = [8, 20, 60, 144].map((hz) => stop(hz, weather));
  const distances = data.map((d) => d.metres);
  assert(Math.max(...distances) - Math.min(...distances) < 0.025);
  assert(data[0].metres > previous);
  previous = data[0].metres;
  assert(stop(60, weather, 6).metres < data[0].metres * 0.35);
  assert(stop(60, weather, 16).metres > data[0].metres * 1.5);
  console.table(data.map(({ hz, metres, peak }) => ({ hz, metres, peak })));
  const trains = [8, 20, 60, 144].map((hz) => stop(hz, weather, 12, 8));
  for (const q of trains) {
    assert(q.peak < 6.25);
    assert(q.gap > 2.1);
  }
  console.table(trains.map(({ hz, peak, gap }) => ({ hz, peak, gap })));
}

assert(stop(60, 0, 12, 1, true).metres > stop(60, 0).metres);
// Recovery through a checkpoint partway into a lever squeeze.
const ride = race();
ride.group.splice(1);
Object.assign(ride.p, { v: 12, s: 28205, x: 0 });
ride.brake = true;
ride.tick(1 / 60);
const copy = race(JSON.parse(ride.checkpoint()));
copy.group.splice(1);
for (let i = 0; i < 90; i++) {
  copy.brake = ride.brake = i < 23;
  ride.tick(1 / 60);
  copy.tick(1 / 60);
  for (const key of ["v", "s", "lever", "wheelAngle", "phase", "watts"])
    assert.equal(ride.p[key], copy.p[key]);
}
console.log(
  "Pressure buildup, stopping distances, pack spacing, tuck and resume passed",
);
