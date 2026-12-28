import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
function move(gap, start = 7000) {
  const r = race();
  const captain = r.group[8],
    pacer = r.group[29],
    mate = r.group[50],
    rival = r.group[9];
  r.group.splice(0, 176, captain, pacer, mate, rival);
  for (const [q, d, x] of [
    [captain, 0, 0],
    [pacer, 3, 0],
    [mate, gap, -0.6],
    [rival, 19, 0.6],
  ])
    Object.assign(q, { s: start + d, x, v: 6 });
  mate.launched = true;
  mate.attackUntil = 15;
  rival.launched = true;
  rival.attackUntil = 15;
  const advance = (seconds) => {
    for (let i = 0; i < seconds * 20; i++) r.tick(0.05);
  };
  return { r, captain, pacer, mate, rival, advance };
}
for (const gap of [-10, 4, 16, 22]) {
  const { pacer, captain, advance } = move(gap);
  advance(2);
  assert(pacer.pulling);
  assert.equal(pacer.chasing, gap < 10);
  assert(!captain.chasing);
}
// A teammate makes contact after a chase has already started.
const { pacer, mate, rival, advance } = move(-10);
advance(2);
assert(pacer.chasing);
mate.s = rival.s + 3;
mate.attackUntil = 0;
advance(0.1);
assert(!pacer.chasing);
assert.equal(pacer.markId, -1);
// If the rival moves clear again the pacer needs time to respond.
mate.s = pacer.s - 5;
advance(0.1);
assert(!pacer.chasing);
advance(2);
assert(pacer.chasing);
// On the final climb, protecting the captain takes priority.
const final = move(22, 56000);
final.advance(2);
assert(final.pacer.chasing);
console.log("Team coverage, fresh reaction delay and final-climb chase passed");
