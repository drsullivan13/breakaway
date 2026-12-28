import fs from "node:fs";
import assert from "node:assert/strict";
import { pursuitTracker } from "./pursuit.js";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
function setup() {
  const r = race();
  for (const q of r.group) q.s += 55300;
  const wheel = r.group[9];
  Object.assign(r.p, { s: 56000, v: 4.7, x: 0 });
  Object.assign(wheel, { s: 56003, v: 5.3, x: 0.12 });
  r.time = 8000;
  r.nextMove = 8100;
  r.power = 165;
  r.action("KeyW");
  const track = pursuitTracker();
  return { r, wheel, read: () => track(r, r.bridgeTarget()) };
}
for (const hz of [8, 30, 60, 120]) {
  const { r, wheel, read } = setup();
  let warning, offer, lost;
  for (let i = 0; i < 12 * hz; i++) {
    r.tick(1 / hz);
    const cue = read();
    if (cue?.state === "slipping") {
      warning ??= r.time;
      assert.equal(r.followId, wheel.id);
      assert.equal(r.bridgeTarget(), null);
      assert.equal(cue.bib, 10);
    }
    if (cue?.state === "bridge") {
      offer ??= r.time;
      assert.equal(cue.id, r.bridgeTarget().id);
    }
    if (r.followId === null) lost ??= r.time;
    assert.equal(r.power, 165);
    assert.equal(r.bridgeId, null);
  }
  console.log(hz, warning, offer, lost);
  assert(warning < offer - 3 && offer < lost - 2);
}
{
  const { r, wheel, read } = setup();
  // A short acceleration, then a steady wheel, followed by a real split.
  wheel.s = r.p.s + 6;
  read();
  for (let i = 0; i < 26; i++) {
    r.time += 0.1;
    wheel.s += i < 2 ? 0.09 : 0;
    assert.equal(read(), null);
  }
  for (let i = 0; i < 100; i++) assert.equal(read(), null);
  for (let i = 0; i < 15; i++) {
    r.time += 0.1;
    wheel.s += 0.1;
    read();
  }
  assert.equal(read().state, "slipping");
  r.rear = true;
  assert.equal(read(), null);
  r.rear = false;
  assert.equal(read(), null);
  wheel.s = r.p.s + 10.1;
  for (let i = 0; i < 15; i++) {
    r.time += 0.1;
    wheel.s += 0.1;
    read();
  }
  assert.equal(read().state, "bridge");
  wheel.attacking = true;
  assert.equal(read().state, "attack");
  wheel.attacking = false;
  assert.equal(read(), null);
  wheel.finish = 1;
  assert.equal(read(), null);
}
{
  const { r, read } = setup();
  let saw = false;
  for (let i = 0; i < 150; i++) {
    r.tick(0.05);
    if (read()?.state === "slipping") {
      saw = true;
      r.power = 520;
    }
  }
  assert(saw);
  assert.equal(r.followId, 9);
  assert.equal(read(), null);
  assert.equal(r.stats.efforts, 0);
}
console.log("Gap warning, intervention, pause and priorities passed");
