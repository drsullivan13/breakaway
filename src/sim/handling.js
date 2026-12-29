import { maxCrossFraction } from "./bike-fit.js";
import { wetPaintScale } from "../render/road/road-markings.js";
import { brakeBrace, chestRise, stanceWeight, tuckAngle } from "../render/riders/cycling-motion.js";

// Grip is a speed multiplier used by the stage's corner planner.
// Lateral acceleration scales with its square. Reserve room to steer
// while braking, and slow the response near walking speed.
export function steeringLimit(speed, grip, lateralLoad, braking) {
  const available = 7.8 * grip * grip;
  const corner = Math.min(1, Math.abs(lateralLoad) / available);
  const lever = Math.min(1, braking / (5 * grip));
  return (
    3.6 *
    grip *
    Math.min(1, speed / 4) *
    (1 - 0.58 * corner * corner) *
    (1 - 0.37 * lever * lever)
  );
}

export { maxCrossFraction };
const steeringStep = 1 / 120;
const squeeze = 0.07, release = 0.05;
const squeezeStep = -Math.expm1(-steeringStep / squeeze);
const releaseStep = -Math.expm1(-steeringStep / release);

// A lever squeeze builds pressure and easing off releases it more quickly.
// Emergency braking for traffic and the route planner retain priority.
// Integrate the lever once. Steering and wheel braking use the mean
// over this step, while checkpoints retain the end pressure.
export function advanceLever(rider, input, dt, ramp) {
  if (ramp) {
    ramp.tau = 0;
    ramp.until = Infinity;
  }
  const previous = rider.lever ?? 0;
  if (dt <= 0 || input === previous) return previous;
  const tau = input > previous ? squeeze : release;
  const ratio = dt / tau;
  const change = (input - previous) * -Math.expm1(-ratio);
  const end = previous + change;
  rider.lever = end < 0.001 && !input ? 0 : end;
  const mean = input - change / ratio;
  // Normalize to this interval’s mean demand. The steering loop only needs
  // the changing part while the bars are held. Reuse the race scratch.
  if (ramp && mean > 0 && Math.abs(change) > 1e-7) {
    ramp.tau = tau;
    ramp.target = input / mean;
    ramp.offset = (previous - input) / mean;
    ramp.step = tau === squeeze ? squeezeStep : releaseStep;
  }
  return mean;
}

// Split only the player's lever integration at recorded input changes.
// Reuse the segment records across ticks. The input buffer bounds the
// chain at 16 changes plus the pressure present at the frame boundary.
export function timedLever(rider, timing, dt, ramp) {
  const start = timing.elapsed;
  timing.elapsed += dt;
  let segment = ramp, pressure = 0, input = 0;
  for (let t = 0; t < dt;) {
    const h = Math.min(dt - t, timing.sample(start + t));
    const mean = advanceLever(rider, timing.value, h, segment);
    pressure += mean * h;
    input += timing.value * h;
    segment.mean = mean;
    t += h;
    if (t < dt) {
      segment.until = t;
      segment.next ??= {};
      segment = segment.next;
    }
  }
  ramp.input = input / dt;
  ramp.pressure = pressure / dt;
}

// Straight-line deceleration at full pressure, in m/s².
export function brakeLimit(grip, posture = 0) {
  // Approximate rear-wheel lift limit from the centre of mass.
  const lift = (9.81 * (0.56 - 0.04 * posture)) / (0.96 - 0.03 * posture);
  return Math.min(lift, 5.6 * grip, 7.8 * grip * grip);
}

// Leave a direct rider room to pull out of a draft. Estimate how much
// distance is needed to shed relative speed using 70% of available
// straight-line braking. Ease in the spacing guard over the final part
// of the approach. The margins are gameplay tuning, in metres and seconds.
export function approachGuard(gap, closing, limit) {
  const stopping = (closing * closing) / (1.4 * limit);
  const spare = gap - 2.15 - stopping - 0.25 * closing;
  return Math.max(0, Math.min(1, 1 - spare / (0.2 + 0.35 * closing)));
}

