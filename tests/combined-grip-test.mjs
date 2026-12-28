import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import { rideLine, brakeLimit, cornerBrake, steerBike } from "../handling.js";
global.fetch = fetchAsset;
const { race, roadGrip, rollBend, direction, angle } =
  await import("../race.js");
const { chaseHeading, chaseAim } = await import("../tracking-camera.js");

function turn(grip, load, steer) {
  const rider = { v: 10, x: 0, bank: 0, crossSpeed: 0 },
    contact = {};
  const dt = 1 / 60;
  rideLine(rider, steer, dt, -2, 2, grip, load, 0, dt, contact);
  const brake = cornerBrake(brakeLimit(grip), grip, contact.sideLoad);
  assert(Math.hypot(brake, contact.sideLoad) <= 7.8 * grip * grip + 1e-8);
  return { brake, bank: rider.bank, load: contact.sideLoad };
}
for (const weather of [0, 1, 2]) {
  const grip = roadGrip(weather),
    tyre = 7.8 * grip * grip;
  for (const sign of [-1, 1]) {
    const load = sign * tyre * 0.55;
    const entering = turn(grip, load, -sign),
      holding = turn(grip, load, 0),
      exiting = turn(grip, load, sign);
    assert(entering.brake < holding.brake && holding.brake < exiting.brake);
    assert(sign * entering.bank > 0 && sign * exiting.bank < 0);
    assert.equal(turn(grip, sign * tyre, -sign).bank, 0);
  }
}
let lag = 0,
  error = 0,
  priorError = 0;
for (const weather of [0, 1, 2])
  for (const hz of [8, 30, 60, 144]) {
    const run = (steer) => {
      const r = race(),
        p = r.p;
      r.group.splice(1);
      Object.assign(p, { s: 28205, x: 0, v: 12 });
      r.weather = weather;
      r.brake = 1;
      let brake = 0,
        yaw = null,
        peak = 0,
        counter = 0;
      for (let i = 0; i < 2 * hz; i++) {
        r.steer = i < hz * 0.5 ? steer : i < hz ? -steer : 0;
        r.tick(1 / hz);
        if (i === Math.floor(hz * 0.25)) brake = r.braking;
        peak = Math.max(peak, -steer * p.bank);
        counter = Math.max(counter, steer * p.bank);
        const wanted = direction(p.s);
        yaw = chaseHeading(yaw, wanted, 1 / hz);
        lag = Math.max(lag, Math.abs(angle(yaw - wanted)));
        const lean = Math.atan(
          (rollBend(p.s, p.x, p.v, p.id) * p.v * p.v) / 9.81,
        );
        for (const back of [3.27, 3.86]) {
          const x = 0.54 * Math.sin(lean + p.bank);
          error = Math.max(
            error,
            Math.abs(x - back * Math.tan(chaseAim(lean, p.bank, back))),
          );
          priorError = Math.max(
            priorError,
            Math.abs(x - back * Math.tan((lean * 0.54) / back)),
          );
        }
      }
      if (steer) assert(peak > 0.08 && counter > 0.06);
      return brake;
    };
    const straight = run(0),
      left = run(-1),
      right = run(1);
    assert(straight > left && straight > right);
    if (hz === 60) console.log({ weather, straight, left, right });
  }
for (let yaw = null, s = 0; s < 65000; s += 0.5) {
  const wanted = direction(s);
  yaw = chaseHeading(yaw, wanted, 1 / 30);
  lag = Math.max(lag, Math.abs(angle(yaw - wanted)));
}
console.log({ lag, priorError, error });
assert(lag <= 0.0240001);
assert(error < 0.001 && priorError > 0.06);

// At the steering limit, a crosswind consumes grip on one side and
// contributes to the turn on the other. Mirror the test in both directions.
for (const weather of [0, 1, 2]) {
  const grip = roadGrip(weather);
  const tyre = 7.8 * grip * grip;
  for (const sign of [-1, 1]) {
    for (const wind of [-0.4, 0, 0.4]) {
      const rider = { x: 0, v: 16, bank: 0, crossSpeed: -5 * sign };
      const contact = {};
      const dt = 1 / 120;
      const brake = tyre * 0.65;
      steerBike(rider, sign, dt, -3, 3, grip, 0, wind, brake, dt, contact);
      assert(Math.abs(Math.hypot(contact.sideLoad, 0.8 * brake) - tyre) < 1e-8);
      assert(rider.bank * sign < 0);
    }
  }
}

// Release the lever while reversing a lane change. A checkpoint keeps
// the lever but deliberately omits the previous tick's HUD deceleration.
for (const direct of [false, true]) {
  for (const weather of [0, 1, 2]) {
    for (const hz of [8, 30, 60, 144]) {
      const live = race();
      // Keep the line assist below its full-pressure steering plateau.
      const input = direct ? 1 : 0.8;
      Object.assign(live, { direct, weather, brake: input, power: 0 });
      Object.assign(live.p, { s: 28205, x: 0, v: 15 });
      for (let i = 0; i < 30; i++) live.tick(1 / 60);
      assert(live.braking > 2);
      live.p.crossSpeed = -2;
      const saved = live.checkpoint();
      const resumed = race(JSON.parse(saved));
      const held = race(JSON.parse(saved));
      for (const sim of [resumed, live, held]) {
        sim.brake = sim === held ? input : 0;
        sim.steer = 1;
        sim.tick(1 / hz);
      }
      for (const key of ["x", "v", "crossSpeed", "bank", "lever"])
        assert.equal(resumed.p[key], live.p[key]);
      assert(resumed.p.crossSpeed > held.p.crossSpeed);
      assert(resumed.braking < held.braking);
    }
  }
}

// Hold speed, curvature and lever pressure constant to isolate the
// steering solver. One long frame must spend the same grip as 15 short
// ones, including a partial release and the end of a lateral correction.
let largest = 0;
for (const grip of [1, roadGrip(1), roadGrip(2)]) {
  for (const direct of [true, false]) {
    for (const sign of [-1, 1]) {
      function brakingOver(steps) {
        const dt = 0.125 / steps;
        const brake = brakeLimit(grip);
        const rider = {
          x: 0, v: 18, bank: 0, crossSpeed: sign * (direct ? -1.2 : 0.05),
        };
        const contact = {};
        let sum = 0;
        for (let i = 0; i < steps; i++) {
          const held = Math.max(0, Math.min(dt, 0.075 - i * dt));
          rider.x = direct
            ? steerBike(rider, sign, held, -3, 3, grip, sign * 0.015,
                sign * 0.2, brake, dt, contact)
            : rideLine(rider, 0, 0, -3, 3, grip, -sign * 4.86 * grip * grip, brake, dt, contact);
          assert(contact.brakeGrip >= 0 && contact.brakeGrip <= 1);
          sum += contact.brakeGrip;
        }
        if (steps === 1) {
          const averaged = cornerBrake(brake, grip, contact.sideLoad);
          assert(averaged > brake * sum + 0.001);
        }
        return brake * sum / steps;
      }
      largest = Math.max(largest, Math.abs(brakingOver(1) - brakingOver(15)));
    }
  }
}
assert(largest < 1e-10);
console.log("Largest braking difference at fixed pressure (m/s²)", largest);
