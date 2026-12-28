import assert from "node:assert/strict";
import fs from "node:fs";
import { descentPractice, descentResult } from "./descent-practice.js";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
const { turnGuide } = await import("./turn-guide.js");
for (const control of ["steer", "brake", "lineTarget"]) {
  const r = descentPractice(race());
  r[control] = 1;
  r.tick(0.05);
  assert.equal(r.followId, null);
}
for (const hz of [10, 30]) {
  let last = 0;
  for (const weather of [0, 1, 2]) {
    const r = descentPractice(race());
    r.weather = weather;
    assert.equal(r.group[6], r.p);
    assert.equal(r.group.length, 176);
    assert.equal(r.followId, 13);
    assert.equal(r.group[4].id, r.followId);
    assert.equal(turnGuide(r).bend.hairpin, true);
    for (const a of r.group)
      for (const b of r.group)
        if (a.id < b.id)
          assert(Math.abs(a.s - b.s) > 2.05 || Math.abs(a.x - b.x) > 0.65);
    while (!r.p.finish && r.time < 60) r.tick(1 / hz);
    assert.equal(r.p.s, r.practiceEnd);
    assert.equal(r.time, r.p.finish);
    assert(r.time > last);
    last = r.time;
    assert(r.practicePeak >= r.p.v);
    assert.match(descentResult(r), /Exit speed.*km\/h/);
    const result = descentResult(r);
    r.tick(0.1);
    assert.equal(result, descentResult(r));
    console.log({ hz, weather, time: last, rank: r.rank });
  }
}
