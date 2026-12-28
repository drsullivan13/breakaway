import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { steerBike } from "../handling.js";
import { raceNotice } from "../team-support.js";

global.fetch = fetchAsset;
const { race, shoulder } = await import("../race.js");
const s = 14610; // straight with a constant shoulder
const edge = Math.min(2.68, shoulder(s) - 0.61);

function approach(side, weather, drift) {
  const sim = race();
  sim.group.splice(0, sim.group.length, sim.p);
  Object.assign(sim, { direct: true, weather });
  Object.assign(sim.p, { s, x: side * (edge - 0.02), v: 12, crossSpeed: side * drift });
  return sim;
}

for (const side of [-1, 1]) {
  // A neighbouring rider constrains the line without taking away energy
  // as verge contact. A graze removes exactly the sideways component.
  const contact = {};
  for (const bound of [edge, 1]) {
    const bike = { v: 12, x: side * (bound - 0.01), bank: 0, crossSpeed: side * 0.3 };
    steerBike(bike, 0, 0, -bound, bound, 1, 0, 0, 0, 0.1, contact, edge);
    assert.equal(contact.edgeSpeed, bound === edge ? side * 0.3 : 0);
    assert.equal(contact.edgeLoss, bound === edge ? 0.09 : 0);
    assert.equal(Math.abs(bike.crossSpeed), 0);
  }

  for (const weather of [0, 1, 2]) {
    const speeds = [];
    for (const hz of [8, 12, 30, 60, 120]) {
      const dt = 1 / hz;
      const sim = approach(side, weather, 0.3);
      for (let i = 0; i < hz / 2; i++) {
        sim.tick(dt);
        assert.equal(sim.braking, 0);
        assert.equal(sim.vergeSide, 0);
        assert(Math.abs(sim.p.x) <= edge);
      }
      speeds.push(sim.p.v);
      assert(sim.p.v > 11.5 && sim.p.watts > 300);
      assert(Math.abs(sim.vergeImpulse - side * 0.3) < 0.01);
      assert(raceNotice(sim, {}).endsWith(side > 0 ? "left" : "right"));
      sim.steer = -side;
      for (let i = 0; i < hz / 2; i++) sim.tick(dt);
      assert.equal(sim.vergeImpulse, 0);
      assert(sim.p.x * side < edge - 0.1);

      // Both an abrupt strike and repeated pressure trigger the stop.
      for (const drift of [2, 0]) {
        const hit = approach(side, weather, drift);
        if (!drift) hit.steer = side;
        for (let i = 0; i < hz * 2 && !hit.vergeSide; i++) hit.tick(dt);
        assert.equal(hit.vergeSide, side);
        assert(hit.braking > 0);
      }
    }
    assert(Math.max(...speeds) - Math.min(...speeds) < 0.01);
  }
}

const sim = approach(1, 0, 0.6);
sim.tick(0.1);
const save = JSON.parse(sim.checkpoint());
const restored = race(save);
assert(restored.vergeImpulse > 0.5);
assert.equal(restored.vergeImpulse, sim.vergeImpulse);
delete save.inventory.vergeImpulse;
assert.equal(race(save).vergeImpulse, 0);

// A light inward drag cannot bypass a missed hairpin. Once stopped,
// actually steering back into the road must release the rider again.
const wide = approach(-1, 0, 0);
Object.assign(wide.p, { s: 16723, x: -2.1, v: 16 });
wide.pointerSteer = wide.steer = 0.01;
for (let i = 0; i < 60 && !wide.vergeSide; i++) wide.tick(1 / 60);
assert.equal(wide.vergeSide, -1);
wide.pointerSteer = wide.steer = 0;
for (let i = 0; i < 360; i++) wide.tick(1 / 60);
assert.equal(wide.p.v, 0);
wide.pointerSteer = wide.steer = 1;
for (let i = 0; i < 60; i++) wide.tick(1 / 60);
assert.equal(wide.vergeSide, 0);
assert(wide.p.v > 1);
console.log("Verge grazes, sustained contact, traffic, saves and recovery passed");
