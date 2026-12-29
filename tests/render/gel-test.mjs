import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { Vector3, Euler } from "three";
import { gelPacket, packedGels } from "../../src/render/riders/gel-packet.js";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import { feedPose, feedHand } from "../../src/render/riders/rider-motion.js";
const { race } = await import("../../src/race.js");
const geo = {};
gelPacket(geo, {});
const { position, normal } = geo.gelPacket.attributes;
for (let i = 0; i < position.count; i++) {
  const n = new Vector3().fromBufferAttribute(normal, i);
  assert(Math.abs(n.length() - 1) < 0.001);
  const p = new Vector3().fromBufferAttribute(position, i);
  if (i % 8 === 2) assert(n.z < 0);
  if (i % 8 === 6) assert(n.z > 0);
  assert(p.length() < 0.06);
}
function capture(r) {
  const p = r.p,
    pose = feedPose(p),
    reach = pose?.reach ?? 0;
  const b = balance(
    p,
    (p.posture ?? 0) * (1 - reach) + (pose?.lean ?? 0),
    reach,
    1,
    r.time,
  );
  const hand = grip(new Vector3(), 1, 0);
  const packets = [];
  const shape = (name, colour, x, y, z, w, h, d, a, t, l) => {
    if (name !== "gelPacket") return;
    assert([x, y, z, w, h, d, a, t, l].every(Number.isFinite));
    assert(h > 0 && h <= 1 && d > 0);
    packets.push({
      center: new Vector3(x, y, z),
      h,
      d,
      rotation: new Euler(a, t, l),
    });
  };
  packedGels(p, r.gels, shape, b);
  feedHand(
    hand,
    pose,
    r.bottles,
    shape,
    b.sy + 0.036,
    b.sz,
    b.headX,
    b.headRoll,
    b,
  );
  return packets;
}
const r = race();
r.food = r.water = 0.3;
const full = capture(r);
assert.equal(full.length, 3);
r.action("KeyD");
r.action("KeyF");
assert.equal(r.gels, 2);
assert.deepEqual(capture(r), full);
while (r.p.feed?.drink) r.tick(0.05);
assert.equal(capture(r).length, 3);
for (let slot = 2; slot >= 0; slot--) {
  if (!r.p.feed) {
    r.food = 0.3;
    r.action("KeyF");
  }
  assert.equal(r.p.feed.slot, slot);
  for (let i = 0; i < 1000; i++) {
    r.p.phase = i * 0.027;
    r.p.feed.elapsed = (r.p.feed.duration * i) / 1000;
    const visible = capture(r);
    assert.equal(visible.length, slot + Number(feedPose(r.p).u < 0.82));
    if (i === 500) {
      assert.equal(visible.at(-1).h, 1);
      assert.deepEqual(capture(race(JSON.parse(r.checkpoint()))), visible);
    }
    if (i === 740) assert(visible.at(-1).d < 0.3);
  }
  r.tick(0.05);
  assert.equal(capture(r).length, slot);
}
console.log(
  "Queued gel, three slots, mid-feed checkpoint and wrapper return passed",
);