// A bike already moving out of a draft may clear the wheel during
// the early part of the spacing ramp. Shorten only that ramp, retaining
// the full stopping distance and reaction margin when guard reaches 1.
export function passingGuard(guard, remaining, separating) {
  if (separating * 0.5 <= remaining) return guard;
  const ramp = Math.max(0.1, remaining / (0.5 * separating));
  return Math.max(0, 1 - (1 - guard) / ramp);
}

export function cornerBrake(limit, grip, lateralLoad) {
  return limit * brakeFraction(7.8 * grip * grip, lateralLoad);
}

// Integrate remaining grip, since opposing steering forces can cancel
// in the mean while both still consume the tyre’s braking capacity.
function meanGrip(base, change, dt) {
  return change && dt > 0 ? Math.max(0, Math.min(1, base + change / dt)) : base;
}

function brakeFraction(tyre, load) {
  const fraction = Math.min(1, Math.abs(load) / tyre);
  return Math.sqrt(1 - fraction * fraction);
}

// Estimated CdA in m². Standing leaves the hips high even in the drops.
// Interpolate between the four poses so a grip command cannot jump drag.
export function dragArea(r, bend = 0) {
  const stand = stanceWeight(r.stand || 0);
  const low = r.posture ?? 0;
  const tuckSaving = 0.107;
  const seated = 0.319 - tuckSaving * low;
  const standing = 0.356 - 0.037 * low;
  const base = seated + stand * (standing - seated);
  if (!r.brakeLoad || r.feed || r.stopFoot || stand === 1) return base;
  // Estimate the frontal area gained as the chest rises using the
  // seated hoods-to-drops change (0.107 m² over 0.33 radians).
  const lean = Math.max(-0.48, Math.min(0.48, r.steerLoad != null ? (r.bank ?? 0) : bend));
  return base + (tuckSaving / tuckAngle) * chestRise(brakeBrace(r, low, stand, lean), low);
}

// Critically damp body roll independently of the tyre contact path.
export function rollToward(r, target, dt, frequency, decay) {
  const offset = r.bank - target;
  const rollSpeed = r.bankRate ?? 0;
  const impulse = rollSpeed + frequency * offset;
  r.bank = target + (offset + impulse * dt) * decay;
  r.bankRate = (rollSpeed - frequency * impulse * dt) * decay;
}

