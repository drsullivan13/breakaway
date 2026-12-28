import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race, shoulder } = await import("./race.js");
const r = race();
r.wind = process.argv[2] === "east" ? -1 : 1;
let diagonal = 0,
  active = 0;
for (let i = 0; i < 160000; i++) {
  if (!r.p.finish) {
    if (r.water < 0.5) r.action("KeyD");
    if (r.food < 0.5) r.action("KeyF");
    if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
    if (i % 40 === 0 && r.followId === null) r.action("KeyW");
  }
  r.tick(0.125, true);
  if (i % 40 === 0) {
    for (const q of r.group) {
      if (q.finish) continue;
      assert(
        Number.isFinite(q.s) && Number.isFinite(q.v) && Number.isFinite(q.x),
      );
      assert(Math.abs(q.x) < shoulder(q.s) - 0.29);
      if (q.draft > 0.3 && q.wheelId >= 0) {
        active++;
        const ahead = r.group.find((t) => t.id === q.wheelId);
        if (Math.abs(ahead.x - q.x) > 0.42) diagonal++;
      }
    }
    if (r.group.every((q) => q.finish)) break;
  }
}
assert.equal(r.group.filter((q) => q.finish).length, 176);
assert(diagonal > 0);
console.log({
  wind: r.wind,
  finishers: r.group.length,
  player: r.p.finish,
  all: r.time,
  diagonal,
  active,
});
