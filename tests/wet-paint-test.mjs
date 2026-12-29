import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { ringCentre, wetPaintScale } from "../road-markings.js";

const near = (a, b) => assert(Math.abs(a - b) < 1e-8, a + " vs " + b);
for (const style of [0, 1, 2]) {
  const marks = Uint8Array.of(style);
  const at = (m, x = 0, s = 0) => wetPaintScale(marks, s, m, x, 12, 0, 0);
  near(at(0), 0.91);
  near(at(0, 0.06), 0.955);
  near(at(0, -0.09), 1);
  near(at(0, 0, ringCentre), 1);
  near(at(13 / 3), style ? 0.91 : 1);
  near(at(1.5), style === 2 ? 0.91 : 0.955);
  // Integrate a complete marking cycle with different frame boundaries.
  for (const steps of [5, 11, 60, 120]) {
    let mean = 0;
    for (let i = 0; i < steps; i++)
      mean += wetPaintScale(marks, 0, 13 * i / steps, 0, 26, 0, 0.5 / steps) / steps;
    near(mean, 1 - 0.09 * [3 / 13, 9 / 13, 1][style]);
  }
}

global.fetch = fetchAsset;
const { race } = await import("../race.js");
function ride(weather, s, x, brake, steer = 0) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim, { weather, direct: true, power: 0, brake, steer });
  Object.assign(sim.p, { s, x, v: 14, lever: brake, watts: 0 });
  sim.tick(1 / 120);
  return { braking: sim.braking, load: sim.p.steerLoad };
}
for (const weather of [0, 1, 2]) {
  const stripe = ride(weather, 25585, 0, 1);
  const asphalt = ride(weather, 25585, 0.45, 1);
  const gap = ride(weather, 25577, 0, 1);
  near(stripe.braking / asphalt.braking, weather === 1 ? 0.91 : 1);
  near(gap.braking, ride(weather, 25577, 0.45, 1).braking);
  assert.equal(ride(weather, 25585, 0, 0).braking, 0);
  const turn = ride(weather, 25585, 0, 0, 1);
  const off = ride(weather, 25585, 0.45, 0, 1);
  // The two lanes also have slightly different radii.
  assert(Math.abs(turn.load / off.load - (weather === 1 ? 0.91 ** 2 : 1)) < 0.001);
  console.log({ weather, stripe, asphalt, gap });
}

// A straight brake squeeze reaches the dash boundary partway through
// one long frame. Pressure rises while the front wheel leaves the paint.
function squeeze(steps) {
  const sim = race();
  sim.group.splice(1);
  Object.assign(sim, { weather: 1, direct: true, power: 0, brake: 1 });
  Object.assign(sim.p, { s: 25585, x: 0, v: 16, watts: 0 });
  let mean = 0;
  for (let i = 0; i < steps; i++) {
    sim.tick(0.125 / steps);
    mean += sim.braking / steps;
  }
  return mean;
}
assert(Math.abs(squeeze(1) - squeeze(15)) < 0.005);
