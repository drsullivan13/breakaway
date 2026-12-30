import { saddleRise } from "../../sim/bike-fit.js";
import { autoGear, wheelRadius, gears } from "../../sim/gearing.js";
// Phase zero puts the left pedal at the top. All angles are radians.
const pi = Math.PI,
  tau = pi * 2;
export function stanceWeight(progress) {
  return progress * progress * (3 - 2 * progress);
}
const saturate = (x) => Math.min(1, Math.max(0, x));
// At a half-turn tie, favour forward rotation. Allow for roundoff when
// a switchback starts exactly opposite the previous stopping point.
const wrapped = (x) => x - tau * Math.floor(x / tau + 0.5 - 1e-10);

// The torque peak shifts later in the downstroke when standing.
// Average -cos(2*phase) analytically over the crank sweep. A full
// half-turn then gives zero modulation even on a long simulation step.
export function driveWave(phase, sweep, stand) {
  const lag = 0.04 + 0.22 * stand;
  const scale = sweep > 1e-6 ? Math.sin(sweep) / sweep : 1;
  return -Math.cos(2 * (phase - lag) + sweep) * scale;
}

const driveRate = 4;
function spinArc(initial, end, seconds) {
  return 0.5 * seconds * (initial + end);
}

// Spin-up moves the pedals before they can push the wheel. Only the
// arc after contact contributes torque. Use entry wheel speed here,
// since the resulting force determines the speed at the end of the step.
export function loadedWave(r, omega, dt, unloaded) {
  const phase = unloaded
    ? r.phase + spinArc(r.coastOmega || 0, omega, unloaded)
    : r.phase;
  const drive = r.drive ?? (r.rpm === 0 ? 0 : 1);
  // Sample effort at the midpoint of the loaded arc.
  const weight = drive < 1
    ? Math.min(1, drive + 0.5 * driveRate * (dt + unloaded))
    : 1;
  return driveWave(phase, omega * (dt - unloaded), r.stand ?? 0) * weight;
}

// Estimate mean crank torque (power / angular velocity). Cap leverage
// near a standstill and blend the standing response from 30 to 80 Nm.
function barEffort(r) {
  const torque = (r.watts ?? 310) / (Math.max(50, r.rpm ?? 80) * (tau / 60));
  return saturate((torque - 30) / 50);
}

export function barLoadDecay(dt) {
  return Math.exp(-dt / 0.15);
}

function strokeLoad(r) {
  return saturate((r.watts ?? 310) / 430);
}

function followEffort(r, decay, loadedDecay = decay) {
  // Residual force fades over the entire step. Only the interval after
  // freehub contact can add new force to the bars.
  const target = r.rpm ? barEffort(r) : 0;
  const previous = r.barLoad ?? (loadedDecay === decay ? target : 0);
  r.barLoad = previous * decay + target * (1 - loadedDecay);
  // Power can cut instantly when braking. Carry the last loaded stroke
  // through the existing drive fade so the frame and hips settle together.
  // During lighter pedalling, release the weight with the bar response.
  const load = r.rpm ? strokeLoad(r) : 0;
  const excess = (r.strokeLoad ?? load) - load;
  r.strokeLoad = !r.frameLoad ? 0 : excess > 0 ? load + excess * decay : load;
}

// A climbing attack uses a longer gear as the rider leaves the saddle.
export function selectGear(r, grade, targetWatts) {
  const climb = saturate((grade - 0.025) * 12);
  const cadence = Math.min(
    11.4,
    6.8 + targetWatts * 0.008 + (r.id % 5) * 0.14,
    r.v * 3.8,
  );
  return autoGear(r, cadence * (1 - climb * (0.065 + 0.115 * (r.stand ?? 0))));
}

// A deliberate push spins up faster than the unloaded 80 rad/s² used
// to park the pedals. Preserve backwards motion during a foot change.
const pickupAccel = 100;
export function pickupTime(r, gear) {
  // At walking pace the launch stroke starts against a loaded pedal.
  if (r.v <= 1) return 0;
  const speed = r.v / (wheelRadius * gear.ratio);
  return Math.max(0, speed - (r.coastOmega || 0)) / pickupAccel;
}

