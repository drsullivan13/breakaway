import assert from "node:assert/strict";
import { Euler, Vector3 } from "three";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import { bendElbow } from "../../src/render/riders/rider-motion.js";
import { detailSelection } from "../../src/render/riders/rider-detail.js";
let reach = 0,
  poses = 0;
for (const stand of [0, 0.5, 1])
  for (const tuck of [0, 0.25, 0.5, 0.75, 1]) {
    if (tuck + stand > 1) continue;
    for (const glance of [-1, -0.5, 0, 0.5, 1])
      for (let i = 0; i < 360; i++) {
        const phase = (i * Math.PI) / 180;
        const b = balance(
          { phase, stand, drive: 1, id: 0, watts: 510, v: 9 },
          tuck,
          0,
          1,
          phase,
          glance * (1 - 0.55 * tuck),
        );
        for (const side of [-1, 1]) {
          const shoulder = new Vector3(0.175 * side, 0.47 * b.torso, 0)
            .applyEuler(new Euler(b.pitch, b.twist, b.roll, "ZXY"))
            .add(new Vector3(b.sway, b.y, b.z));
          const hand = grip(new Vector3(), side, tuck),
            elbow = new Vector3();
          bendElbow(shoulder, hand, side, elbow);
          reach = Math.max(reach, hand.distanceTo(shoulder));
          assert(Math.abs(shoulder.distanceTo(elbow) - 0.304) < 1e-6);
          assert(Math.abs(hand.distanceTo(elbow) - 0.315) < 1e-6);
          poses++;
        }
      }
  }
const p = { id: 0, x: 0, s: 200 },
  near = { id: 1, x: 0, s: 198 },
  far = { id: 2, x: 0, s: 77 };
const choose = detailSelection(1, 6);
assert(choose([far, p, near], p, null, 0, 1, -1)[1]);
assert(!choose([p, far], p, null, 0, 1, -1)[2]);
console.log({ poses, reach });
