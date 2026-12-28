import assert from "node:assert/strict";
import fs from "node:fs";
global.fetch = async (p) => new Response(fs.readFileSync(p));
const { race } = await import("./race.js");
function scene(gap = 18, attacking = false, side = 0.55) {
  const r = race();
  for (const q of r.group) q.s += 6620;
  Object.assign(r.p, { s: 7000, x: 0, v: 5.5 });
  Object.assign(r.group[9], {
    s: 7000 + gap,
    x: side,
    v: 5.5,
    attacking,
    attackUntil: attacking ? 9 : 0,
  });
  return r;
}
for (const [gap, t, side] of [
  [18, false, 0.55],
  [34, false, -1.3],
  [6, true, 0.28],
  [25, true, 1.8],
  [12, false, -2.1],
]) {
  const r = scene(gap, t, side);
  assert.equal(r.bridgeTarget()?.id, 9);
  r.action("KeyA");
  let peak = 0;
  for (let i = 0; i < 810 && r.bridgeId !== null; i++) {
    r.tick(0.05);
    peak = Math.max(peak, r.p.watts);
  }
  console.log(
    gap,
    t,
    side,
    r.time.toFixed(2),
    peak.toFixed(),
    r.p.reserve.toFixed(2),
    r.msg,
  );
  assert(peak <= 580 && r.power === 310);
  assert.equal(r.followId, 9);
  assert.equal(r.stats.catches, 1);
  assert(r.p.reserve < 1);
}
for (const code of [
  "ArrowLeft",
  "ArrowRight",
  "Space",
  "KeyW",
  "KeyT",
  "ArrowDown",
  "ArrowUp",
  "KeyA",
  "KeyR",
]) {
  const r = scene();
  r.action("KeyA");
  r.tick(0.05);
  r.action(code);
  assert.equal(r.bridgeId, null, code);
  assert.equal(r.stats.catches, 0);
}
const chasing = scene(20);
chasing.action("KeyA");
for (let i = 0; i < 50; i++) chasing.tick(0.05);
const saved = JSON.parse(chasing.checkpoint());
const again = race(saved);
assert.equal(again.bridgeId, 9);
assert.equal(again.bridgeUntil, chasing.bridgeUntil);
for (let i = 0; i < 400 && again.bridgeId !== null; i++) again.tick(0.05);
assert.equal(again.followId, 9);
assert.equal(again.stats.catches, 1);
delete saved.inventory.bridgeId;
delete saved.inventory.bridgeUntil;
delete saved.inventory.nextMove;
delete saved.stats.efforts;
delete saved.stats.catches;
const old = race(saved);
assert.equal(old.bridgeId, null);
assert.equal(old.stats.catches, 0);
const tired = scene();
tired.p.reserve = 0.09;
assert.equal(tired.bridgeTarget(), null);
const dropped = scene();
dropped.action("KeyA");
dropped.group[9].s += 50;
dropped.tick(0.05);
assert.equal(dropped.bridgeId, null);
assert.equal(dropped.stats.catches, 0);
const missed = scene();
missed.action("KeyA");
missed.bridgeUntil = 0.01;
missed.tick(0.05);
assert.equal(missed.bridgeId, null);
assert.equal(missed.followId, null);
const stale = scene();
stale.action("KeyA", 44);
assert.equal(stale.bridgeId, null);
const isolated = scene();
for (const q of isolated.group) q.s = 0;
Object.assign(isolated.group[8], { s: 61200, reserve: 1 });
Object.assign(isolated.group[16], { s: 60300, reserve: 1 });
isolated.tick(0.05);
assert(!isolated.group.some((q) => q.attacking));
console.log(
  "Cancellation, stale target, missed bridge, reserve, isolation and saved chase checks passed",
);