export function advanceCranks(
  r,
  dt,
  grade,
  curvature,
  travelSpeed = r.v,
  decay = barLoadDecay(dt),
  targetWatts = r.watts,
  engagement,
  pickup,
) {
  const active = r.watts > 1 && r.v > 0.15;
  const drive = r.drive ?? (active && r.rpm !== 0 ? 1 : 0);
  // Leg motion and the force wave begin with the pedal input. Weight
  // transfer through the frame waits for resistance from the wheel.
  const frame = r.frameLoad ?? drive;
  const start = r.phase;
  // Stage distance is calibrated along the centreline. Every wheel
  // follows its own velocity, including while the cassette freewheels.
  r.wheelAngle =
    ((r.wheelAngle ?? (r.previous ?? r.s ?? 0) / wheelRadius) +
      (travelSpeed * dt) / wheelRadius) %
    tau;
  // Time in the freewheel counts toward the shift interval too.
  if (r.shiftWait > 0) r.shiftWait = Math.max(0, r.shiftWait - dt);
  if (active) {
    r.drive = Math.min(1, drive + driveRate * dt);
    const gear = engagement ?? selectGear(r, grade, targetWatts);
    const omega = travelSpeed / (wheelRadius * gear.ratio);
    const delay = pickup ?? (r.rpm === 0 ? pickupTime(r, gear) : 0);
    const spinning = delay > dt + 1e-12;
    let loadedDecay = decay;
    if (delay > 0) {
      // Integrate the unloaded arc, then follow the wheel for the remainder.
      const free = Math.min(dt, delay);
      const loaded = dt - free;
      r.frameLoad = Math.min(1, Math.max(0, frame - driveRate * free) + driveRate * loaded);
      loadedDecay = loaded > 0 ? barLoadDecay(loaded) : 1;
      const initial = r.coastOmega || 0;
      const next = Math.min(omega, initial + pickupAccel * free);
      r.phase += spinArc(initial, next, free) + loaded * omega;
      r.coastOmega = spinning ? next : 0;
    } else {
      r.frameLoad = Math.min(1, frame + driveRate * dt);
      r.phase += dt * omega;
      r.coastOmega = 0;
    }
    r.rpm = spinning ? 0 : (omega * 60) / tau;
    followEffort(r, decay, loadedDecay);
    trackDrive(r, start, gear);
    r.coastSide = 0;
    return;
  }
  // Unloaded foot motion never contributes to powered cadence or work.
  const omega = r.rpm ? r.rpm * (tau / 60) : r.coastOmega || 0;
  r.rpm = 0;
  r.drive = Math.max(0, drive - driveRate * dt);
  r.frameLoad = Math.max(0, frame - driveRate * dt);
  followEffort(r, decay);
  if (r.v <= 1) {
    r.coastOmega = 0;
    return;
  }
  // Hysteresis keeps a rider from swapping feet on small steering corrections.
  const acceleration = curvature * r.v * r.v;
  // Wait for a real lean before moving level pedals. A brief bar tap
  // can otherwise send the feet to the opposite level position on exit.
  // Under firm braking keep both legs braced into the power fade range.
  if (
    r.steerLoad != null &&
    !r.coastSide &&
    Math.abs(r.bank) < (r.lever > 0.5 ? 0.32 : 0.15)
  )
    r.coastSide = 0;
  else if (Math.abs(acceleration) > 1.55) r.coastSide = Math.sign(acceleration);
  // In direct steering the fork leads the frame into a turn. Keep the
  // old foot loaded through a reversal until the frame starts to rise.
  else if (r.steerLoad != null && Math.abs(r.steerLoad) > 1.55)
    r.coastSide = Math.sign(r.steerLoad);
  else if (Math.abs(acceleration) < 0.65) r.coastSide = 0;
  const gear = gears[r.gear];
  const freeSpeed = gear ? travelSpeed / (wheelRadius * gear.ratio) : Infinity;
  settlePedals(r, dt, Math.min(omega, freeSpeed), freeSpeed);
  if (gear && r.phase !== start) trackDrive(r, start, gear);
}

