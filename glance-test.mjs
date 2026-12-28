import assert from "node:assert/strict";
import fs from "node:fs";
import { scenario } from "./pass-scenario.mjs";
import { passGlance } from "./rider-motion.js";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
for (const dt of [0.1, 0.05, 1 / 60]) {
  for (const side of [-1, 1, 0]) {
    const r = scenario(race, !side, !side);
    if (side) r.group[8].x = side * 0.13;
    const a = r.group[8],
      b = r.group[9];
    let check = 0,
      reaction = 0;
    for (let i = 0; i < 5 / dt; i++) {
      r.tick(dt);
      const turn = passGlance(a, r.time, 0, 0);
      const response = passGlance(b, r.time, 0, 0);
      if (i === 0) assert.equal(a.passSide, side);
      if (!side) {
        assert.equal(turn, 0);
        break;
      }
      if (Math.abs(turn) > check) {
        check = Math.abs(turn);
        assert.equal(Math.sign(turn), -side);
        assert.equal(Math.abs(passGlance(a, r.time, 0.35, 0)), 0);
        assert(Math.abs(passGlance(a, r.time, 0, 1)) < check);
        const resumed = race(JSON.parse(r.checkpoint()));
        assert.equal(
          passGlance(
            resumed.group.find((q) => q.id === a.id),
            resumed.time,
            0,
            0,
          ),
          turn,
        );
      }
      if (Math.abs(response) > reaction && Math.abs(b.s - a.s) < 1) {
        assert.equal(Math.sign(response), -side);
        reaction = Math.abs(response);
      }
    }
    console.log(dt, side, check, reaction);
    if (side) assert(check > 0.45 && reaction > 0.65);
  }
}
assert.equal(passGlance({}, 30, 0, 0), 0);
// An unassisted player can also come up on either side. A rider moving
// alongside at matched speed should not repeatedly trigger a look.
for (const side of [-1, 1]) {
  for (const speed of [5, 7]) {
    const r = scenario(race);
    const other = r.group[9];
    Object.assign(r.p, { s: 7006.8, x: side * 0.95, v: speed });
    r.tick(0.05);
    assert.equal(other.glanceYaw, speed === 5 ? 0 : -side * 0.86);
    assert.equal(r.p.glanceYaw, 0);
  }
}
