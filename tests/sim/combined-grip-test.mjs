import { raceInputs } from "../../src/input/race-controls.js";
import { physicsSteps } from "../../src/input/race-clock.js";
import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { advanceLever, rideLine, brakeLimit, cornerBrake, steerBike } from "../../src/sim/handling.js";
const { race, roadGrip, rollBend, direction, angle } =
  await import("../../src/race.js");
const { chaseHeading, chaseAim } = await import("../../src/render/camera/tracking-camera.js");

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
      const follow = chaseHeading();
      let brake = 0,
        peak = 0,
        counter = 0;
      for (let i = 0; i < 2 * hz; i++) {
        r.steer = i < hz * 0.5 ? steer : i < hz ? -steer : 0;
        r.tick(1 / hz);
        if (i === Math.floor(hz * 0.25)) brake = r.braking;
        peak = Math.max(peak, -steer * p.bank);
        counter = Math.max(counter, steer * p.bank);
        const wanted = direction(p.s);
        const yaw = follow(wanted, 1 / hz);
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
const followRoad = chaseHeading();
for (let s = 0; s < 65000; s += 0.5) {
  const wanted = direction(s);
  const yaw = followRoad(wanted, 1 / 30);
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

// Reverse against lateral momentum for only the first 71 ms of a
// 125 ms frame. Braking after release of the bars has full wind-only grip.
const ramp = {};
let errorRamp = 0;
for (const grip of [1, roadGrip(1), roadGrip(2)]) {
  for (const sign of [-1, 1]) {
    for (const [initial, input] of [[1, 0], [0, 1], [0.7, 0.2], [0.25, 0.8], [1, 1]]) {
      function correction(steps) {
        const rider = { x: 0, v: 16, bank: 0, crossSpeed: -3 * sign, lever: initial };
        const contact = {};
        const dt = 0.125 / steps;
        let average = 0;
        for (let i = 0; i < steps; i++) {
          const held = Math.max(0, Math.min(dt, 0.071 - i * dt));
          const pressure = advanceLever(rider, input, dt, ramp);
          const demand = pressure * brakeLimit(grip);
          rider.x = steerBike(rider, sign, held, -4, 4, grip, -0.002 * sign,
            0.17 * sign, demand, dt, contact, 4, ramp);
          average += demand * contact.brakeGrip / steps;
        }
        return { average, ...rider };
      }
      const coarse = correction(1), fine = correction(15);
      for (const key of Object.keys(fine))
        errorRamp = Math.max(errorRamp, Math.abs(coarse[key] - fine[key]));
    }
  }
}
console.log("Peak difference during changing brake pressure", errorRamp);
assert(errorRamp < 1e-8);

// Check the race wiring too. Unlike the isolated solver, the race also
// updates wheel speed, grade and curvature between short frames.
for (const weather of [0, 1, 2]) {
  for (const brake of [0, 1]) {
    function reverse(hz) {
      const sim = race();
      sim.group.splice(1);
      Object.assign(sim, { weather, direct: true, brake, steer: 1, power: 0 });
      Object.assign(sim.p, { s: 28205, x: 0, v: 16, crossSpeed: -3, lever: 1 - brake });
      let deceleration = 0;
      for (let i = 0; i < hz / 8; i++) {
        sim.tick(1 / hz);
        deceleration += sim.braking * 8 / hz;
      }
      return { deceleration, x: sim.p.x, v: sim.p.v };
    }
    const coarse = reverse(8), fine = reverse(120);
    assert(fine.deceleration > 0.4);
    assert(Math.abs(coarse.deceleration - fine.deceleration) < 0.001);
    assert(Math.abs(coarse.x - fine.x) < 0.001);
    assert(Math.abs(coarse.v - fine.v) < 0.001);
  }
}

// Replay an entire brake tap within one slow display frame, then
// feather the lever in a turn with overlapping keys and thumb pressure.
function timedRide(hz, weather, controls, turn) {
  const r = race(), keys = raceInputs();
  r.group.splice(1);
  Object.assign(r.p, { s: 14610, v: 12, watts: 0, x: 0 });
  Object.assign(r, { power: 0, direct: true, weather });
  const n = physicsSteps(1 / hz, 1), dt = 1 / hz / n;
  let i = 0, thumb = 0, impulse = 0;
  for (let frame = 1; frame <= hz; frame++) {
    const now = 1000 * frame / hz;
    while (i < controls.length && controls[i][0] <= now) {
      const [time, code, value] = controls[i++];
      if (code === "thumb") keys.thumbBrake(thumb = value, time);
      else if (value) keys.press(code, code, time);
      else keys.release(code, time);
    }
    if (turn && (frame - 1) * 1000 / hz < 12 && now >= 12) keys.press("KeyD", "ArrowRight", 12);
    if (turn && (frame - 1) * 1000 / hz < 105 && now >= 105)
      keys.release("KeyD", 105);
    keys.firstStep(r, dt, thumb, null, false, now, 1 / hz);
    impulse += r.braking * dt;
    for (let j = 1; j < n; j++) {
      r.tick(dt);
      impulse += r.braking * dt;
    }
  }
  assert.equal(r.brake, 0);
  assert.equal(r.p.lever, 0);
  return { impulse, x: r.p.x, s: r.p.s, v: r.p.v };
}
const keyTap = [[23, "Space", 1], [83, "Space", 0]];
const feather = [[14, "thumb", 0.25], [33, "thumb", 0.65], [56, "thumb", 1],
  [72, "thumb", 0.65], [84, "thumb", 0.25], [112, "thumb", 0]];
const mixed = [[14, "KeyX", 1], [33, "thumb", 0.65], [56, "Space", 1],
  [72, "Space", 0], [84, "thumb", 0], [112, "KeyX", 0]];
for (const weather of [0, 1, 2]) {
  for (const turn of [false, true]) {
    const events = turn ? mixed : keyTap;
    const reference = timedRide(240, weather, events, turn);
    let drift = 0;
    for (const hz of [8, 10, 24, 30, 48, 60, 90, 120, 144]) {
      const ride = timedRide(hz, weather, events, turn);
      if (turn) assert.deepEqual(ride, timedRide(hz, weather, feather, turn));
      for (const key of Object.keys(reference))
        drift = Math.max(drift, Math.abs(ride[key] - reference[key]));
    }
    console.log({ weather, turn, impulse: reference.impulse, drift });
    assert(reference.impulse > 0.08 && drift < 0.001);
  }
}

// A correction, countersteer and release while slowing on a straight.
// Sample at eighth-second boundaries to separate integration drift from
// keyboard event timing. Check both the line and its exit velocity.
function brakingSwerve(hz, weather) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim, { direct: true, power: 0, weather });
  Object.assign(sim.p, { v: 15, x: 0, s: 14610, watts: 0 });
  const line = [];
  for (const steer of [1, 1, -1, -1, -1, 1, 0, 0]) {
    sim.brake = line.length < 4 ? 1 : 0;
    sim.steer = steer;
    for (let i = 0; i < hz / 8; i++) sim.tick(1 / hz);
    line.push({ x: sim.p.x, across: sim.p.crossSpeed });
  }
  return line;
}
for (const weather of [0, 1, 2]) {
  const reference = brakingSwerve(960, weather);
  assert(reference[1].across > 0 && reference[4].across < 0);
  for (const hz of [24, 48, 72, 120, 144]) {
    const line = brakingSwerve(hz, weather);
    for (const [i, point] of line.entries()) {
      assert(Math.abs(point.x - reference[i].x) < 0.0001);
      assert(Math.abs(point.across - reference[i].across) < 0.0004);
    }
  }
}
