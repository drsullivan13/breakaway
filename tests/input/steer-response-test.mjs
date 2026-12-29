import { physicsSteps } from "../../src/input/race-clock.js";
import { raceInputs } from "../../src/input/race-controls.js";
import { steerBike } from "../../src/sim/handling.js";
import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
const { race, roadDistance, roadGrip } = await import("../../src/race.js");
const { riderHeading } = await import("../../src/render/camera/tracking-camera.js");
function solo(v = 7, s = 14400) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim.p, { v, s, x: 0 });
  return sim;
}
function move(hz, hold, v = 7, s = 14400, direction = 1) {
  const sim = solo(v, s);
  sim.steer = direction;
  for (let i = 0; i < Math.max(1, Math.round(hold * hz)); i++) sim.tick(1 / hz);
  const end = sim.p.x;
  sim.steer = 0;
  for (let i = 0; i < hz * 2; i++) sim.tick(1 / hz);
  return {
    displacement: direction * sim.p.x,
    drift: direction * (sim.p.x - end),
    remaining: sim.p.crossSpeed,
  };
}
const rates = [8, 10, 20, 30, 60, 90, 120, 144];
const data = rates.map((hz) => ({
  hz,
  tap: move(hz, 0).displacement,
  ...move(hz, 1),
  fastDrift: move(hz, 1, 16, 16615).drift,
}));
console.table(data);
const stopped = solo();
stopped.steer = 1;
for (let i = 0; i < 30; i++) stopped.tick(1 / 60);
stopped.brake = true;
for (let i = 0; i < 180; i++) stopped.tick(1 / 60);
console.log("Stopped", stopped.p.v, stopped.p.x, stopped.p.crossSpeed);
assert.equal(stopped.p.v, 0);
assert.equal(stopped.p.crossSpeed, 0);
const park = stopped.p.x;
for (let i = 0; i < 60; i++) stopped.tick(1 / 60);
assert.equal(stopped.p.x, park);
for (const row of data) {
  assert(row.tap > 0.08 && row.tap < 0.09);
  assert(Math.abs(row.tap - data[0].tap) < 0.001);
  assert(row.drift > 0 && row.drift < 0.35);
  assert(row.fastDrift > 0 && row.fastDrift < 0.28);
  assert.equal(row.remaining, 0);
  const left = move(row.hz, 0, 7, 14400, -1);
  assert(Math.abs(left.displacement - row.tap) < 0.001);
}
for (const hz of rates) {
  const sim = solo();
  sim.steer = 1;
  let peak = 0,
    counter = 0;
  for (let i = 0; i < 3 * hz; i++) {
    if (i === Math.round(0.5 * hz)) sim.steer = -1;
    if (i === hz) sim.steer = 0;
    sim.tick(1 / hz);
    assert(Math.abs(sim.p.bankRate) < 1.4);
    assert(Math.abs(sim.p.bank) <= 0.151);
    if (i < hz * 0.5) peak = Math.min(peak, sim.p.bank);
    else counter = Math.max(counter, sim.p.bank);
  }
  assert(peak < -0.1 && counter > 0.08);
  assert(Math.abs(sim.p.bank) < 0.0001);
  assert.equal(sim.p.crossSpeed, 0);
}
const double = solo();
for (let i = 0; i < 90; i++) {
  double.steer = Number(i === 0 || i === 6);
  if (double.steer) double.action("ArrowRight");
  double.tick(1 / 60);
}
assert(double.p.x > 0.17 && double.p.x < 0.3);
console.log(
  "Stops, mirrored taps, reversals, lean recovery and repeated presses passed",
);

// On a straight road, steering harder should increase both lateral
// displacement and speed, even after a sustained drag reaches equilibrium.
function drag(steer, hz, grip = 1, brake = 0) {
  const bike = { v: 14, x: 0, bank: 0, crossSpeed: 0 };
  const contact = {};
  const dt = 1 / hz;
  for (let i = 0; i < 3 * hz; i++) {
    bike.x = steerBike(
      bike, steer, dt, -10, 10, grip, 0, 0, brake, dt, contact,
    );
    assert(Math.hypot(contact.sideLoad, brake * 0.8) <= 7.8 * grip * grip + 1e-8);
  }
  return bike;
}
for (const hz of [24, 60, 120]) {
  let previous = drag(0, hz);
  assert.equal(previous.x, 0);
  for (const amount of [0.1, 0.25, 0.5, 0.75, 1]) {
    const right = drag(amount, hz);
    const left = drag(-amount, hz);
    assert.equal(right.x, -left.x);
    assert(right.x > previous.x && right.crossSpeed > previous.crossSpeed);
    assert(drag(amount, hz, 0.65, 3).x < right.x);
    previous = right;
  }
}
console.log("Progressive steering and reduced grip passed");

