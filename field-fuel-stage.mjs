import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
const r = race(null, "grid");
const field = r.group.filter((q) => q.id);
const starts = [];
let peak = 0,
  where,
  pass = 0,
  chase = 0,
  launch = 0;
for (let step = 0; step < 160000 && r.group.some((q) => !q.finish); step++) {
  if (!r.p.finish && step % 40 === 0) {
    if (r.water < 0.5) r.action("KeyD");
    if (r.food < 0.5) r.action("KeyF");
    if (!r.bottles && step % 480 === 0) r.action("KeyB");
  }
  r.tick(0.125, true);
  let active = 0;
  for (const q of field)
    if (q.feed) {
      active++;
      pass += Number(q.passId >= 0);
      chase += Number(q.chasing);
      launch += Number(q.attacking);
      if (!q.feed.elapsed) {
        starts.push(q.s);
        assert(!q.attacking && !q.chasing && !q.tuck && !q.stand && !q.finish);
        assert(q.s > 349 && q.s < 63800);
      }
    }
  if (active > peak) {
    peak = active;
    where = field.filter((q) => q.feed).map((q) => Math.round(q.s));
  }
}
assert.equal(r.group.filter((q) => q.finish).length, 176);
console.log({ pass, chase, launch, where });
assert.equal(pass + chase + launch, 0);
console.log(
  "Finish",
  r.time,
  "feeds",
  starts.length,
  "peak simultaneous",
  peak,
);
for (const k of ["drinks", "eaten", "services", "limited", "water", "food"]) {
  const data = field.map((q) => q.stores[k]);
  console.log(
    k,
    Math.min(...data),
    data.reduce((a, b) => a + b) / 175,
    Math.max(...data),
  );
}
console.log("limited", field.filter((q) => q.stores.limited).length);
assert(field.every((q) => q.stores.drinks > 0 && q.stores.eaten > 0));
