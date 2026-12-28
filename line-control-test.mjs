import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race, shoulder } = await import("./race.js");
for (const rate of [8, 10, 20, 30, 60, 120]) {
  const r = race(),
    p = r.p;
  r.group.splice(1);
  Object.assign(p, { s: 3420, v: 7, x: 0 });
  for (const x of [0.13, 0.92, -0.45, -0.05, 0]) {
    r.lineTarget = x;
    for (let i = 0; i < 2 * rate; i++) {
      const previous = p.x;
      r.tick(1 / rate);
      assert(Math.abs(p.x - previous) * rate <= 2.00001);
    }
    assert(Math.abs(p.x - x) < 0.002);
  }
  r.lineTarget = -2.68;
  for (let i = 0; i < rate * 7; i++) {
    const edge = shoulder(p.s) - 0.61;
    r.tick(1 / rate);
    assert(Math.abs(p.x) <= edge + 0.00001);
  }
  const crowded = race();
  const other = crowded.group[9];
  Object.assign(crowded.p, { s: 3400, v: 7, x: 0 });
  Object.assign(other, { s: 3400, v: 7, x: 0.85 });
  crowded.group.splice(0, 176, crowded.p, other);
  crowded.lineTarget = 2;
  for (let i = 0; i < rate; i++) {
    crowded.tick(1 / rate);
    if (Math.abs(other.s - crowded.p.s) < 1.9)
      assert(other.x - crowded.p.x >= 0.65);
  }
  const group = race();
  group.followId = 9;
  group.lineTarget = 0;
  group.tick(1 / rate);
  assert.equal(group.followId, null);
  const copy = race(JSON.parse(group.checkpoint()));
  assert.equal(copy.lineTarget, null);
  console.log(rate, "Hz passed");
}