// The survey is nearly straight for 50 m from station 14610. Begin a
// diagonal move, release the bars, then change speed without steering.
for (const hz of [12, 24, 48, 60, 120]) {
  for (const side of [-1, 1]) {
    for (const braking of [false, true]) {
      const start = 14610;
      const sim = solo(braking ? 12 : 4, start);
      sim.direct = true;
      sim.power = 720;
      sim.brake = Number(braking);
      const bike = sim.p;
      const ratio = side * 0.1;
      bike.crossSpeed = ratio * bike.v;
      const heading = -Math.asin(ratio);
      for (let i = 0; i < hz * 2.5 && bike.v; i++) {
        sim.tick(1 / hz);
        const along = roadDistance(bike.s) - roadDistance(start);
        assert(Math.abs(bike.x + along * Math.tan(heading)) < 0.001);
        if (bike.v >= 3)
          assert(Math.abs(riderHeading(bike) - heading) < 0.0001);
      }
      if (braking) {
        assert.equal(bike.v, 0);
        assert.equal(Math.abs(bike.crossSpeed), 0);
        assert(Math.abs(bike.x - side * 1.22) < 0.01);
      } else assert(bike.v > 6);
    }
  }
}
console.log("Manual braking and acceleration preserve heading on the straight");

// A rider starting just ahead leaves too little space to complete the
// diagonal at full speed. Preserve its direction right up to the wheel.
for (const side of [-1, 1]) {
  const sim = race();
  sim.direct = true;
  const bike = sim.p, ahead = sim.group[1], start = 14610;
  sim.group.splice(0, sim.group.length, ahead, bike);
  Object.assign(bike, { s: start, x: 0, v: 12, crossSpeed: side * 1.2 });
  Object.assign(ahead, { s: start + 2.1, x: 0, v: 0 });
  sim.tick(0.05);
  const along = roadDistance(bike.s) - roadDistance(start);
  assert(ahead.s - bike.s >= 2.05 && bike.v < 2 && along > 0);
  assert(Math.abs(bike.x / along - side * 0.1 / Math.sqrt(0.99)) < 0.001);
}

// Holding the bars into a neighbour on a straight should not bank the
// bike into their shoulders, spend braking grip or interrupt a pedal stroke.
for (const hz of [8, 24, 60, 120]) {
  for (const sign of [-1, 1]) {
    const sim = race();
    sim.direct = true;
    sim.power = 380;
    sim.steer = sign;
    const p = sim.p, q = sim.group[9];
    sim.group.splice(0, sim.group.length, q, p);
    Object.assign(p, { s: 14610, x: 0, v: 10, watts: 380 });
    Object.assign(q, { s: 14610.4, x: sign * 0.66, v: 10 });
    for (let i = 0; i < hz; i++) {
      sim.tick(1 / hz);
      assert(Math.abs(p.x - q.x) >= 0.659);
      assert(Math.abs(p.bank) < 0.001 && Math.abs(p.steerLoad) < 0.001);
      assert.equal(p.watts, 380);
      assert.equal(sim.braking, 0);
    }
    sim.steer = -sign;
    for (let i = 0; i < hz / 4; i++) sim.tick(1 / hz);
    assert(p.x * sign < -0.08);

    // A real bend still requires steering when side by side. A partial
    // input must be allowed to run wide, with no extra force from the cap.
    for (const amount of [0, 0.25, 1]) {
      const rider = { v: 10, x: 0, bank: 0, crossSpeed: 0 };
      const contact = {};
      const dt = 1 / hz;
      for (let i = 0; i < hz; i++)
        rider.x = steerBike(rider, sign * amount, dt,
          sign < 0 ? 0 : -3, sign > 0 ? 0 : 3, 1, -sign * 0.03, 0, 0, dt, contact, 3);
      if (amount === 1) {
        assert(Math.abs(rider.x) < 1e-9);
        assert(Math.abs(contact.sideLoad + 3 * sign) < 1e-8);
      } else assert(rider.x * sign < -0.15);
    }
  }
}
console.log("Side-by-side power, steering clearance and corner load passed");