// Aim for the position nearest the natural stopping point of the legs.
// Solve the acceleration, cruise and deceleration intervals analytically
// so a long frame can cross all three without overshoot or substeps.
function settlePedals(r, dt, omega, freeSpeed) {
  const accel = 80;
  const stop = omega * Math.abs(omega) / (2 * accel);
  const projected = r.phase + stop;
  const remaining = r.coastSide
    ? wrapped((r.coastSide > 0 ? 0 : pi) - projected)
    : wrapped(pi - 2 * projected) * 0.5;
  if (!omega && Math.abs(remaining) < 1e-10) return;
  const sign = remaining < 0 ? -1 : 1;
  const speed = omega * sign;
  const distance = (stop + remaining) * sign;
  const cap = sign > 0 ? Math.min(7.5, freeSpeed) : 7.5;
  const peak = Math.min(cap, Math.sqrt(Math.max(0, accel * distance + speed * speed / 2)));
  const ramp = Math.abs(peak - speed) / accel;
  if (dt < ramp) {
    const next = speed + Math.sign(peak - speed) * accel * dt;
    r.phase += sign * (speed + next) * dt * 0.5;
    r.coastOmega = sign * next;
    return;
  }
  const afterRamp = distance - (speed + peak) * ramp * 0.5;
  const left = afterRamp - peak * (dt - ramp);
  const braking = peak * peak / (2 * accel);
  if (left > braking) {
    r.phase += sign * (distance - left);
    r.coastOmega = sign * peak;
    return;
  }
  const next = peak ? Math.max(0, peak + accel * (left - braking) / peak) : 0;
  r.phase += sign * (distance - next * next / (2 * accel));
  r.coastOmega = sign * next;
}

// Integrate turns instead of multiplying all previous revolutions by
// the new ratio when a rider shifts. One chain repeat spans two links.
function trackDrive(r, start, gear) {
  const delta = r.phase - start;
  if (!r.id)
    r.links =
      ((r.links ?? (start * gear.front) / tau) + (delta * gear.front) / tau) %
      2;
  r.cassetteAngle =
    ((r.cassetteAngle ?? start * gear.ratio) + delta * gear.ratio) % tau;
}

const quickGripRate = 5;

// Use separate entry and release loads. Once standing, the taller
// climbing gear itself lowers cadence, so only use cadence on entry.
export function ridingStance(r, grade, dt) {
  const style = r.id ? (((r.id * 37) % 23) - 11) / 11 : 0;
  const hill = saturate((grade - 0.035) / 0.075);
  const slow = r.rpm > 0 ? saturate((88 - r.rpm) / 24) : 0;
  const threshold = 435 + style * 21 + (r.mass - 70) * 1.4;
  const ready = !r.tuck && !r.feed && r.v > 1 && r.watts > 0;
  const surge = r.watts > threshold;
  const duration = r.effortTime ?? 0;
  const recovery = Math.max(0, (r.seatedTime ?? 0) - dt);
  const hold = r.watts > threshold - 34 - hill * 64;
  // Alternate muscle recruitment during a sustained climb. A real surge
  // can interrupt the seated interval immediately.
  const relief = duration >= 10 + 4 * style && !surge;
  const rise =
    ready &&
    (surge ||
      (!relief &&
        (duration > 0
          ? hold
          : recovery === 0 && r.watts > threshold - hill * (46 + 36 * slow))));
  r.effortTime = rise ? duration + dt : 0;
  r.seatedTime = rise ? 0 : relief ? 22 + 7 * style : recovery;
  // Reserve the first part of an attack for returning the right hand
  // from the tops to the hood. Use only the remaining fraction of this
  // tick for the rise, even on a frame longer than the hand transfer.
  const wait = Math.max(0, (r.tops || 0) - 0.5) / quickGripRate;
  const risingTime = Math.max(0, dt - wait);
  const prior = r.stand || 0;
  r.stand =
    prior +
    Math.max(
      -dt * 2.1,
      Math.min(risingTime * (2 + 0.22 * style), Number(rise) - prior),
    );
  if (r.stand > 1 - 1e-12) r.stand = 1;
}

// Respond to the applied brake, not to a speed loss on a climb.
// Take the load quickly and settle back down more slowly on release.
export function brakePosture(r, brake, dt) {
  const previous = r.brakeLoad || 0;
  if (!previous && brake <= 0.45) return;
  const pressure = saturate((brake - 0.45) / 3.15);
  const target =
    pressure * pressure * (3 - 2 * pressure) * saturate((r.v - 2) / 4);
  const response = target > previous ? 7.5 : 3.4;
  const next = target + (previous - target) * Math.exp(-response * dt);
  r.brakeLoad = next < 0.0001 ? 0 : next;
}