// Only the player's line controller needs short steps. Resolve the end
// of a tap inside a frame so the return to straight ahead begins on time.
// Releasing a key lets momentum run out without returning to the old line.
export function rideLine(r, target, held, low, high, grip, load, braking, dt, contact) {
  const tyre = 7.8 * grip * grip;
  const baseGrip = braking ? brakeFraction(tyre, load) : 1;
  if (contact) {
    contact.sideLoad = load;
    contact.brakeGrip = baseGrip;
  }
  const speed = r.v;
  target = Math.max(low, Math.min(high, target));
  // The view already includes road lean. Keep less extra roll at the apex.
  const rollLimit = 0.15 - 0.06 * Math.min(1, Math.abs(load) / 4.5);
  const frequency = 10;
  if (!r.crossSpeed && (!held || target === r.x) && r.x >= low && r.x <= high) {
    rollToward(r, 0, dt, frequency, Math.exp(-frequency * dt));
    return r.x;
  }
  const rate =
    Math.min(
      speed * 0.25,
      1.65 - 0.025 * Math.min(12, Math.max(0, speed - 8)),
    ) * grip;
  const accel = steeringLimit(speed, grip, load, braking);
  const stop = accel * 1.15;
  // Positive road curvature bends left, positive x points right. Reserve
  // some of the existing brake force as the rider tightens the line.
  const reserve = Math.min(tyre, 0.8 * braking);
  const available = Math.sqrt(tyre * tyre - reserve * reserve);
  let impulse = 0, gripChange = 0;
  let lateral = Math.min(rate, Math.max(-rate, r.crossSpeed));
  let x = r.x;
  for (let t = 0; t < dt;) {
    const active = t < held;
    const h = Math.min(1 / 120, dt - t, active ? held - t : Infinity);
    const distance = active ? target - x : 0;
    const safe = Math.sqrt(2 * stop * Math.abs(distance));
    const desired =
      Math.sign(distance) * Math.min(rate, 5.5 * Math.abs(distance), safe);
    const slowing = lateral * (desired - lateral) < 0;
    const change = desired - lateral;
    const sign = Math.sign(change);
    const room = Math.max(0, available + sign * load);
    const limit = Math.min(slowing ? stop : accel, room);
    const duration = limit ? Math.min(h, Math.abs(change) / limit) : h;
    const next =
      duration < h ? desired : lateral + sign * limit * h;
    x += next * h + (lateral - next) * duration * 0.5;
    // Exclude any forced displacement by the verge or another rider.
    impulse += lateral - next;
    // Once the desired lateral speed is reached, only the road and
    // wind load remain for the rest of this steering step.
    if (braking && duration && limit) {
      const force = load - sign * limit;
      gripChange += duration * (brakeFraction(tyre, force) - baseGrip);
    }
    const turn = Math.atan((lateral - next) / (9.81 * h));
    rollToward(
      r,
      Math.min(rollLimit, Math.max(-rollLimit, turn)),
      h,
      frequency,
      Math.exp(-frequency * h),
    );
    lateral = next;
    if (x <= low) {
      x = low;
      lateral = Math.max(0, lateral);
    }
    if (x >= high) {
      x = high;
      lateral = Math.min(0, lateral);
    }
    t += h;
  }
  if (contact && dt > 0) {
    contact.sideLoad += impulse / dt;
    contact.brakeGrip = meanGrip(baseGrip, gripChange, dt);
  }
  r.crossSpeed = lateral;
  return x;
}

// A graze sheds sideways velocity. A missed turn or sustained pressure
// against the same edge still runs the rider off the road. Accumulate
// rejected lateral speed (impulse per kg) instead of counting frames.
export function vergeContact(state, x, limit, intent, speed, edgeSpeed) {
  // A token inward drag cannot cancel a run-off while the road is
  // still curving away faster than the rider can turn.
  if (!edgeSpeed && intent * state.vergeSide < 0) state.vergeSide = 0;
  if (state.vergeSide) return;
  if (Math.abs(x) < limit - 0.06 || (!edgeSpeed && intent * x < 0)) {
    state.vergeImpulse = 0;
    return;
  }
  if (!edgeSpeed) return;
  const prior = state.vergeImpulse;
  const impulse = edgeSpeed + (edgeSpeed * prior > 0 ? prior : 0);
  const threshold = Math.min(1.2, Math.max(0.48, 0.24 * speed));
  if (Math.abs(impulse) >= threshold) {
    state.vergeSide = Math.sign(impulse);
    state.vergeImpulse = 0;
  } else state.vergeImpulse = impulse;
}

const steeringDecay = Math.exp(-10 * steeringStep);

// Project the remaining lateral room after trapezoidal travel. For
// outgoing speed v we need v² <= 2a * (gap - h * (u + v) / 2).
// Only ease the last 40 cm beside another rider. Never move the bike
// away from them or change the player's longitudinal brake pressure.
function trafficSpeed(u, v, gap, a, h) {
  if (gap >= 0.4 || v * v <= a * (2 * gap - h * (u + v))) return v;
  // A late cut-in may leave too little room. Shed speed at the available
  // rate until the hard clearance limit, without reversing direction.
  if (u > 0 && u * u >= 2 * a * gap) return Math.min(v, Math.max(0, u - a * h));
  const half = 0.5 * a * h;
  const remaining = 2 * gap - h * u;
  return remaining > 0 ? Math.sqrt(a * remaining + half * half) - half : 0;
}