// Move a metre toward a parallel rider. Check the whole approach,
// including the last step where a hard clamp used to snap heading to zero.
for (const weather of [0, 1, 2]) {
  const samples = [];
  for (const hz of [8, 24, 60, 120, 144]) {
    for (const sign of [-1, 1]) {
      const sim = race();
      const p = sim.p, q = sim.group[9];
      sim.group.splice(0, sim.group.length, q, p);
      Object.assign(sim, { direct: true, weather, steer: sign, power: 380 });
      Object.assign(p, { s: 14610, x: 0, v: 10, watts: 380 });
      Object.assign(q, { s: 14610.4, x: sign * 1.65, v: 10 });
      for (let i = 1; i <= 2.5 * hz; i++) {
        const previous = sign * p.crossSpeed;
        sim.tick(1 / hz);
        const speed = sign * p.crossSpeed;
        assert(speed >= 0);
        assert((previous - speed) * hz <= 4.5 * roadGrip(weather) ** 2 + 0.01);
        assert(sign * (q.x - p.x) >= 0.66 - 1e-8);
        assert.equal(sim.braking, 0);
        assert.equal(p.watts, 380);
        if (i === hz) samples.push(sign * p.x);
      }
      assert(Math.abs(sign * p.x - 0.99) < 0.001);
      assert(Math.abs(p.crossSpeed) < 0.001);
      sim.steer = -sign;
      sim.tick(1 / hz);
      assert(p.crossSpeed * sign < 0, "countersteering must respond immediately");
    }
  }
  const spread = Math.max(...samples) - Math.min(...samples);
  console.log("Side-by-side approach at one second", { weather, spread });
  assert(spread < 0.005);
}

// A rider cuts in with just 8 cm of spare room. The fallback may
// arrest sideways motion at the boundary, but must not register a verge
// hit, take over steering, or charge a second braking force.
for (const hz of [8, 30, 60, 144]) {
  for (const sign of [-1, 1]) {
    const bike = { x: 0, v: 12, bank: 0, crossSpeed: 1.6 * sign };
    const contact = {};
    for (let i = 0; i < hz / 2; i++) {
      const before = bike.x;
      bike.x = steerBike(bike, 0, 0, sign < 0 ? -0.08 : -3, sign > 0 ? 0.08 : 3,
        1, 0, 0, 3, 1 / hz, contact, 3);
      assert(sign * (bike.x - before) >= 0 && sign * bike.x <= 0.08);
      assert.equal(contact.edgeLoss, 0);
      assert.equal(contact.edgeSpeed, 0);
      assert.equal(contact.brakeGrip, 1);
      assert.equal(bike.steerLoad, 0);
    }
    assert.equal(sign * bike.x, 0.08);
    assert.equal(Math.abs(bike.crossSpeed), 0);
  }
}

// A key released before the next frame still reaches the first physics
// step. In direct control the remaining steps must match a lifted thumb.
for (const hz of [12, 30, 48, 60, 120, 144]) {
  for (const side of [-1, 1]) {
    for (const frames of [0, 1, 3]) {
      const button = solo(12, 14610), drag = solo(12, 14610);
      button.direct = drag.direct = true;
      const keys = raceInputs(), touch = raceInputs();
      const source = side > 0 ? "KeyD" : "KeyA";
      const code = side > 0 ? "ArrowRight" : "ArrowLeft";
      keys.press(source, code);
      button.action(code);
      for (let i = 0; i < hz / 2; i++) {
        if (i === frames) keys.release(source);
        drag.pointerSteer = i < frames ? side : null;
        const pulse = !frames && !i ? { steer: side } : null;
        touch.firstStep(drag, 1 / hz, 0, pulse);
        keys.firstStep(button, 1 / hz, 0);
        for (const k of ["x", "v", "crossSpeed", "steerLoad", "bank", "bankRate"])
          assert.equal(button.p[k], drag.p[k], k + " at " + hz + " Hz");
        if (!i) assert(side * button.p.crossSpeed > 0);
      }
    }
  }
}
console.log("Direct key release and thumb lift match, including between-frame taps");