// Estimate heading change over the next 0.65 s from the banked turn
// rate g*tan(bank)/speed. Lead the frame by 35 ms as it rolls in and
// out. Roll rate is already damped by the steering model and saved with
// the bike, so no second animation clock or course lookup is needed.
function steeringLook(r) {
  const bank = (r.bank || 0) + 0.035 * (r.bankRate || 0);
  const look = (0.65 * 9.81 * Math.tan(bank)) / Math.max(7, r.v);
  return Math.max(-0.48, Math.min(0.48, look)) * saturate((r.v - 1) / 3);
}

// A signed fraction keeps the same foot free through a stop, even if
// the cranks move on restart. Use the rear pedal when level so the
// leading foot can push, otherwise unclip the lower foot.
export function stopStance(r, advance, dt, stepping = false) {
  if (r.v > 0 && !stepping) {
    const remaining = Math.abs(r.stopFoot) - advance / 0.8;
    r.stopFoot = remaining > 0 ? Math.sign(r.stopFoot) * remaining : 0;
    return;
  }
  if (r.stopFoot) {
    if (Math.abs(r.stopFoot) < 1)
      r.stopFoot = Math.sign(r.stopFoot) * Math.min(1, Math.abs(r.stopFoot) + dt * 3);
    return;
  }
  // A delayed grid starter is already standing on the road.
  if (r.gridOrigin != null) {
    const travel = r.s - r.gridOrigin;
    if (travel === 0) return;
    // A stop during the initial push-off takes over the same foot.
    const grid = 1 - gridProgress(r, travel);
    r.gridOrigin = undefined;
    if (grid) {
      r.stopFoot = supportSide(r) * Math.min(1, grid + dt * 3);
      return;
    }
  }
  const height = Math.cos(r.phase);
  const pedal = Math.abs(height) > 0.5 ? height : Math.sin(r.phase);
  r.stopFoot = Math.sign(pedal) * Math.min(1, dt * 3);
}

function supportSide(r) {
  return r.support ?? (r.id % 3 === 1 ? -1 : 1);
}

function gridProgress(r, travel) {
  return saturate((travel - 0.075) / (0.78 + (r.id % 6) * 0.048));
}

// Leave reach for a hand changing grip. The torso has the most
// room to rise once the hands settle on the hoods or in the drops.
export function brakeBrace(r, tuck, stand, bend) {
  if (!r.brakeLoad) return 0;
  const settled = saturate((Math.abs(tuck - 0.4) - 0.1) / 0.3);
  return stanceWeight(settled) * r.brakeLoad * (1 - stand) *
    (1 - (r.tops || 0)) * (1 - 0.65 * Math.abs(bend));
}

export const tuckAngle = 0.33;

export function chestRise(brace, tuck) {
  return brace * (0.052 + 0.12 * tuck * tuck);
}

// Presentation only. A sustained effort raises breathing from 15 to 56
// breaths/min. Integrate the exponential response over the step so a
// power change never resets the chest position or jumps the cycle.
export function advanceBreath(r, critical, dt) {
  const target = saturate(r.watts / (1.55 * critical));
  const previous = r.breathLoad ?? 0;
  const seconds = target > previous ? 4 : 12;
  const change = (target - previous) * -Math.expm1(-dt / seconds);
  const work = target * dt - seconds * change;
  r.breathLoad = previous + change;
  r.breathPhase = ((r.breathPhase ?? 0) + (tau / 60) * (15 * dt + 41 * work)) % tau;
}

