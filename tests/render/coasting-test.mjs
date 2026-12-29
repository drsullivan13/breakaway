import assert from "node:assert/strict";
import { advanceCranks, balance } from "../../src/render/riders/cycling-motion.js";
import { pedalStroke } from "../../src/render/riders/rider-leg.js";
import { gears, wheelRadius } from "../../src/sim/gearing.js";

const tau = Math.PI * 2;
const near = (a, b) => assert(Math.abs(a - b) < 1e-7, a + " vs " + b);
function coast(phase, rpm, side, hz) {
  const r = { id: 0, phase, rpm, v: 16, watts: 0, drive: 1, gear: 9 };
  const samples = [];
  const freeSpeed = r.v / (wheelRadius * gears[r.gear].ratio);
  let omega = Math.min(freeSpeed, rpm * tau / 60);
  for (let i = 1; i <= hz; i++) {
    const start = r.phase;
    advanceCranks(r, 1 / hz, 0, side * 0.02);
    assert.equal(r.rpm, 0);
    assert((r.phase - start) * hz <= freeSpeed + 1e-8);
    const next = r.coastOmega || 0;
    assert(Math.abs(next - omega) <= 80 / hz + 1e-8);
    omega = next;
    if (i % (hz / 8) === 0) samples.push(r.phase, omega);
  }
  near(omega, 0);
  near(Math.cos(r.phase), side);
  if (side) {
    const b = balance(r, 0, 0, 1, 1, 0, side * 0.44);
    for (const foot of [-1, 1]) {
      const leg = pedalStroke(r.phase, foot, b.lift, b.shift, b.sway, b.kneeOpen, b);
      assert(foot === side ? leg.pitch > 0 : leg.pitch < -0.1);
      near(leg.knee.distanceTo(leg.ankle), 0.439);
      near(leg.knee.distanceTo(leg.hip), 0.449);
    }
  }
  return samples;
}
for (let j = 0; j < 48; j++)
  for (const rpm of [0, 45, 90, 130])
    for (const side of [-1, 0, 1]) {
      const phase = j * tau / 48;
      const reference = coast(phase, rpm, side, 8);
      for (const hz of [24, 48, 120, 144])
        coast(phase, rpm, side, hz).forEach((x, i) => near(x, reference[i]));
    }

// Enter a bend partway through the last pedal stroke, then switch feet
// for a second bend. Reload while the unloaded cranks are still moving.
function switchback(hz) {
  let r = { id: 0, phase: 0.27, v: 12, gear: 10, watts: 0, rpm: 85 };
  const trace = [];
  for (const bend of [0, -1, -1, 1, 1, 1, 1, 1, 1]) {
    for (let i = 0; i < hz / 8; i++) advanceCranks(r, 1 / hz, 0, bend * 0.03);
    if (trace.length === 0) {
      assert(r.coastOmega > 0);
      r = JSON.parse(JSON.stringify(r));
    }
    trace.push(r.phase, r.coastOmega, r.links, r.cassetteAngle);
  }
  near(Math.cos(r.phase), 1);
  r.watts = 320;
  const parked = r.phase;
  for (let i = 0; i < hz / 4; i++) {
    advanceCranks(r, 1 / hz, 0, 0);
    assert(r.phase > parked);
  }
  assert(r.rpm > 0 && !r.coastOmega);
  trace.push(r.phase, r.rpm, r.links, r.cassetteAngle);
  return trace;
}
const reference = switchback(8);
for (const hz of [24, 48, 120, 144])
  switchback(hz).forEach((x, i) => {
    // The chain repeats every two links and the cassette every turn.
    const period = [0, 0, 2, tau][i % 4];
    const diff = x - reference[i];
    near(period ? diff - Math.round(diff / period) * period : diff, 0);
  });
console.log("Coast entry, switchback, freehub speed and outside foot passed at 8–144 Hz");

// A correction with the brakes squeezed should leave the feet planted.
// Once committed, hold the outside pedal down until the bike straightens.
for (const hz of [8, 24, 60, 144]) {
  for (const side of [-1, 1]) {
    const r = {
      id: 0, v: 14, watts: 0, drive: 0, brakeLoad: 1, lever: 1,
      phase: side * Math.PI / 2, gear: 9, steerLoad: side * 4,
    };
    function bank(angle, ticks) {
      r.bank = side * angle;
      const curve = 9.81 * Math.tan(r.bank) / (r.v * r.v);
      for (let i = 0; i < ticks; i++) advanceCranks(r, 1 / hz, 0, curve);
    }
    bank(0.29, hz / 2);
    near(r.phase, side * Math.PI / 2);
    const b = balance(r, 0, 0, 1, 1);
    for (const foot of [-1, 1]) {
      const leg = pedalStroke(r.phase, foot, b.lift, b.shift, b.sway, 0, b);
      assert(leg.shoe.equals(leg.pedal));
      assert(leg.pitch > 0 && leg.quad > 0 && leg.calf > 0);
      near(leg.pitch, side === -foot ? 0.115 : 0.047);
    }
    bank(0.42, hz);
    near(Math.cos(r.phase), side);
    bank(0.26, hz / 2);
    near(Math.cos(r.phase), side);
    r.steerLoad = 0;
    bank(0, hz);
    near(Math.cos(r.phase), 0);
    assert.equal(r.rpm, 0);
  }
}
console.log("Level braking, heel drop, outside foot and exit passed at 8–144 Hz");

// Start mid-reversal, at rest, or already winding forward. Hold the
// same gear to compare the integrated spin-up with its analytic arc.
for (const initial of [-7.5, 0, 6]) {
  for (const hz of [8, 24, 48, 120, 144]) {
    const gear = gears[9];
    const r = {
      id: 0, v: 10 * wheelRadius * gear.ratio, gear: 9, phase: 0,
      coastOmega: initial, watts: 950, rpm: 0, drive: 0, stand: 1, barLoad: 0,
    };
    const pickup = (10 - initial) / 100;
    for (let i = 1; i <= hz / 4; i++) {
      advanceCranks(r, 1 / hz, 0, 0, r.v, undefined, 950, gear);
      const t = i / hz, free = Math.min(t, pickup);
      // At this torque the bar target saturates. The hands and frame
      // should load only for the part of the step after contact.
      near(r.drive, Math.min(1, 4 * t));
      near(r.frameLoad, Math.min(1, 4 * (t - free)));
      near(r.barLoad, 1 - Math.exp(-(t - free) / 0.15));
      if (t <= pickup) {
        const pose = balance(r, 0, 0, 1, t);
        near(pose.rock, 0);
        near(pose.tension, 0);
      }
      near(r.phase, initial * free + 50 * free ** 2 + 10 * (t - free));
      near(r.wheelAngle, 10 * gear.ratio * t % tau);
      near(r.cassetteAngle, r.phase * gear.ratio % tau);
      near(Math.sin(Math.PI * (r.links - r.phase * gear.front / tau)), 0);
      if (t < pickup) {
        near(r.coastOmega, initial + 100 * t);
        assert.equal(r.rpm, 0);
      } else {
        near(r.rpm, 600 / tau);
        near(r.coastOmega, 0);
      }
    }
  }
}

// A near-stop launch already has a foot braced on the leading pedal.
const launch = { id: 0, v: 0.8, gear: 0, phase: 0, watts: 360, rpm: 0 };
advanceCranks(launch, 1 / 120, 0, 0);
near(launch.phase, launch.v / (120 * wheelRadius * gears[0].ratio));
assert(launch.rpm > 0);
