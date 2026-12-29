import assert from "node:assert/strict";
import "../../tools/node-stage.mjs";
import { wheelRadius } from "../../src/sim/gearing.js";

const { race } = await import("../../src/race.js");
const { coastFinisher } = await import("../../src/stage/finish-road.js");
const stage = race();
const rival = stage.group[8];
stage.group.splice(0, stage.group.length, stage.p, rival);
stage.time = 9000;
Object.assign(stage.p, { s: 64987, v: 5, x: -1 });
Object.assign(rival, { s: 64998.65, v: 6, x: 1 });
stage.tick(0.1);
assert.ok(rival.finish && rival.finishSpeed > 5);
assert.equal(rival.s, 65000);
assert.equal(rival.v, 0);
const result = structuredClone(rival);
const t = rival.finish;
const bike = coastFinisher(rival, t);
assert.equal(bike.s, rival.finishStation);
assert.equal(bike.coastHeading, rival.finishHeading);
const spin = bike.wheelAngle;
for (let i = 1; i <= 60; i++) {
  const last = bike.s;
  assert.equal(coastFinisher(rival, t + i / 60), bike);
  assert.ok(bike.s > last);
}
assert.ok(bike.s > 65004 && bike.coastBend < 0);
assert.equal(bike.rpm, 0);
assert.ok(Math.abs(Math.sin(spin + bike.travel / wheelRadius) - Math.sin(bike.wheelAngle)) < 1e-9);
const single = coastFinisher({ ...rival }, t + 1);
assert.equal(single.s, bike.s);
assert.equal(single.v, bike.v);
assert.ok(coastFinisher({ ...rival, x: -1 }, t + 1).s < bike.s);
assert.equal(coastFinisher(rival, t + 7), null);
assert.equal(coastFinisher(rival, t).s, rival.finishStation);
assert.equal(coastFinisher({ finish: t }, t + 1), null);
assert.deepEqual(rival, result);
console.log("Finish rollout preserves classification, lane geometry and wheel travel");
