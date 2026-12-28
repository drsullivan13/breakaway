import fs from "node:fs";
import assert from "node:assert/strict";
import { scenario } from "./pass-scenario.mjs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");

function setup(side, gap, speed, blocked) {
  const r = scenario(race, blocked && side > 0, blocked && side < 0);
  const a = r.group[8];
  a.x = side * 0.12;
  Object.assign(r.p, { s: a.s - gap, x: side * 1.04, v: speed });
  return { r, a };
}
for (const dt of [1 / 60, 0.05, 0.1, 0.125]) {
  for (const side of [-1, 1]) {
    for (const blocked of [false, true]) {
      const { r, a } = setup(side, 4, 9.5, blocked);
      r.tick(dt);
      assert.equal(a.passId, blocked ? -1 : 9);
      assert.equal(
        a.passSide,
        blocked ? 0 : -side,
        "cut across the approaching player",
      );
      assert.equal(r.group.length, 176);
      let alongside = false;
      for (let i = 1; i * dt < 2.4; i++) {
        r.tick(dt);
        if (Math.abs(a.s - r.p.s) < 2) {
          alongside = true;
          assert((r.p.x - a.x) * side >= 0.65);
        }
      }
      assert(alongside && r.p.s > a.s, "player failed to come through");
    }
    {
      const { r, a } = setup(side, 4, 9.5, false);
      Object.assign(r.group[15], { s: r.p.s, x: r.p.x, v: r.p.v });
      r.p.s -= 12;
      r.tick(dt);
      assert.equal(a.passSide, -side, "cut across an AI rider");
    }
    {
      const { r, a } = setup(side, 4, 9.5, false);
      r.p.x = a.x;
      r.tick(dt);
      assert.equal(a.passSide, side, "following wheel blocked both exits");
    }
    for (const [gap, speed] of [
      [4, 6.7],
      [4, 5],
      [9, 9.5],
    ]) {
      const { r, a } = setup(side, gap, speed, false);
      r.tick(dt);
      assert.equal(a.passSide, side, "gave up a clear lane");
    }
  }
}
console.log(
  "Fast rear approaches, blocked exits and clear lanes passed on both sides",
);
