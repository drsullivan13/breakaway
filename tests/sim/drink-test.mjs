import assert from "node:assert/strict";
import { Euler, Quaternion, Vector3 } from "three";
import "../../tools/node-stage.mjs";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import {
  cages, cageLean, feedHand, feedPose, passHand, stowPosture,
} from "../../src/render/riders/rider-motion.js";
const { race } = await import("../../src/race.js");

function wrist(r, bottles) {
  const pose = feedPose(r);
  const b = balance(r, pose.lean, pose.reach, 1, r.feed.elapsed);
  const hand = grip(new Vector3(), 1, 0);
  const items = [];
  feedHand(hand, pose, bottles, (key, tint, x, y, z) => {
    if (key === "bidon") items.push([x, y, z]);
  }, b.sy + 0.036, b.sz, b.headX, b.headRoll, b);
  return { items, hand };
}

for (const first of ["KeyD", "KeyF"]) {
  for (const hz of [8, 30, 60, 144]) {
    const r = race();
    r.group.splice(1);
    r.water = r.food = 0.2;
    r.action(first);
    r.action("KeyD");
    const change = r.p.feed.duration;
    const slot = r.p.nextFeed.slot;
    assert.equal(r.bottles, slot);
    while (r.time < change - 1e-9) {
      const { items } = wrist(r.p, r.bottles);
      assert.deepEqual(items[slot], cages[slot].slice(0, 3));
      r.steer = Math.sin(r.time * 5);
      r.brake = r.time > 1.4 && r.time < 1.6 ? 0.35 : 0;
      r.tick(1 / hz);
    }
    r.tick(1 / hz);
    assert.equal(r.p.feed.slot, slot);
    assert(Math.abs(r.p.feed.elapsed - (r.time - change)) < 1e-10);
    const copy = race(JSON.parse(r.checkpoint()));
    assert.deepEqual(wrist(copy.p, copy.bottles), wrist(r.p, r.bottles));
  }
}
console.log("Queued drinks and saved reaches passed");

// Opposite bike banks must agree on the item transform during the
// transfer. Test both ownership frames and the slide into each cage.
for (const bottles of [0, 1, 2]) {
  for (const side of [-1, 1]) {
    const target = new Vector3(0, 1.294, 0.018);
    const road = new Quaternion().setFromEuler(new Euler(0.08, -0.3, 0));
    let last;
    for (let i = 0; i <= 1000; i++) {
      const u = i / 1000;
      let count = 0;
      for (const giving of [true, false]) {
        const arm = giving ? -side : side;
        const bike = road.clone().multiply(
          new Quaternion().setFromEuler(new Euler(0.01, arm * 0.04, arm * 0.025)),
        );
        const origin = new Vector3(-arm * 0.46, 0, 0).applyQuaternion(road);
        const inverse = bike.clone().invert();
        const contact = target.clone().sub(origin).applyQuaternion(inverse);
        const local = inverse.multiply(road);
        const hand = grip(new Vector3(), arm, 0);
        passHand(hand, contact, u, arm, giving, bottles,
          (key, tint, x, y, z, w, h, d, pitch, yaw, roll) => {
            count++;
            assert.equal(key, bottles < 2 ? "bidon" : "gelPacket");
            const p = new Vector3(x, y, z);
            const rotation = new Quaternion().setFromEuler(new Euler(pitch, yaw, roll));
            if (i >= 870) {
              const cage = cages[bottles];
              assert(p.distanceTo(new Vector3(...cage)) < 1e-10);
              assert(Math.abs(pitch - cage[3]) < 1e-10);
            }
            p.applyQuaternion(bike).add(origin);
            if (i >= 450 && i <= 550) {
              assert(p.distanceTo(target) < 1e-10);
              assert(rotation.premultiply(bike).angleTo(road) < 1e-6);
            }
            if (last) assert(last.distanceTo(p) < 0.009);
            last = p;
          }, local);
        const stow = !giving && bottles < 2 ? stowPosture(u) : 0;
        const body = balance({ id: +giving, phase: u * 24, v: 6, watts: 330 },
          cageLean(bottles) * stow, Math.max(stow, Math.sin(u * Math.PI)), 1, u * 2.4);
        const shoulder = new Vector3(body.sx + 0.175 * arm * body.rightX,
          body.sy + 0.175 * arm * body.rightY, body.sz + 0.175 * arm * body.rightZ);
        assert(hand.distanceTo(shoulder) < 0.619);
      }
      assert.equal(count, Number(i >= 190 && (bottles < 2 || i < 870)));
    }
  }
}
console.log("Handoff alignment, arm reach and cage entry passed on both sides");
