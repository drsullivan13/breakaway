import assert from "node:assert/strict";
import { Vector3 } from "three";
import { fetchAsset } from "./assets.mjs";
import { balance, grip } from "../cycling-motion.js";
import {
  cages, feedHand, feedPose,
} from "../render/riders/rider-motion.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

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
