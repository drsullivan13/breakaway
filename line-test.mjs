import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
for (const start of [0, 15000, 49500]) {
  const r = race();
  for (const q of r.group) q.s += start;
  const x = r.group.map((q) => q.x),
    v = x.map(() => 0);
  let jumps = 0,
    reversals = 0,
    contacts = 0,
    moving = 0;
  for (let i = 0; i < 1200; i++) {
    r.tick(0.1);
    for (let k = 0; k < r.group.length; k++) {
      const q = r.group[k],
        id = q.id,
        dx = q.x - x[id],
        speed = 10 * dx;
      jumps += Math.abs(speed - v[id]) > 0.65;
      reversals += speed * v[id] < -0.12;
      moving += Math.abs(speed) > 0.25;
      for (let j = k - 1; j >= 0 && q.previous + 2 > r.group[j].previous; j--) {
        const a = r.group[j];
        contacts += Math.abs(q.x - a.x) < 0.55 && Math.abs(q.s - a.s) < 1.75;
      }
      v[id] = speed;
      x[id] = q.x;
    }
  }
  console.log({ start, jumps, reversals, contacts, moving });
  assert(moving > 500);
  assert(reversals < 10);
  assert(jumps < 100);
  assert.equal(contacts, 0);
}