// Positive steer points right. In road coordinates a straight-running bike
// picks up outward velocity as the road turns underneath it. Only the bars
// generate a cornering force. At the verge the rider must turn back in.
export function steerBike(r, steer, held, low, high, grip, curve, wind, brake, dt, contact, roadLimit = Infinity, ramp, timing) {
  const speed = r.v;
  let impulse = 0, drive = 0, damping = 0, limit = 0;
  const start = timing?.elapsed ?? 0;
  if (timing) timing.elapsed += dt;
  let direction, boundary, magnitude;
  const paint = contact.paint;
  const tyre = 7.8 * grip * grip;
  const baseGrip = brake ? brakeFraction(tyre, wind) : 1;
  let gripChange = 0;
  const split = brake && ramp && ramp.until < dt;
  const varying = split || (brake && ramp?.tau && (dt > steeringStep || held < dt || timing));
  const meanPressure = split ? ramp.pressure : 0;
  let offset = varying ? ramp.offset : 0;
  const maximum = Math.min(4.5 * grip * grip, speed * 1.3);
  const speedSquared = speed * speed;
  const max = speed * maxCrossFraction;
  const traffic = low > -roadLimit || high < roadLimit;
  let steerLoad = r.steerLoad ?? 0;
  let speedResponse = 0;
  contact.edgeSpeed = contact.edgeLoss = 0;
  let across = r.crossSpeed;
  let x = r.x;
  for (let t = 0; t < dt;) {
    // Split only the player's steering integration at input changes.
    // Other riders and the longitudinal solver keep their usual cadence.
    const until = timing ? timing.sample(start + t) : t < held ? held - t : Infinity;
    const changed = t === 0 || (timing && steer !== timing.value);
    if (changed) {
      if (timing) steer = timing.value;
      direction = Math.sign(steer);
      magnitude = Math.abs(steer);
      // Scale damping so a partial drag cannot overtake a full key press.
      damping = direction ? 2.5 * direction * Math.sqrt(magnitude) : 0;
      boundary = direction > 0 ? high : -low;
    }
    const active = direction && (timing || t < held);
    if (split && t >= ramp.until) {
      ramp = ramp.next;
      offset = ramp.offset;
    }
    const h = Math.min(steeringStep, dt - t, until, split ? ramp.until - t : Infinity);
    const outward = curve * Math.max(0, speedSquared - across * across);
    let command = 0, force = 0;
    let weight = 1;
    // Advance pressure through neutral intervals too. A correction
    // can start halfway through a squeeze.
    if (varying && ramp.tau && (active || timing || paint)) {
      const fraction = h === steeringStep ? ramp.step : -Math.expm1(-h / ramp.tau);
      const change = offset * fraction;
      weight = ramp.target + change * (ramp.tau / h);
      offset -= change;
    }
    if (split) weight *= ramp.mean / meanPressure;
    // Rain is grip-limited at the lever and at the tyre. Scale the
    // former linearly and the latter quadratically, including coasting
    // through a stripe while the rider releases the lever.
    const scale = paint && (active || brake)
      ? wetPaintScale(paint, r.s, contact.metres + speed * t, x, speed, across, h)
      : 1;
    const available = tyre * scale * scale;
    if (active) {
      if (varying || changed || paint) {
        const braking = Math.min(available, 0.8 * brake * weight * scale);
        const room = Math.max(0, Math.sqrt(available * available - braking * braking) + direction * wind);
        const response = scale === 1 ? maximum : Math.min(4.5 * grip * grip * scale * scale, speed * 1.3);
        drive = Math.min(room, response) * magnitude;
        limit = room * magnitude;
      }
      // Evaluate damping at the midpoint of the lateral speed change.
      // Solve the linear response directly, then apply grip and clearance.
      const mid = across + 0.5 * h * outward;
      let request = Math.min(limit, (drive - damping * mid) / (1 + 0.5 * h * Math.abs(damping)));
      if (boundary < roadLimit) {
        // Project the shoulder over the 0.2 s roll response. Preserve
        // the force opposing road curvature, but never add steering.
        const space = boundary - direction * x - 0.2 * Math.max(0, direction * across);
        const hold = Math.max(0, -direction * outward);
        request = Math.min(request, hold + (9.81 / 1.3) * Math.max(0, space));
      }
      command = direction * Math.max(0, request);
      // Damping scales with lateral speed, so it cancels when computing
      // the change in heading. At the grip limit the whole force is fixed.
      if (command) force = request < limit && boundary >= roadLimit ? direction * drive : command;
    }
    if (brake && (command || scale !== 1))
      gripChange += h * weight * (scale * brakeFraction(available, wind - command) - baseGrip);
    impulse += command * h;
    // The road turns under the wheels at the forward component of
    // speed. Sample that component halfway through a correction too.
    const midAcross = across + 0.5 * h * (outward + command);
    const turn = curve * Math.max(0, speedSquared - midAcross * midAcross);
    // In heading coordinates, road rotation scales with speed while the
    // same steering force turns a faster bike less. Accumulate both terms
    // for the midpoint speed correction after the wheel solver runs.
    speedResponse += (turn - force) * h;
    let next = Math.max(-max, Math.min(max, across + (turn + command) * h));
    if (traffic && next) {
      const side = next > 0 ? 1 : -1;
      const bound = side > 0 ? high : -low;
      if (bound < roadLimit) {
        const safe = side * trafficSpeed(side * across, side * next, bound - side * x, maximum, h);
        if (safe !== next) {
          next = safe;
          speedResponse = 0;
        }
      }
    }
    x += (across + next) * h * 0.5;
    across = next;
    if (x <= low || x >= high) {
      speedResponse = 0;
      const edge = x <= low ? low : high;
      x = edge;
      // Traffic bounds are separate from the road. Only the verge
      // dissipates the lateral component of kinetic energy.
      if (Math.abs(edge) === roadLimit && across * edge > 0) {
        contact.edgeSpeed += across;
        contact.edgeLoss += across * across;
      }
      if (x <= low) across = Math.max(0, across);
      if (x >= high) across = Math.min(0, across);
    }
    if (active || timing) {
      // The fork responds three times faster than body roll.
      const decay = h === steeringStep ? steeringDecay : Math.exp(-10 * h);
      steerLoad = (steerLoad + command) * decay * decay * decay - command;
      rollToward(r, -Math.atan(command / 9.81), h, 10, decay);
    }
    t += h;
  }
  // The released bars and body have a constant zero target. Solve once
  // for the whole interval, keeping tyre and edge contact at 120 Hz.
  const released = timing ? 0 : direction ? dt - held : dt;
  if (released > 0 && (steerLoad || r.bank || r.bankRate)) {
    const decay = Math.exp(-10 * released);
    steerLoad *= decay * decay * decay;
    rollToward(r, 0, released, 10, decay);
  }
  r.steerLoad = Math.abs(steerLoad) < 1e-6 ? 0 : steerLoad;
  contact.speedResponse = speedResponse;
  r.crossSpeed = across;
  contact.sideLoad = wind - impulse / Math.max(dt, 0.0001);
  contact.brakeGrip = meanGrip(baseGrip, gripChange, dt);
  return x;
}

// Wheel speed includes lateral motion. Fade yaw at walking pace.
export function bikeHeading(crossSpeed, speed, rival = false) {
  const fraction = (crossSpeed || 0) / Math.max(3, speed);
  const limit = rival ? Math.sin(0.26) : maxCrossFraction;
  return -Math.asin(Math.max(-limit, Math.min(limit, fraction)));
}