// With no obstacles or road curvature the lateral speed obeys
// dv/dt = drive - damping * v while held, then stays constant.
// Compare a quarter-second correction and 750 ms coast to that solution.
let maxSpeedError = 0, maxLineError = 0;
for (const hz of [8, 24, 48, 60, 72, 120, 144, 240]) {
  const dt = 1 / hz;
  for (const v of [6, 12, 22]) {
    for (const steer of [0.15, 0.35, 0.7, 1]) {
      const bike = { x: 0, v, bank: 0, crossSpeed: 0 };
      const contact = {};
      const damping = 2.5 * Math.sqrt(steer);
      const terminal = 4.5 * steer / damping;
      const speed = terminal * (1 - Math.exp(-damping * 0.25));
      const line = 0.25 * terminal - speed / damping + 0.75 * speed;
      for (let i = 0; i < hz; i++) {
        const held = i < hz / 4;
        bike.x = steerBike(bike, held ? steer : 0, held ? dt : 0,
          -5, 5, 1, 0, 0, 0, dt, contact, 5);
      }
      maxSpeedError = Math.max(maxSpeedError, Math.abs(bike.crossSpeed - speed));
      maxLineError = Math.max(maxLineError, Math.abs(bike.x - line));
    }
  }
}
assert(maxSpeedError < 0.00003 && maxLineError < 0.00001);
console.log("Manual correction and coast", { maxSpeedError, maxLineError });

// The same 60 ms correction may straddle several frames or occur
// entirely inside one. Use the real frame subdivision and input path.
function timedRun(hz, events, analog, brake) {
  const r = solo(12, 14610);
  r.direct = true;
  const keys = raceInputs();
  let index = 0;
  for (let frame = 1; frame <= hz; frame++) {
    const now = frame * 1000 / hz;
    while (index < events.length && events[index][0] <= now) {
      const [time, value] = events[index++];
      if (analog) {
        keys.timing.change(value, time);
        r.pointerSteer = value || null;
      } else if (value) {
        keys.press("key", value < 0 ? "ArrowLeft" : "ArrowRight", time);
      } else keys.release("key", time);
    }
    const steps = physicsSteps(1 / hz, 1), step = 1 / hz / steps;
    keys.firstStep(r, step, brake, null, false, now, 1 / hz);
    for (let i = 1; i < steps; i++) r.tick(step);
    r.steerTiming = null;
  }
  assert.equal(r.steer, 0);
  return r.p;
}
const tap = [[23, 1], [83, 0]];
const reverse = [...tap, [89, -1], [121, 0]];
const thumb = [[17, -0.35], [52, -0.87], [90, 0.6], [112, 0]];
for (const [events, analog, brake] of [[tap, false, 0], [reverse, false, 0], [thumb, true, 0.3]]) {
  const reference = timedRun(240, events, analog, brake);
  let spread = 0;
  for (const hz of [8, 10, 24, 30, 48, 60, 90, 120, 144]) {
    const p = timedRun(hz, events, analog, brake);
    spread = Math.max(spread, Math.abs(p.x - reference.x));
    if (!analog) assert.equal(p.x, timedRun(hz, events, true, brake).x);
  }
  console.log("Timed steering", { x: reference.x, spread });
  assert(spread < 0.001);
}

// With the bars released the bike follows a straight chord while the
// road bends away. Its distance from the centre of a circular bend
// and the derivative of that distance give an independent reference.
for (const side of [-1, 1]) {
  const radius = 18, v = 22, initial = -0.19 * v, dt = 1 / 60;
  const bike = { v, bank: 0, x: 0, crossSpeed: side * initial };
  const contact = {};
  for (let i = 1; i <= 27; i++) {
    const midRadius = radius + side * (bike.x + 0.5 * dt * bike.crossSpeed);
    bike.x = steerBike(bike, 0, 0, -5, 5, 1, side / midRadius, 0, 0, dt, contact);
    const t = i * dt;
    const distance = Math.sqrt(radius ** 2 + 2 * radius * initial * t + (v * t) ** 2);
    const across = (initial * radius + t * v * v) / distance;
    assert(Math.abs(side * bike.x - (distance - radius)) < 0.0002);
    assert(Math.abs(side * bike.crossSpeed - across) < 0.001);
  }
}
