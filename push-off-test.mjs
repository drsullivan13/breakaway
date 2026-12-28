import fs from "node:fs";
import assert from "node:assert/strict";
import { balance } from "./cycling-motion.js";
import { pedalStroke } from "./rider-leg.js";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
for (const hz of [8, 20, 60]) {
  const r = race(null, "grid");
  let max = 0,
    worst,
    planted = 0,
    clipped = 0;
  for (let frame = 0; frame <= hz * 4; frame++) {
    if (frame === hz / 2) {
      const copy = race(JSON.parse(r.checkpoint()));
      const pose = (state) => balance(state.p, 0, 0, 1, state.time);
      assert(pose(r).free > 0 && pose(r).free < 1);
      assert.deepEqual(pose(copy), pose(r));
    }
    for (const q of r.group) {
      const b = balance(q, 0, 0, 1, r.time);
      for (const side of [-1, 1]) {
        const { hip, knee, ankle, pedal, shoe, pitch } = pedalStroke(
          q.phase,
          side,
          b.lift,
          b.shift,
          b.sway,
          b.kneeOpen,
          b,
        );
        const err = Math.max(
          Math.abs(hip.distanceTo(knee) - 0.449),
          Math.abs(knee.distanceTo(ankle) - 0.439),
        );
        if (err > max) {
          max = err;
          worst = [frame, q.id, b.travel, side, b.lift];
        }
        if (frame === 0 && shoe !== pedal) {
          planted++;
          assert(pedal.y < 0.25);
          const height =
            shoe.x * Math.sin(b.rock) +
            (shoe.y + 0.01 * Math.cos(pitch) + 0.115 * Math.sin(pitch)) *
              Math.cos(b.rock);
          assert(Math.abs(height) < 0.008);
        }
        if (frame === hz * 4 && shoe === pedal) clipped++;
      }
    }
    r.tick(1 / hz);
  }
  console.log({ hz, max, worst, planted, clipped });
  assert.equal(planted, 176);
  assert.equal(clipped, 352);
  assert(max < 1e-6);
}