// Common pose for the kit, limb anchors and helmet in bicycle coordinates.
// The frame moves away from the loaded foot while shoulders stay over the road.
export function balance(
  r,
  tuck,
  reach,
  reachScale,
  time,
  glance = 0,
  lean = 0,
  frontImpact = 0,
  direct = r.steerLoad != null,
  rearImpact = 0,
) {
  // Travel, rather than race time, keeps late starters planted through
  // the countdown and preserves the push-off when a checkpoint resumes.
  let travel = 2, u = 1, support = supportSide(r);
  if (r.stopFoot) {
    u = 1 - Math.abs(r.stopFoot);
    travel = 0.8 * u;
    support = Math.sign(r.stopFoot);
  } else if (r.gridOrigin != null) {
    travel = Math.max(0, r.s - r.gridOrigin);
    u = gridProgress(r, travel);
  }
  const free = 1 - u * u * (3 - 2 * u);
  const plant = free * free;
  const t = r.phase;
  const stand = stanceWeight((r.stand || 0) * (1 - reach));
  // Let the pelvis clear the saddle before translating over the crank.
  // On the return it moves back before settling. Both offsets vanish
  // at either endpoint, preserving the rider's fitted leg extension.
  const transfer = 4 * stand * (1 - stand);
  const advance = stand - 0.085 * transfer;
  const grip = 1 - 0.72 * reach;
  const drive = (r.frameLoad ?? r.drive ?? 1) * grip;
  const pedal = (r.drive ?? 1) * grip;
  const load = drive * (r.strokeLoad ?? strokeLoad(r));
  // While standing, delay peak rock until the loaded downstroke.
  // Warp only between pedal changes to keep the upright crossings
  // fixed and preserve left/right symmetry and maximum lean.
  const effort = r.barLoad ?? barEffort(r);
  const leverage = 0.62 + 0.38 * effort;
  const baseWave = Math.sin(t - 0.14);
  const wave = stand
    ? Math.sin(t - 0.14 - 0.12 * stand * baseWave * baseWave)
    : baseWave;
  const stroke = wave * (1 + 0.18 * stand * effort * (1 - wave * wave)),
    pulse = -driveWave(t, 0, stand);
  const climb = saturate((10 - r.v) * 0.2);
  const style = r.id ? (((r.id * 37) % 23) - 11) / 11 : 0;
  const weight = stand * drive;
  // More bar leverage as the shoulders lower. Fade with both hand
  // travel and weight transfer so a brake input never snaps the bike.
  const sprint = weight * (r.posture || 0) * (1 - free);
  const rock =
    -0.092 * support * plant -
    (0.012 * load +
      ((0.083 + 0.012 * style) * weight + 0.018 * sprint) * leverage) *
      stroke;
  const sway =
    0.075 * support * plant +
    (0.54 + 0.3 * stand) * rock -
    0.004 * drive * Math.sin(t + 0.21);
  // The advancing hip leads the shoulder turn. Resolve the shorts'
  // XYZ rotation into one lateral axis shared by both leg sockets.
  const hipRoll =
    -0.52 * rock - (0.013 * load + 0.042 * weight) * Math.cos(t - 0.17);
  const hipYaw = -(0.018 * load + 0.065 * weight) * Math.sin(t + 0.18);
  const hipPitch = -0.06;
  const ahead = -Math.sin(hipYaw) * Math.cos(hipRoll);
  const up = Math.sin(hipRoll);
  const hipX = 0.088 * Math.cos(hipYaw) * Math.cos(hipRoll);
  const hipY = 0.088 * (up * Math.cos(hipPitch) - ahead * Math.sin(hipPitch));
  const hipZ = 0.088 * (up * Math.sin(hipPitch) + ahead * Math.cos(hipPitch));
  // Raise the chest over the drops and move the pelvis behind the crank.
  // Leave reach for a shoulder check or a hand changing position.
  const bend = direct ? Math.max(-0.48, Math.min(0.48, r.bank || 0)) : lean;
  const brace = brakeBrace(r, tuck, stand, bend) *
    (1 - free) * (1 - reach) * (1 - Math.abs(glance));
  const rise = chestRise(brace, tuck);
  // A seated rider follows the saddle. Out of the saddle, the legs
  // absorb a rear-wheel hit while both shoes stay on the pedals.
  const compression = rearImpact * (1 - reach) * (1 - free);
  const lift =
      saddleRise * (1 - plant) +
      stand * (0.05 - 0.011 * pulse - 0.006 * compression) +
      0.006 * transfer -
      0.066 * plant +
      0.037 * 4 * free * (1 - free),
    shift = advance * (0.121 + 0.012 * climb) + 0.158 * free - 0.013 * brace;
  const breath = r.breathPhase == null
    ? Math.sin(time * (2.8 + 0.01 * (r.id % 17)) + r.id) * 0.006
    : Math.sin(r.breathPhase) * (0.004 + 0.015 * r.breathLoad);
  const pitch =
    // Flex the elbows at the fork, then raise the chest slightly as
    // the same ridge reaches the saddle. Keep both hands on the bars.
    -0.976 - 0.025 * frontImpact * (1 - reach) * (1 - free) +
    0.012 * compression * (1 - stand) +
    rise +
    0.114 * (r.tops || 0) * (1 - reach) +
    0.23 * plant -
    // Lower the shoulders as the first hand reaches the drops during
    // a change of direction. Both settled positions stay unchanged.
    tuckAngle * tuck - (0.06 + 0.22 * Math.abs(bend)) * tuck * (1 - tuck) * (1 - reach) +
    stand * (0.045 * climb - 0.055) +
    drive * (0.007 + 0.017 * stand) * pulse +
    breath;
  // A rider looks through the exit with a steadier horizon than the bike.
  // Vary the amount of counter-lean slightly across the bunch.
  // Direct steering has no route lean. Follow the frame as it rolls over,
  // including the short recovery after the bars straighten.
  const available = (1 - reach) * (1 - Math.abs(glance));
  const corner = bend * available * (1 - stand);
  const turnYaw = direct ? steeringLook(r) * available * (1 - free) : 0;
  // The loaded arm draws the shoulder down after the hip has started
  // the stroke. Ease out of the pull at the dead centres and leave room
  // for braking, bottle reaches and a look over the shoulder.
  const pull = stroke * effort * available * (0.45 * weight * (1 - free) + 0.55 * sprint);
  const recoil = (1 - stroke * stroke) * baseWave;
  const follow = (0.013 * load + 0.023 * weight) * available * (1 - free) * (1 - brace);
  const roll = -rock * 1.27 - corner * (0.22 + (r.id % 5) * 0.018)
    + follow * (stroke - 0.65 * recoil);
  // The eyes counter the frame roll while the torso moves underneath.
  const headRoll = -rock * (0.8 + 0.14 * weight) - corner * (0.64 + (r.id % 7) * 0.024);
  const kneeOpen = corner * (1 - pedal) * (0.48 + (r.id % 6) * 0.04);
  const twist =
    0.21 * glance +
    0.1 * turnYaw * (1 - stand) +
    drive *
      (0.017 + (0.055 * stand + 0.021 * sprint) * leverage) *
      Math.sin(t + 0.38) + 0.024 * pull - 0.46 * follow * recoil;
  const y = 1.063 + lift,
    z = 0.166 - shift;
  const torso = reachScale * 1.06;
  const cs = Math.cos(roll),
    sn = Math.sin(roll),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch);
  // Same ZXY rotation as the jersey. Keep the arm sockets on the shoulder seam.
  const spine = 0.47 * torso;
  const sx = sway - sn * cp * spine,
    sy = y + cs * cp * spine,
    sz = z + sp * spine;
  const dx = Math.cos(twist),
    dz = -Math.sin(twist);
  // The helmet centre travels with the neck as the face turns.
  const headX = sx + (0.24 - 0.19 * stand) * rock + 0.062 * corner - 0.06 * turnYaw;
  return {
    rock,
    rise,
    // Keep heels up until seated, even if the rider stops pedalling.
    ankleDrive: stand + (1 - stand) * pedal,
    brakeBrace: r.brakeLoad ? r.brakeLoad * (1 - drive) * (1 - stand) * (1 - free) : 0,
    // Positive stroke loads the left pedal. Pull on that drop and
    // relax the other arm, easing off when either hand leaves the bars.
    barPull: pull,
    footLoad: corner * (1 - pedal) * (1 - free),
    // Crank torque relative to 55 Nm. Limit the low-cadence estimate
    // around push-off and suppress it entirely while freewheeling.
    tension:
      drive *
      (1 - free) *
      saturate(
        (r.watts ?? 0) / (Math.max(50, r.rpm ?? 80) * ((55 * tau) / 60)),
      ),
    heelRise: 0.125 + 0.16 * stand + 0.025 * style + 0.02 * sprint,
    free,
    support,
    travel,
    hipX,
    hipY,
    hipZ,
    hipRoll,
    hipYaw,
    hipPitch,
    sway,
    lift,
    shift,
    pitch,
    roll,
    twist,
    y,
    z,
    torso,
    sx,
    sy,
    sz,
    headX,
    turnYaw,
    headRoll,
    kneeOpen,
    rightX: cs * dx + sn * sp * dz,
    rightY: sn * dx - cs * sp * dz,
    rightZ: cp * dz,
  };
}

