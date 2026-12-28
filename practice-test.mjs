import assert from "node:assert/strict";
import fs from "node:fs";
import { sprintPractice } from "./finish-practice.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
function ride(pass) {
  const r = sprintPractice(race());
  assert.equal(r.group[2], r.p);
  assert.equal(r.p.s, 64700);
  assert.equal(r.time, 0);
  assert.equal(r.grid, false);
  for (const a of r.group)
    for (const b of r.group) {
      if (a.id < b.id)
        assert(Math.abs(a.s - b.s) > 2.05 || Math.abs(a.x - b.x) > 0.65);
    }
  let sprint = false;
  while (!r.p.finish && r.time < 90) {
    r.power = 720;
    if (pass && r.p.s > 64740) r.lineTarget = 1.7;
    r.tick(0.1);
    sprint ||= r.group.some((q) => q.kickAt != null);
  }
  assert(r.p.finish && sprint);
  assert.deepEqual(
    r.stats.splits.map((s) => s.km),
    [65],
  );
  console.log({ pass, place: r.rank, time: r.p.finish });
  return r.p.finish;
}
assert(ride(true) < ride(false));
assert.equal(race().practiceStart, undefined);
