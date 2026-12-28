import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
const r = race();
r.weather = Number(process.argv[2]);
assert([1, 2].includes(r.weather));
for (let i = 0; i < 160000; i++) {
  if (!r.p.finish) {
    if (r.water < 0.5) r.action("KeyD");
    if (r.food < 0.5) r.action("KeyF");
    if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
  }
  r.tick(0.125, true);
  if (i % 80 === 0) {
    assert(r.group.every((q) => Number.isFinite(q.s + q.v + q.x)));
    if (r.group.every((q) => q.finish)) break;
  }
}
const finishers = r.group.filter((q) => q.finish).length;
console.log({
  weather: r.weather,
  finishers,
  player: r.p.finish,
  elapsed: r.time,
});
assert.equal(finishers, 176);