// Rest on the bar tops during steady seated climbing. Allow a lower
// gradient once settled so small changes in pitch don't cause fidgeting.
export function climbingGrip(r, grade, busy, dt, braking = false) {
  const tops = r.tops || 0;
  // The right hand is occupied while feeding. Keep the supporting
  // left glove planted on the top until the right returns to its hood.
  if (r.feed && tops >= 0.5) {
    r.tops = Math.max(0.5, tops - dt * 3.2);
    r.climbTime = 0;
    return;
  }
  const style = (r.id * 13) % 17;
  const ready =
    !busy &&
    !braking &&
    !r.tuck &&
    !r.posture &&
    !r.feed &&
    !r.stand &&
    !r.effortTime &&
    r.v > 1.4 &&
    r.v < (tops ? 10 : 8.5) &&
    r.watts > 80 &&
    r.watts < (tops ? 415 : 380) &&
    Math.abs(r.crossSpeed || 0) < 0.48 &&
    grade > (tops ? 0.032 : 0.052 + 0.0018 * style);
  r.climbTime = ready ? Math.min(9, (r.climbTime || 0) + dt) : 0;
  const settle = r.climbTime >= 2.6 + 0.34 * style;
  r.tops = settle
    ? Math.min(1, tops + dt * 1.32)
    : Math.max(0, tops - dt * (braking || r.effortTime ? quickGripRate : 3.2));
}

export function topGrip(side, tops) {
  const v = saturate(2 * tops - (side > 0 ? 1 : 0));
  return v * v * (3 - 2 * v);
}

// The manual lever stays squeezed even when the bike has stopped.
// Paced riders and rivals have no manual lever signal.
export function brakeHand(r, race) {
  if (r === race.p && race.followId === null && race.bridgeId === null)
    return r.lever || (race.braking ? r.brakeLoad : 0);
  return r.brakeLoad;
}

// Roll the fingers onto the lever around a planted palm. Blend out the
// hood rotation as the hand moves to the tops, drops or a bottle.
export function gripPitch(top, drop, holding, load = 0) {
  const hood = Math.max(0, 1 - holding - top - drop);
  return -0.32 * drop - 0.28 * top - 0.07 * load * hood;
}

// Negative posture moves from the hoods to the tops. Positive moves down
// to the drops. Both movements keep at least one hand on the handlebars.
export function grip(hand, side, posture) {
  if (posture < 0) {
    const v = topGrip(side, -posture);
    hand.x = side * (0.208 - 0.091 * v);
    hand.y = 0.958 - 0.011 * v + 0.043 * Math.sin(Math.PI * v);
    hand.z = -0.579 + 0.051 * v;
    return hand;
  }
  let u = saturate(posture * 2 - (side > 0 ? 1 : 0));
  u = u * u * (3 - 2 * u);
  hand.x = side * (0.208 + 0.034 * Math.sin(Math.PI * u));
  hand.y = 0.958 - 0.117 * u;
  hand.z = -0.579 - 0.033 * u - 0.014 * Math.sin(Math.PI * u);
  return hand;
}

// Sprinting in the drops still uses full power. Only a tuck caps power.
// Keep the hoods for slower climbs.
export function sprintGrip(r, grade, lateralLoad, exchanging, dt, targetWatts = r.watts, braking = false) {
  const previous = r.posture ?? 0;
  const holding = !!r.sprintGrip;
  const start = 505 + (r.mass - 70) * 2 + ((r.id * 13) % 23);
  const available =
    !r.tuck &&
    !r.tops &&
    !r.feed &&
    !exchanging &&
    !braking &&
    r.v >= (holding ? 4 : 4.8) &&
    grade < (holding ? 0.145 : 0.12) &&
    lateralLoad < (holding ? 2 : 1.45);
  r.sprintGrip =
    available &&
    r.stand >= (holding ? 0.3 : 0.58) &&
    r.watts >= start - (holding ? 65 : 0);
  // Keep a hand already in the drops there while the drivetrain engages.
  const keepDrops = available && previous >= 0.5 && targetWatts >= start;
  // A seated rider can brake from the drops. Avoid switching hands under
  // load, but never initiate a move down the bars just to brake.
  const planted = previous === 1 && (braking || lateralLoad >= 1.45) &&
    r.v > 1 && !exchanging;
  const drops = !r.feed && !r.tops && (r.tuck || r.sprintGrip || keepDrops || planted);
  const rate = drops && !r.tuck ? 1.65 : 2.5;
  r.posture =
    previous +
    Math.max(-rate * dt, Math.min(rate * dt, Number(drops) - previous));
}
