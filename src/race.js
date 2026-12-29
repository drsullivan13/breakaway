import { wetPaintScale, markingProfile, paintReach } from "./render/road/road-markings.js";
import { shelterTarget } from "./sim/drafting.js";
import { clearExit, helperSide, raceNotice } from "./sim/team-support.js";
import { bib } from "./sim/teams.js";
import { orderField, riderWindow } from "./sim/field-order.js";
import { stageProfiles, tracks, spacing } from "./stage/road-profiles.js";
import { loadStage } from "./stage/stage-route.js";
import {
  rideLine,
  steerBike,
  vergeContact,
  rollToward,
  advanceLever,
  timedLever,
  brakeLimit,
  approachGuard,
  passingGuard,
  bikeHeading,
  maxCrossFraction,
  cornerBrake,
  dragArea,
} from "./sim/handling.js";
import { summitEffort } from "./sim/summit-effort.js";
import {
  fieldStores,
  fieldFeed,
  fieldConsumption,
  consume,
  nutritionFactor,
  intake,
  supplyAdvice,
} from "./sim/nutrition.js";
import { formGrid, launchPower } from "./stage/start-grid.js";
import { climbPlanner, attackStation } from "./ui/climb.js";
import { spunOut, wheelRadius } from "./sim/gearing.js";
import { relayPlanner, tailWheel } from "./sim/relay.js";
import {
  advanceBreath,
  advanceCranks,
  selectGear,
  pickupTime,
  barLoadDecay,
  loadedWave,
  brakePosture,
  ridingStance,
  stopStance,
  climbingGrip,
  sprintGrip,
} from "./render/riders/cycling-motion.js";
export const length = 65000,
  clamp = (x, l, h) => Math.max(l, Math.min(h, x));
const stage = await loadStage();
export const { road, verge, places } = stage;
const {
  velocityOnRoad: velocity,
  rollingResistance,
  strokeRise,
  crankPower,
  shiftTransfer,
  windLoad,
  wheelBrake,
  shelter,
  shelterWidth,
  bunchShelter,
  reserve,
  followOnRoad: follow,
  bridgeOnRoad: bridge,
  wake,
  bendSpeedSquared,
  finishPower,
} = stage.instance.exports;
export { rollingResistance };
// Sample the Blood model once at the furthest wheel and steepest wake.
const scanDistance = 32;
const teamBonus = 2,
  wheelBonus = 2;
const maxTowBonus = teamBonus + wheelBonus;
const maxWakeSlope = 0.36;
const maxDrift = wake(scanDistance, maxWakeSlope);
const flankReach = 2.2;
export const section = (s) => clamp(Math.round(s / 5), 0, 13000) * 6;
// Keep a playable margin on single-lane roads and a closed sprint corridor.
const lastWidthIndex = 12999.9999;
function widthAt(s) {
  const i = clamp(s / 5, 0, lastWidthIndex),
    k = Math.floor(i) * 6 + 4;
  const width = (verge[k] + (verge[k + 6] - verge[k]) * (i % 1)) * 0.05;
  const dist = Math.min(
    s - 460,
    Math.abs(15000 - s) - 520,
    Math.abs(37000 - s) - 520,
    64480 - s,
  );
  return clamp(width + 0.27, 3.7 - 1.22 * clamp(dist / 65, 0, 1), 4.18);
}
const widths =
  stage.widths ?? Float32Array.from({ length: 13001 }, (_, i) => widthAt(i * 5));
// The verge survey stops slightly earlier than the route in the last cell.
function shoulderAt(f, i) {
  return interpolate(widths, i, Math.min(f, lastWidthIndex) - i);
}
export function shoulder(s) {
  const f = surveyIndex(s);
  return shoulderAt(f, Math.floor(f));
}
function lineLimitAt(f, i) {
  return Math.min(2.68, shoulderAt(f, i) - 0.61);
}
function lineLimit(s) {
  const f = surveyIndex(s);
  return lineLimitAt(f, Math.floor(f));
}
// On a descent, gravity can cover steady drag even while the next
// wheel accelerates away. Match its effort and ease off as the gap closes.
function downhillEffort(wheel, speed, excess, ceiling) {
  if (excess <= 0 || speed >= 19) return 0;
  const demand = (wheel.watts || 0) + 42 * excess + 150 * (wheel.v - speed);
  return clamp(demand, 0, ceiling) * Math.min(1, excess);
}

// Cost is in metres of extra chase. Score the shelter at following
// distance, so an open wheel further ahead can beat one against the verge.
function edgeCost(q, offset, limit) {
  return offset ? 8 * Math.max(0, Math.abs(q.x + offset) - limit) : 0;
}
// Coordinates and wind profiles share the five-metre survey grid.
const surveyIndex = (s) => clamp(s / 5, 0, 12999.99999);
function interpolate(values, i, t, stride = 1) {
  return values[i] + (values[i + stride] - values[i]) * t;
}
function roadAt(f, axis) {
  const i = Math.floor(f);
  return interpolate(road, i * 3 + axis, f - i, 3);
}
export function at(s, k = 2) {
  return roadAt(surveyIndex(s), k);
}
// Use caller-owned storage for paired reads in map and visibility loops.
export function roadXZ(s, out) {
  const f = surveyIndex(s),
    i = Math.floor(f),
    t = f - i;
  out.x = interpolate(road, i * 3, t, 3);
  out.z = interpolate(road, i * 3 + 1, t, 3);
  return out;
}
export const grade = (s) => (at(s + 15) - at(s - 15)) / 30;
export function direction(s) {
  s = clamp(s, 0, length);
  const a = surveyIndex(s - 5),
    b = surveyIndex(s + 5);
  return Math.atan2(roadAt(a, 0) - roadAt(b, 0), roadAt(a, 1) - roadAt(b, 1));
}
export const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function roundabout(s) {
  return s >= 15948 && s <= 16066;
}
const profiles =
  stage.profiles ?? stageProfiles({
    length,
    at,
    direction,
    angle,
    grade,
    roundabout,
    bendSpeedSquared,
  });
const { roadDistances, pitches, bends, windHead, windSide, tightTurn, descentLines } =
  profiles;
const { limits, limitRows } = profiles;
export const markings = markingProfile(profiles);
export const finishStage = { road, widths, profiles, module: stage.module };
// The final five survey stations form a straight chord. The rendered
// road frame still rotates along it, so the two lanes reach the gate
// at slightly different stations. Project onto the stripe normal.
const gateYaw = direction(length);
const gateScale = (roadDistances.at(-1) - roadDistances.at(-2)) / 5;
const gateCos = 1 / Math.hypot(1, pitches.at(-1));
function tyreAtGate(s, x, heading) {
  const yaw = direction(s) - gateYaw;
  return (s - length) * gateScale + x * Math.sin(yaw) * gateCos +
    (0.51 + wheelRadius) * Math.cos(yaw + heading);
}

// Resolve the instant within the step, including any change of line.
// Only riders in the last two stations reach this path.
function crossGate(r, time, dt, startX, prior, speed) {
  const endHeading = bikeHeading(r.crossSpeed, r.v, !!r.id);
  const end = tyreAtGate(r.s, r.x, endHeading);
  if (end < 0) return false;
  const heading = bikeHeading(prior, speed, !!r.id);
  const start = tyreAtGate(r.previous, startX, heading);
  // An older checkpoint can already have the front tyre over the line.
  let fraction = 0;
  if (start < 0) {
    // The lane rotates near the stripe. Refine the linear estimate
    // only on the crossing step, stopping within 0.1 mm of the line.
    const span = end - start;
    fraction = -start / span;
    for (let i = 0; i < 3; i++) {
      const error = tyreAtGate(
        r.previous + fraction * (r.s - r.previous),
        startX + fraction * (r.x - startX),
        heading + fraction * (endHeading - heading),
      );
      if (Math.abs(error) < 0.0001) break;
      fraction = clamp(fraction - error / span, 0, 1);
    }
  }
  r.finish = Math.max(Number.EPSILON, time - dt * (1 - fraction));
  // Preserve the crossing pose independently of the results marker.
  r.finishStation = r.previous + fraction * (r.s - r.previous);
  r.finishHeading = heading + fraction * (endHeading - heading);
  r.finishSpeed = speed + fraction * (r.v - speed);
  r.x = startX + fraction * (r.x - startX);
  r.s = length;
  r.v = 0;
  return true;
}

// Crank watts for a change in shelter at the same speed and posture.
// A tailwind pushing the bike cannot earn a negative draft benefit.
function shelterPower(exposed, v, airDelta, fraction) {
  return (Math.max(0, v * v + airDelta) * exposed * fraction * v) / 0.97;
}

export const roadGrip = (weather) =>
  weather === 2 ? 0.6 : weather === 1 ? 0.83 : 1;
const playerCritical = 337;
const playerCeiling = (fraction) => 320 + Math.min(1, fraction * 12) * 400;
function reserveForecast(p) {
  // Hold current crank power constant. Stop the estimate at the first
  // point where the rider's remaining energy limits that effort.
  const watts = Math.round(p.watts ?? 0);
  let fraction = p.reserve;
  for (let seconds = 0; seconds < 60; seconds++) {
    if (watts > playerCeiling(fraction)) return { watts, seconds, fraction };
    fraction = reserve(fraction, watts, playerCritical, 1);
  }
  return { watts, seconds: 60, fraction };
}

// Allow a longer merge on corners and during the standing start.
// Reserve adjacent lines that will close within 850 ms.
const passingRange = 3.25;
const closingRange = (closing) => 2.15 + Math.max(0, closing) * 0.85;
function needsClearance(gap, side, closing, extended, passing = false) {
  if (extended && side < 0.66 && gap > 2.05) return false;
  return (
    gap < (extended ? passingRange : 2.05) ||
    passing ||
    (side >= 0.64 && gap <= closingRange(closing))
  );
}
export function race(saved, start = "rolling") {
  const byId = Array.from({ length: 176 }, (_, i) => {
    let j = i === 0 ? 28 : i === 28 ? 0 : i;
    if (i === 1 || i === 2) j = 28 + 4 * i;
    if (i === 32 || i === 36) j = (i - 28) / 4;
    return {
      id: i,
      crossSpeed: 0,
      bank: 0,
      bankRate: 0,
      windLean: 0,
      passId: -1,
      passUntil: 0,
      passSide: 0,
      glanceAt: -5,
      glanceYaw: 0,
      launched: false,
      attackUntil: 0,
      kickAt: null,

      s: 16.8 - Math.floor(j / 4) * 2.4,
      x: ((j % 4) - 1.5) * 1.22 + 0.3 * Math.sin(j * 23),
      v: 7,
      phase: i,
      team: i < 8 ? 0 : 1 + (i % 21),
      mass: 70 + ((i * 41) % 17),
      strength: i % 8 === 0 ? 4.88 : 3.57 + ((i * 17) % 37) * 0.032,
      reserve: 1,
      // Every rider follows the same object layout, even after a pass,
      // attack, handoff or restore. Leave optional values unset until used
      // so checkpoints and first-tick defaults retain their semantics.
      steerLoad: undefined,
      previous: undefined,
      pulling: undefined,
      attacking: undefined,
      chasing: undefined,
      bridging: undefined,
      markId: undefined,
      markUntil: undefined,
      reactAt: undefined,
      wheelId: undefined,
      lineSide: undefined,
      lineUntil: undefined,
      draft: undefined,
      draftWatts: undefined,
      watts: undefined,
      pedalPower: undefined,
      tuck: undefined,
      posture: undefined,
      brakeLoad: 0,
      lever: 0,
      sprintGrip: false,
      tops: 0,
      climbTime: 0,
      stand: undefined,
      effortTime: 0,
      seatedTime: 0,
      drive: undefined,
      rpm: undefined,
      gear: undefined,
      cassetteAngle: undefined,
      wheelAngle: undefined,
      spinningOut: undefined,
      shiftWait: undefined,
      shiftRemaining: 0,
      shiftDuration: 0,
      shiftDepth: 0,
      stopFoot: 0,
      coastSide: undefined,
      coastOmega: 0,
      finish: undefined,
      stores: i ? fieldStores(i) : undefined,
      feed: undefined,
      nextFeed: undefined,
      checkTime: undefined,
      frameLoad: undefined,
      barLoad: undefined,
      strokeLoad: undefined,
      breathPhase: i ? undefined : 0,
      breathLoad: i ? undefined : 0,
      links: undefined,
      shifts: undefined,
    };
  });
  const group = byId.slice();
  const timing = new Float64Array(1301);
  const stats = {
    work: 0,
    revolutions: 0,
    pedalling: 0,
    coasting: 0,
    standing: 0,
    sheltered: 0,
    draftWork: 0,
    draftStart: 0,
    climbing: 0,
    topSpeed: 0,
    deliveries: 0,
    bottlesUsed: 0,
    gelsUsed: 0,
    limited: 0,
    efforts: 0,
    catches: 0,
    splits: [],
    first: 0,
  };
  let p = group[0],
    helper = null,
    job = "",
    supply = 4,
    mission = null,
    msgTime = 0;
  // Readouts share two centreline samples. Key by station so paused
  // rides, overtakes and jumps cannot reuse a stale distance.
  let lastFrom, lastTo, fromMetres, toMetres;
  function gapMetres(rider, origin = p) {
    if (origin.s !== lastFrom) {
      lastFrom = origin.s;
      fromMetres = courseMetres(lastFrom);
    }
    if (rider.s !== lastTo) {
      lastTo = rider.s;
      toMetres = courseMetres(lastTo);
    }
    return toMetres - fromMetres;
  }
  const state = {
    gapMetres,
    group,
    maxAdvance: null,
    p,
    stats,
    timing,
    support: () => ({ helper, job, supply, mission, ready: paceReady() }),
    gap() {
      const marker = Math.floor(p.s / 50);
      if (p.finish) return Math.max(0, p.finish - (timing[1300] || p.finish));
      if (!marker || !timing[marker]) return null;
      if (!timing[marker + 1]) return group[0] === p ? 0 : null;
      return Math.max(
        0,
        state.time -
          timing[marker] -
          (p.s / 50 - marker) * (timing[marker + 1] - timing[marker]),
      );
    },
    grid: start === "grid",
    countdown: 0,
    time: 0,
    power: 310,
    reserveForecast: () => reserveForecast(p),
    surfaceCost() {
      const rolling = rollingResistance(state.weather, p.x);
      const slope = grade(p.s) / travelScale(p.s, p.x);
      const normal = (p.mass + 8) * 9.81 * (1 - 0.5 * slope * slope);
      const watts = ((rolling - 0.004) * normal * p.v) / 0.97;
      return { rolling, watts };
    },
    water: 1,
    food: 1,
    bottles: 2,
    gels: 3,
    tuck: false,
    rank: 29,
    alert: "",
    get msg() {
      return helper ? raceNotice(state, state.support()) : state.alert;
    },
    weather: 0,
    wind: 0,
    brake: false,
    braking: 0,
    steer: 0,
    pointerSteer: null,
    trafficLane: null,
    direct: false,
    vergeSide: 0,
    vergeImpulse: 0,
    lineTarget: null,
    followId: null,
    climbTurn: null,
    turnRetry: 0,
    nextMove: 0,
    bridgeId: null,
    bridgeUntil: 0,
    bridgeTarget,
    draftGuide,
    windHint(air, guide) {
      if (guide?.status === "Traffic") return "Traffic";
      if (air.along <= 0) return "No wake";
      const sheltered = p.draft >= shelterTarget;
      // In manual riding, give a correction from the player's position.
      // The reachable band already accounts for the verge and other bikes.
      if (state.direct && state.followId == null && guide) {
        if (sheltered) return "Sheltered";
        if (guide.status) return guide.status;
        if (p.x < guide.low) return "Move right";
        if (p.x > guide.high) return "Move left";
        return "Hold line";
      }
      if (Math.abs(air.slope) < 0.085) return sheltered ? "Sheltered" : "Sit behind";
      const q = byId[state.followId];
      if (q && !q.finish && q.s > p.s) {
        if (p.draft < 0.32) {
          // Use the draft meter's measurement from this refresh. The hint
          // still works outside the meter's 2–13 m display window.
          const wheel = guide?.id === q.id ? guide : null;
          const ideal = wheel?.centre ?? q.x + wake(gapMetres(q), air.slope);
          if (Math.abs(ideal) > (wheel?.limit ?? lineLimit(p.s)) + 0.32)
            return "No room";
        }
        const row = state.relay;
        if (
          row &&
          row.line.at(row.off < 0 ? -1 : -2) === q.id &&
          Math.abs(row.step) > 0.2 &&
          sheltered
        )
          return "Echelon";
      }
      if (sheltered) return "Sheltered";
      return air.slope > 0 ? "Sit right" : "Sit left";
    },
  };
  if (saved) {
    const { riders, inventory, elapsed, effort, stores } = saved;
    // Stable ordering decides which wheel a tied rider sees first. Keep the
    // saved sequence independently of the permanent ID lookup. Partial
    // snapshots only patch the riders they contain.
    const complete = riders.length === group.length;
    for (let i = 0; i < riders.length; i++) {
      const q = riders[i];
      const rider = Object.assign(byId[q.id], q);
      if (complete) {
        group[i] = rider;
        if (rider === p && elapsed > 0) state.rank = i + 1;
      }
    }
    Object.assign(state, inventory, { time: elapsed, power: effort });
    supply = stores;
    if (saved.timing) timing.set(saved.timing);
    if (saved.stats) Object.assign(stats, saved.stats);
    else stats.first = elapsed;
    if (saved.stats?.draftWork == null) stats.draftStart = elapsed;
    helper = byId[saved.helperId] ?? null;
    job = helper ? saved.job : "";
    if (job === "supply") {
      // Older builds allowed requests while fully stocked.
      if (supply && (state.bottles < 2 || state.gels < 3))
        mission = saved.mission ?? newMission(false);
      else {
        job = "";
        helper = null;
      }
    }
  }
  function checkpoint() {
    const { food, water, bottles, gels, tuck } = state;
    return JSON.stringify({
      riders: group,
      stats,
      timing: Array.from(timing),
      inventory: {
        grid: state.grid,
        direct: state.direct,
        vergeSide: state.vergeSide,
        vergeImpulse: state.vergeImpulse,
        countdown: state.countdown,
        food,
        water,
        pendingWater: state.pendingWater,
        pendingFood: state.pendingFood,
        foodDelay: state.foodDelay,
        waterDelay: state.waterDelay,
        bottles,
        gels,
        tuck,
        followId: state.followId,
        climbTurn: state.climbTurn,
        turnRetry: state.turnRetry,
        nextMove: state.nextMove,
        relay: state.relay,
        pacerExit: state.pacerExit,
        scanAt: state.scanAt,
        bridgeId: state.bridgeId,
        bridgeUntil: state.bridgeUntil,
        weather: state.weather,
        wind: state.wind,
      },
      elapsed: state.time,
      effort: state.power,
      stores: supply,
      helperId: helper?.id,
      mission,
      job,
    });
  }
  function say(m) {
    state.alert = m;
    msgTime = 4;
  }
  state.teammates = byId.filter((q) => q !== p && !q.team);
  let tapDirection = 0,
    tapRemaining = 0;
  const nearby = {};
  function bridgeTarget(riders = group) {
    if (state.bridgeId !== null) return byId[state.bridgeId];
    if (
      mission ||
      state.brake ||
      state.steer ||
      state.lineTarget !== null ||
      p.feed ||
      p.finish ||
      p.v < 1 ||
      p.reserve < 0.16 ||
      grade(p.s) < -0.02
    )
      return null;
    let threat = null,
      nearest = null,
      nearestGap = Infinity;
    riderWindow(state, riders, 1.95, 42, nearby);
    for (let i = nearby.first; i < riders.length; i++) {
      const q = riders[i];
      if (q.previous < nearby.back) break;
      const gap = q.s - p.s;
      if (q.finish || gap < 1.95 || gap > 42) continue;
      if (gap < nearestGap) {
        nearestGap = gap;
        nearest = q;
      }
      if (
        q.attacking &&
        (q.id !== state.followId || gap > 6) &&
        gap < 32 &&
        q.v > p.v - 0.35 &&
        (!threat || q.s < threat.s)
      )
        threat = q;
    }
    return threat || (nearestGap >= 10 ? nearest : null);
  }
  function releaseBridge(message) {
    state.bridgeId = null;
    state.bridgeUntil = 0;
    p.passId = -1;
    p.passSide = 0;
    p.passUntil = 0;
    if (message) say(message);
  }
  function alongside(q, separation, metres) {
    const d = Math.abs(separation);
    if (d < 2.05) return true;
    // Five stations cover at least 2.05 m even on the tightest inner arc.
    if (d >= 5) return false;
    const rear = separation > 0 ? p : q;
    return rear.s >= 5 &&
      Math.abs(metres ?? gapMetres(q)) * Math.min(1, arcScale(rear.s, rear.x)) < 2.05;
  }
  function avoidWheel(guide, q) {
    if (q.x >= p.x) guide.high = Math.min(guide.high, q.x - 0.65);
    else guide.low = Math.max(guide.low, q.x + 0.65);
  }
  // The control and the preview use the same score. While previewing,
  // also collect clearance limits from the wheels alongside the player.
  function chooseWheel(
    slope, limit = lineLimit(p.s), guide = null, riders = group,
  ) {
    const offset = slope ? wake(2.7, slope) : 0;
    let best = Infinity,
      pick = null;
    // On this stage even the shortest 20-station span exceeds 13 m.
    riderWindow(state, riders, guide ? -5 : 2, 20, nearby);
    for (let i = nearby.first; i < riders.length; i++) {
      const q = riders[i];
      if (q.previous < nearby.back) break;
      if (q === p || q.finish) continue;
      const separation = q.s - p.s;
      const gap = separation >= 2 ? gapMetres(q) : 0;
      const eligible =
        gap >= 2 &&
        gap <= 13 &&
        !(q === helper && mission) &&
        q.id !== state.pacerExit?.id;
      let blocker = guide && alongside(q, separation, separation > 0 ? gap : undefined) ? q : null;
      if (eligible) {
        const centre = q.x + (slope ? wake(gap, slope) : 0);
        const side = Math.abs(centre - p.x);
        const cost =
          side > 2.4
            ? Infinity
            : q === helper && paceReady()
              ? -1
              : gap + side * 4 + edgeCost(q, offset, limit);
        if (cost < best) {
          if (guide) {
            // A displaced pick may still be alongside on the inside arc.
            blocker = pick && alongside(pick, pick.s - p.s, guide.gap) ? pick : null;
            guide.gap = gap;
            guide.centre = centre;
          }
          best = cost;
          pick = q;
        }
      }
      if (blocker) avoidWheel(guide, blocker);
    }
    return pick;
  }
  function draftGuide(air, riders = group) {
    if (
      !air ||
      air.along <= 0 ||
      p.finish ||
      state.rear ||
      state.bridgeId != null
    )
      return null;
    const limit = lineLimit(p.s);
    const lane = state.followId === null && state.trafficLane;
    const guide = {
      id: 0,
      gap: 0,
      limit,
      centre: 0,
      low: lane ? Math.max(-limit, lane.low) : -limit,
      high: lane ? Math.min(limit, lane.high) : limit,
      status: "",
    };
    const following = state.followId !== null;
    const q = following
      ? byId[state.followId]
      : chooseWheel(air.slope, limit, guide, riders);
    if (!q || q.finish) return null;
    guide.id = q.id;
    if (following) {
      guide.gap = gapMetres(q);
      if (guide.gap < 2 || guide.gap > 13) return null;
      guide.centre = q.x + (air.slope ? wake(guide.gap, air.slope) : 0);
    }
    const width = shelterWidth(guide.gap);
    const left = Math.max(-limit, guide.centre - width);
    const right = Math.min(limit, guide.centre + width);
    if (width < 0) guide.status = "Close gap";
    else if (left >= right) guide.status = "No room";
    else {
      if (following) {
        riderWindow(state, riders, -5, 5, nearby);
        for (let i = nearby.first; i < riders.length; i++) {
          const other = riders[i];
          if (other.previous < nearby.back) break;
          if (
            other !== p &&
            other !== q &&
            !other.finish &&
            alongside(other, other.s - p.s)
          )
            avoidWheel(guide, other);
        }
      }
      guide.low = Math.max(left, guide.low);
      guide.high = Math.min(right, guide.high);
      if (guide.low < guide.high) return guide;
      guide.status = "Traffic";
    }
    guide.low = guide.high = 0;
    return guide;
  }
  function action(c, expected) {
    // Radio commands name a rider. Reject stale or ineligible assignments
    // before changing any active chase, pacing agreement or delivery.
    const directed = (c === "KeyR" || c === "KeyB") && expected != null;
    const chosen =
      directed && Number.isInteger(expected) ? byId[expected] : null;
    if (directed) {
      if (
        !chosen ||
        chosen === p ||
        chosen.team ||
        chosen.finish ||
        !group.includes(chosen) ||
        p.finish
      )
        return false;
      const cancel =
        chosen === helper && job === (c === "KeyB" ? "supply" : "pace");
      if (
        !cancel &&
        (chosen.reserve <= 0.08 ||
          (c === "KeyB" &&
            (!supply || (state.bottles === 2 && state.gels === 3))))
      )
        return false;
    }
    if (c === "KeyD" || c === "KeyF") {
      const water = c === "KeyD",
        k = water ? "water" : "food",
        q = water ? "bottles" : "gels";
      if (state[k] > 0.92)
        return say(water ? "Already hydrated" : "Energy full");
      if (!state[q]) return say(supplyAdvice(state, water));
      if (p.feed && p.nextFeed) return say("Finish eating or drinking first");
      if (state.bridgeId !== null) releaseBridge();
      stats[water ? "bottlesUsed" : "gelsUsed"]++;
      state[q]--;
      // Reserve the dose now and start uptake when the hand reaches the mouth.
      const motion = {
        drink: water,
        slot: state[q],
        elapsed: 0,
        duration: water ? 4.1 : 3.15,
        // Wait for a moving left hand to reach the hood before lifting the right.
        delay: p.tops && p.tops < 0.5 ? p.tops / 3.2 : (p.posture || 0) / 2.5,
      };
      intake(
        state,
        motion,
        0.45,
        p.feed ? p.feed.duration - p.feed.elapsed : 0,
      );
      if (p.feed) p.nextFeed = motion;
      else p.feed = motion;
      return say(water ? "Bottle used" : "Gel taken");
    }
    if (c === "KeyA") {
      if (state.bridgeId !== null) return releaseBridge("Chase cancelled");
      const q = bridgeTarget();
      if (!q || (expected != null && expected !== q.id))
        return say("No move within reach");
      state.tuck = false;
      state.followId = null;
      state.bridgeId = q.id;
      state.bridgeUntil = state.time + 38;
      stats.efforts++;
      tapRemaining = 0;
      return say("Chasing #" + bib(q.id) + " · up to 580 W");
    }
    if (
      state.bridgeId !== null &&
      [
        "Sprint",
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Space",
        "KeyW",
        "KeyT",
        "KeyR",
        "KeyB",
      ].includes(c)
    ) {
      releaseBridge("Chase cancelled");
      if (c === "KeyW") return;
    }

    if (c === "Sprint" || c === "ArrowUp") {
      state.tuck = false;
      state.followId = null;
      tapRemaining = 0;
      return;
    }
    // A steering tap can begin and end between two display frames.
    if (c === "ArrowLeft" || c === "ArrowRight" || c === "Space") {
      // A second press on the same side is another deliberate correction.
      tapDirection = 0;
      tapRemaining = 0;
      if (state.followId !== null) {
        state.followId = null;
        if (state.alert.startsWith("Following #")) say("Wheel released");
      }
      return;
    }
    if (c === "KeyW") {
      tapRemaining = 0;
      if (state.followId !== null) {
        state.followId = null;
        return say("Wheel released");
      }
      const slope = state.wind ? airflow(p.s, p.v, state.wind).slope : 0;
      state.followId = chooseWheel(slope)?.id ?? null;
      if (state.followId === null) return say("No wheel within reach");
      say("Following #" + bib(state.followId));
    }
    if (c === "KeyT") state.tuck = !state.tuck;
    if (c === "KeyR" || c === "KeyB") {
      const task = c === "KeyB" ? "supply" : "pace";
      if (job === task && (!directed || chosen === helper)) {
        if (mission?.resumePace) {
          mission = null;
          job = "pace";
          return say("Supply cancelled · pacing");
        }
        const releasing = job === "pace" && state.followId === helper.id;
        endPull();
        helper = null;
        job = "";
        mission = null;
        return say(
          releasing ? "Pace ended · wheel released" : "Teammate released",
        );
      }
      if (task === "supply" && state.bottles === 2 && state.gels === 3)
        return say("Already fully stocked");
      if (task === "supply" && !supply) return say("Team supplies exhausted");
      const resume = job === "pace" && (!directed || chosen === helper);
      const cost = (q) =>
        Math.abs(q.s - p.s) +
        0.7 * Math.abs(q.x - p.x) +
        Math.max(0, 0.2 - q.reserve) * 25;
      let nextHelper = chosen;
      if (!chosen) {
        let best = Infinity;
        for (const q of group) {
          if (q === p || q.team || q.reserve <= 0.08 || q.finish) continue;
          const score = cost(q);
          if (score < best) {
            best = score;
            nextHelper = q;
          }
        }
      }
      if (helper !== nextHelper) endPull();
      helper = nextHelper;
      if (helper && state.pacerExit?.id === helper.id) state.pacerExit = null;
      if (!helper) {
        job = "";
        mission = null;
        return say("No teammate available");
      }
      job = task;
      mission = task === "supply" ? newMission(resume) : null;
      if (mission && directed) mission.assigned = true;
      if (mission && state.followId === helper.id) state.followId = null;
      say(task === "supply" ? "Supplies on the way" : "Teammate moving ahead");
    }
  }
  // Only a pacer actually leading the player needs to clear the line.
  // Wheel remains a manual choice, even if a replacement is already close.
  function endPull() {
    if (job !== "pace" || !helper) return;
    if (state.followId === helper.id) state.followId = null;
    if (!paceReady() || helper.finish || p.finish) return;
    state.pacerExit = {
      id: helper.id,
      line: [helper.id],
      start: state.time,
      x: helper.x,
      side: 0,
    };
  }

  function planExit(fastest) {
    const exit = state.pacerExit;
    if (!exit) return;
    const q = byId[exit.id];
    const gap = q.s - p.s;
    if (
      p.finish ||
      q.finish ||
      q === helper ||
      q.feed ||
      gap < -2.4 ||
      gap > 10 ||
      state.time - exit.start > 9 ||
      q.v < 2 ||
      grade(q.s) < -0.025 ||
      Math.abs(roadBend(q.s)) * q.v * q.v > 2.1
    ) {
      state.pacerExit = null;
      return;
    }
    if (exit.side) {
      // A rider can enter the channel during the two elbow flicks.
      // Hold the current line until it clears, without changing sides.
      exit.waiting = clearExit(group, q, p, fastest, exit.lane) === null;
      return;
    }
    const slope = state.wind ? airflow(q.s, q.v, state.wind).slope : 0;
    const preferred =
      Math.abs(q.x - p.x) > 0.38
        ? Math.sign(q.x - p.x)
        : Math.abs(slope) > 0.04
          ? -Math.sign(slope)
          : q.x > 0
            ? -1
            : 1;
    const width = Math.min(lineLimit(q.s), lineLimit(q.s + q.v * 2));
    const offset = preferred * 1.06;
    const first = p.x + offset,
      second = p.x - offset;
    const shift = preferred * (q.x - p.x);
    const lane = clearExit(
      group,
      q,
      p,
      fastest,
      Math.abs(first) <= width && shift >= -0.38 ? first : null,
      Math.abs(second) <= width && shift <= 0.38 ? second : null,
    );
    if (lane === null) return;
    exit.lane = lane;
    exit.side = lane === first ? preferred : -preferred;
    exit.signal = state.time;
    q.glanceAt = state.time;
    q.glanceYaw = -exit.side * 0.75;
  }

  function paceReady() {
    return (
      job === "pace" &&
      helper &&
      helper.s - p.s >= 2 &&
      helper.s - p.s <= 7 &&
      Math.abs(helper.x - p.x) < 1.55
    );
  }
  function newMission(resumePace) {
    return {
      elapsed: 0,
      duration: 2.4,
      side: 0,
      nextCheck: 0,
      regroup: state.time + 20,
      resumePace,
    };
  }
  function supplyTick(dt) {
    // When boxed in behind another domestique, let that teammate take
    // the delivery instead of burning reserve against a stationary gap.
    if (
      !mission.assigned &&
      state.time >= (mission.regroup ??= state.time + 20) &&
      !mission.elapsed
    ) {
      mission.regroup = state.time + 20;
      const gap = Math.abs(helper.s - p.s);
      if (gap > 2.2) {
        let best = gap - 0.85,
          candidate = null;
        for (const q of group) {
          if (q === p || q === helper || q.team || q.finish || q.reserve < 0.2)
            continue;
          const distance = Math.abs(q.s - p.s) + 0.25 * Math.abs(q.x - p.x);
          if (distance < best) {
            candidate = q;
            best = distance;
          }
        }
        if (candidate) {
          helper = candidate;
          mission.side = 0;
          if (state.followId === helper.id) state.followId = null;
        }
      }
    }

    const gap = helper.s - p.s,
      dx = helper.x - p.x;
    const near =
      Math.abs(gap) < 0.45 && Math.abs(dx) >= 0.63 && Math.abs(dx) < 1.16;
    if (near) mission.side = Math.sign(dx);
    else if (!mission.side || state.time >= mission.nextCheck) {
      mission.side = helperSide(group, p, helper, mission.side, lineLimit(p.s));
      mission.nextCheck = state.time + 2;
    }
    const steady =
      near &&
      Math.abs(helper.v - p.v) < 0.55 &&
      p.v > 1 &&
      !state.steer &&
      state.lineTarget === null &&
      !state.brake &&
      !p.feed &&
      !helper.feed &&
      !p.finish &&
      Math.abs(roadBend(p.s)) * p.v * p.v < 2.8;
    if (!steady) {
      mission.elapsed = 0;
      return;
    }
    mission.elapsed += dt;
    if (mission.elapsed < mission.duration) return;
    state.bottles = 2;
    state.gels = 3;
    supply--;
    stats.deliveries++;
    if (mission.resumePace) job = "pace";
    else {
      helper = null;
      job = "";
    }
    mission = null;
    say("Restocked · " + supply + " deliveries left");
  }
  const leaders = [],
    pilots = [],
    responders = [null],
    breakRiders = [],
    scores = new Float32Array(22);
  for (const rider of group)
    if (rider.id % 8 === 0) leaders[rider.team] = rider;
  // A crossing becomes final after the next sort resolves sub-step
  // finish times. Keep the whole field for results and rider lookups.
  let firstActive = 0;
  // The front of the group moves first. Pair the longitudinal snapshot
  // with the same instant across the road when sampling its wake.
  const entryX = new Float64Array(176);
  const entryMetres = new Float64Array(176);
  const insideScale = new Float64Array(176);
  // The field remains in entry order until the next tick. Reuse these
  // survey samples through the last force calculation before advancing.
  const entrySurvey = new Float64Array(176);
  const entryBend = new Float64Array(176);
  function driftFrom(ahead, behind, slope) {
    return slope ? wake(entryMetres[ahead.id] - entryMetres[behind.id], slope) : 0;
  }
  // Pick one nearby teammate for each protected rider. A spent rider peels off.
  function organize() {
    pilots.fill(null);
    breakRiders.fill(null);
    scores.fill(-Infinity);
    while (firstActive < group.length) {
      const q = group[firstActive];
      if (!q.finish || q.s !== length || q.v !== 0) break;
      q.previous = length;
      if (q === p) state.rank = firstActive + 1;
      firstActive++;
    }
    let fastest = 0;
    // Snapshot positions and rank in the same pass as team selection.
    for (let i = firstActive; i < group.length; i++) {
      const q = group[i];
      q.previous = q.s;
      entryX[q.id] = q.x;
      const f = surveyIndex(q.s), cell = Math.floor(f);
      entrySurvey[i] = f;
      const curvature = interpolate(bends, cell, f - cell);
      entryBend[i] = curvature;
      entryMetres[q.id] = q.s < 0 ? q.s : interpolate(roadDistances, cell, f - cell);
      // The grid and shortened first cell use unit travel scale.
      // Elsewhere keep at least the existing spacing on wider lines.
      insideScale[q.id] = cell
        ? clamp(1 + q.x * curvature, 0.82, 1)
        : 0;
      fastest = Math.max(fastest, q.v);
      if (q === p) state.rank = i + 1;
      if (!q.team || q.finish) continue;
      const leader = leaders[q.team];
      // The group is sorted front to back. Remember the furthest teammate
      // still clear after an early attack, including after their surge ends.
      if (q.launched && q.s < 48500 && q.s > leader.s + 10) {
        breakRiders[q.team] ??= q;
        continue;
      }
      // Release the captain before the summit sprint. Keep the player's
      // own radio orders independent of rival team tactics.
      if (leader.s >= 64750 || q.reserve < 0.18 || q.attackUntil > state.time)
        continue;
      if (
        q.feed ||
        q === leader ||
        leader.finish ||
        leader.attackUntil > state.time
      )
        continue;
      const gap = q.s - leader.s;
      if (gap < -14 || gap > 18) continue;
      const score =
        q.strength +
        q.reserve -
        Math.abs(gap - 2.7) * 0.105 +
        (q.pulling ? 0.55 : 0);
      if (score > scores[q.team]) {
        pilots[q.team] = q;
        scores[q.team] = score;
      }
    }
    return fastest;
  }
  const planClimb = climbPlanner({ grade, roadBend, shoulder });
  const planTurns = relayPlanner({
    grade,
    roadBend,
    shoulder,
    airflow,
    clamp,
    wake,
  });
  const windSample = {};
  const leverRamp = {};
  const lane = { low: 0, high: 0, limit: 0 };
  // Reuse the scan result. The caller consumes it before the next rider.
  const contact = { paint: null, metres: 0, speedResponse: 0, sideLoad: 0, brakeGrip: 1, edgeSpeed: 0, edgeLoss: 0 };
  const traffic = {
    draft: 0,
    limit: 0,
    target: 0,
    blocking: false,
    obstacle: null,
    tow: null,
    towLine: 0,
    towGap: Infinity,
    low: 0,
    high: 0,
    mergeLimit: Infinity,
    edge: Infinity,
    squeeze: false,
  };
  // Both neighbours ahead and passing wheels behind constrain steering.
  function reserveLane(x, other) {
    if (other < x) {
      traffic.low = Math.max(traffic.low, other + 0.66);
      if (x < 0 && -other > traffic.edge) traffic.squeeze = true;
    } else {
      traffic.high = Math.min(traffic.high, other - 0.66);
      if (other > x && x > 0 && other > traffic.edge) traffic.squeeze = true;
    }
  }
  // Riders are stepped front to back. The wheel ahead has already
  // started braking this tick. Anticipate its speed over the next
  // fraction of a second so braking does not amplify down the line.
  const braking = new Float64Array(176);
  const applied = new Float64Array(176);
  const entrySpeed = new Float64Array(176);
  function scanRoad(
    i, r, airState, cornering, traction, lateral, extended, metres, cell, fraction,
  ) {
    // Only AI and explicitly selected assists plan a braking point.
    const unassisted = r === p && manualBraking(state);
    const v = r.v,
      margin = 0.5 * (1 - traction),
      slope = airState?.slope ?? 0;
    const ahead =
      Math.abs(r.x) > 1
        ? Math.min(shoulder(r.s + v * 1.5), shoulder(r.s + v * 3)) - 0.61
        : lateral;
    traffic.low = -lateral;
    traffic.high = lateral;
    traffic.edge = ahead < lateral ? ahead : Infinity;
    traffic.squeeze = false;
    traffic.mergeLimit = Infinity;
    // All candidate wheels share the same crosswind at following distance.
    // Delay the Wasm call until there is a wheel worth scoring.
    let offset, straightLimit;
    const canDraft = !airState || airState.along > 0;
    const arc = insideScale[r.id];
    // A wake can extend past the usual flank only on its downwind side.
    // Bound the signed lateral gap once for all wheels in this scan.
    const minOffset = slope < 0 ? -flankReach - maxDrift : -flankReach;
    const maxOffset = slope > 0 ? flankReach + maxDrift : flankReach;
    let sampledGap = slope ? 1 : Infinity,
      drift = 0;
    let emergency = 0,
      passingBrake = 0,
      passRoom = 0,
      draft = 0,
      total = 0,
      left = 0,
      right = 0,
      limit = unassisted ? Infinity : traction * bendLimitAt(cell, fraction, r.x),
      target = r.x,
      towLine = r.x,
      towGap = Infinity,
      blocking = false,
      obstacle = null,
      wheel = Infinity,
      tow = null;
    for (let j = i - 1; j >= firstActive; j--) {
      const q = group[j];
      if (q.finish) {
        // Everyone already across the line before the tick is at the
        // front. A rider crossing during this tick may still have company.
        if (q.previous === length) break;
        continue;
      }
      const d = q.previous - r.s;
      const gap = entryMetres[q.id] - metres;
      // The roll-out grid keeps unit spacing until the rider clears
      // the shortened first cell, just like wheel travel and clearance.
      const followGap = arc ? gap : d;
      if (followGap > scanDistance) break;
      const room = arc ? Math.min(d, gap * arc) : d;
      if (room > 13 && (tow || blocking || !r.team)) break;
      const dx = r.x - q.x;
      const w = Math.abs(dx);
      // Keep a passing lane beside a stopped wheel if moving back
      // behind it would leave too little distance to brake. Reuse the
      // existing forward scan and leave manual steering unchanged.
      if (
        (room < 7 || (room <= 13 && !unassisted && q.v < 2 && w >= 0.66)) &&
        needsClearance(room, w, v - q.v, extended)
      ) {
        reserveLane(r.x, q.x);
        // Stagger adjacent wheels before a narrowing verge forces a merge.
        if (
          ahead < lateral &&
          Math.max(Math.abs(q.x), Math.abs(r.x)) > ahead &&
          Math.min(Math.abs(q.x), Math.abs(r.x)) + 0.69 > ahead &&
          q.x * r.x > 0 &&
          w >= 0.64
        ) {
          traffic.mergeLimit = Math.min(
            traffic.mergeLimit,
            Math.max(0, q.v + (room - 2.25) * 0.72),
          );
        }
      }
      // Keep physical clearance in wheel coordinates, independently
      // of the downwind shelter and the rider's desired line.
      // The wake starts one metre behind the bike. Beyond 13 m only
      // a possible tow needs the drift, never the bunch shelter sum.
      // Only a teammate already being followed earns both bonuses.
      // Skip scoring if even that would tie or lose. Keep checking safety.
      const candidate =
        !blocking &&
        followGap > 2.25 &&
        followGap - maxTowBonus < wheel &&
        w < Math.min(3.7, 0.8 + followGap * 0.25);
      const sheltering = canDraft && gap > 1 && gap < 13;
      const wakeGap = sheltering ? r.x - entryX[q.id] : dx;
      if (!candidate && !sheltering && w >= 0.66) continue;
      // Gaps increase through this scan. Tied wheels share the same drift,
      // and after saturation every more distant wheel has that drift too.
      if (gap > sampledGap && (sheltering || candidate)) {
        // A wheel may have changed lanes since the wake snapshot.
        // Always check live braking clearance and possible tows.
        if (
          !candidate && w >= 0.66 &&
          (wakeGap < minOffset || wakeGap > maxOffset)
        ) continue;
        drift = wake(gap, slope);
        sampledGap = Math.abs(drift) === maxDrift ? Infinity : gap;
      }
      const wakeOffset = wakeGap - drift;
      const miss = Math.abs(wakeOffset);
      // Reuse the traffic scan. Count depth along the wind direction
      // and weight neighbouring files most strongly about a metre away.
      if (sheltering && miss < flankReach) {
        // A wheel coming alongside loses the last metre of shelter
        // progressively, with zero slope at both ends of the transition.
        const tail = gap - 1;
        const overlap = tail >= 1 ? 1 : tail * tail * (3 - 2 * tail);
        if (miss < 1.1) {
          const reduction = shelter(gap, miss) * overlap;
          draft = Math.max(draft, reduction);
          total += reduction;
        }
        const flank =
          (overlap * (1 - gap / 13) * miss * (flankReach - miss)) / 1.21;
        if (wakeOffset > 0) left += flank;
        else right += flank;
      }
      if (w < 0.66) {
        const approach = Math.max(0, v - q.v);
        // Use start-of-step speeds for both riders. The leader has
        // already moved, so using its final speed amplifies braking.
        if (room < 13 && (applied[q.id] > 1 || v > q.v + 0.35)) {
          const closing = Math.max(0, v - entrySpeed[q.id]);
          // Budget space for the next step and a standing wheel. Start
          // matching speed while there is still room to pass.
          const safeGap = room - Math.min(0.55, 0.16 * closing);
          // Keep the full response to a braking wheel, including a
          // chain reaction through the bunch. On a steady wheel, defer
          // intervention until the player needs the stopping distance.
          let guard = 1;
          if (unassisted && state.direct && !applied[q.id]) {
            straightLimit ??= brakeLimit(traction, state.tuck ? r.posture : 0);
            guard = approachGuard(room, closing, straightLimit);
          }
          if (guard) {
            const demand = wheelBrake(v, entrySpeed[q.id], safeGap, applied[q.id]);
            emergency = Math.max(emergency, guard * demand);
            if (unassisted) {
              // Count only separation the player is already creating.
              // A leader moving into the same lane consumes that speed.
              if (guard < 1 && q.v > 2 && dx * r.crossSpeed > 0) {
                const side = Math.sign(dx);
                const separating = side * r.crossSpeed - Math.max(0, side * q.crossSpeed);
                const remaining = 0.66 - w;
                const eased = passingGuard(guard, remaining, separating);
                if (eased < guard) {
                  passRoom = Math.max(passRoom, remaining);
                  guard = eased;
                }
              }
              passingBrake = Math.max(passingBrake, guard * demand);
            }
          }
        }
        // Leave room to coast when the next wheel reaches the exit first.
        if (!unassisted && cornering && room < 8)
          limit = Math.min(
            limit,
            Math.max(
              0,
              q.v +
                (room - 3.5 - (1 - traction)) * 0.49 -
                braking[q.id] * clamp((5 - room) * 0.15, 0, 0.3),
            ),
          );
        // Stay off the pedals while rolling up to a nearly stopped wheel.
        // Allow just enough speed to close the last few centimetres.
        if (q.v < 2 && room < 2.6 && v > q.v)
          limit = Math.min(limit, Math.max(0, q.v + (room - 2.2) * 0.8));
        if (!obstacle && room < 2.45 + approach * 1.25) obstacle = q;
        // Allow a longer braking margin when the tyres have less grip,
        // including while peeling out of a slowing line to pass.
        if (room < 2.25 + margin + approach * 0.45) {
          blocking = true;
          limit = Math.min(limit, Math.max(0, q.v + (room - 2.16 - margin) * 2));
          target = r.x;
          continue;
        }
      }
      if (candidate) {
        offset ??= slope ? wake(2.7, slope) : 0;
        const line = q.x + drift;
        const cost =
          followGap +
          3 * (slope ? Math.abs(r.x - line) : w) +
          edgeCost(q, offset, lateral) -
          (r.team === q.team ? teamBonus : 0) -
          (r.wheelId === q.id ? wheelBonus : 0);
        if (cost < wheel) {
          // Keep room downwind when forming an echelon near the verge.
          target = towLine =
            slope && r !== p
              ? clamp(line, -lateral + 0.32, lateral - 0.32)
              : line;
          wheel = cost;
          tow = q;
          towGap = followGap;
        }
      }
    }
    traffic.straightLimit = straightLimit;
    traffic.emergency = emergency;
    if (r === p) {
      traffic.passingBrake = passingBrake;
      traffic.passRoom = passRoom;
    }
    traffic.draft =
      total > draft || (left && right && draft)
        ? bunchShelter(draft, total, left, right)
        : draft;
    traffic.limit = limit;
    traffic.target = target;
    traffic.blocking = blocking;
    traffic.obstacle = obstacle;
    traffic.tow = tow;
    traffic.towLine = towLine;
    // Rank the wheel and match its speed using the same physical gap.
    // Stage markers can be stretched or compressed relative to the road.
    traffic.towGap = towGap;
    return traffic;
  }
  // Riders move front to back. Record attacks after each rider moves so
  // responders see this step's watts and never chase a finisher. A rider
  // beyond range stays out of range for everyone further back.
  const attacks = new Array(byId.length);
  let firstAttack = 0,
    attackCount = 0;
  function leadingAttack(r) {
    while (
      firstAttack < attackCount &&
      attacks[firstAttack].previous - r.s > scanDistance
    )
      firstAttack++;
    for (let i = firstAttack; i < attackCount; i++) {
      const q = attacks[i];
      if (q.previous - r.s <= 1.5) break;
      if (q.team !== r.team) return q;
    }
    return null;
  }

  function tick(dt, runOut = false, crossings) {
    if (p.finish && !runOut) return;
    const timedBrake = state.brakeTiming && dt > 0;
    if (timedBrake) timedLever(p, state.brakeTiming, dt, leverRamp);
    const brakeInput = timedBrake ? leverRamp.input : state.brake;
    // Hold the selected pace in reserve so sprinting never changes a saved setting.
    const requestedWatts = state.sprinting && !brakeInput ? 720 : state.power;
    const traction = roadGrip(state.weather);
    const frequency = 10,
      decay = Math.exp(-dt * frequency);
    state.time += dt;
    const launchTraffic = state.grid && state.time < 30;
    const effortDecay = barLoadDecay(dt);
    if (p.feed) {
      p.feed.elapsed += dt;
      if (p.feed.elapsed >= p.feed.duration) {
        // Uptake already includes the fractional step past the queue
        // boundary. Keep the next reach on that same clock.
        if (p.nextFeed) p.nextFeed.elapsed = p.feed.elapsed - p.feed.duration;
        p.feed = p.nextFeed ?? null;
        p.nextFeed = null;
      }
    }
    if (msgTime >= 0 && (msgTime -= dt) < 0) state.alert = "";
    orderField(group, firstActive);
    const fastest = organize();
    firstAttack = attackCount = 0;
    const priorTurn = state.climbTurn;
    planClimb(state, byId, pilots, fastest);
    const turn = state.climbTurn;
    // Assign once before anyone moves. A helper behind the captain cannot
    // shield them, and a distant helper may already be ahead of the attack.
    for (let team = 1; team < leaders.length; team++) {
      const captain = leaders[team],
        pilot = pilots[team];
      const gap = pilot ? pilot.s - captain.s : 0;
      const canPull =
        pilot &&
        (captain.s < 48500 || (gap >= 1.65 && gap <= 6.5 && !captain.chasing));
      responders[team] = canPull ? pilot : captain;
    }
    if (
      turn &&
      !priorTurn &&
      !helper &&
      msgTime < 0 &&
      Math.abs(p.s - byId[turn.captain].s) < 80
    )
      say(
        "Pace rising · #" +
          bib(turn.pacer) +
          " for #" +
          bib(turn.captain),
      );
    planTurns(state, byId, pilots);
    // Once the captain is home, domestiques race for their own places.
    if (p.finish && helper) {
      helper = mission = null;
      job = "";
    }
    if (helper) {
      if (helper.reserve < 0.02 || helper.finish) {
        endPull();
        helper = null;
        job = "";
        say("Teammate dropped");
        mission = null;
      } else if (mission) supplyTick(dt);
    }
    planExit(fastest);
    if (mission?.elapsed > 0) {
      state.alert = "";
      msgTime = 0;
    }
    let maxAdvance = 0;
    for (let i = firstActive; i < group.length; i++) {
      let r = group[i];
      if (r.finish) continue;
      // Both grade samples are exactly three cells from this position.
      // Reuse the interpolation fraction except at clamped route ends.
      const f = entrySurvey[i],
        curvature = entryBend[i],
        cell = Math.floor(f),
        fraction = f - cell,
        metresAtEntry = entryMetres[r.id],
        heightIndex = cell * 3 + 2;
      const g = cell >= 3 && cell < roadDistances.length - 4
        ? (interpolate(road, heightIndex + 9, fraction, 3) -
            interpolate(road, heightIndex - 9, fraction, 3)) / 30
        : grade(r.s);
      const v = r.v,
        me = r === p,
        station = Math.round(f),
        cornering = (g < -0.025 && tightTurn[station]) || roundabout(r.s);
      const rolling = state.weather
        ? rollingResistance(state.weather, r.x)
        : 0.004;
      const altitude = interpolate(road, heightIndex, fraction, 3);
      const density = 1.225 * Math.exp(-altitude / 9000);
      const airState = state.wind
        ? airflowAt(cell, fraction, v, state.wind, windSample, r.crossSpeed)
        : null;
      const slope = airState?.slope ?? 0;
      const airDelta = airState?.delta ?? 0;
      const leader = leaders[r.team],
        pilot = pilots[r.team];
      const setting = turn && turn.pacer === r.id;
      const protectedWheel = turn && turn.captain === r.id && !turn.launched;
      r.pulling = pilot === r && g >= -0.01;
      // An attack has to be launched from a competitive position, on
      // an open road. Losing contact is a chase, even at very high effort.
      const opening =
        state.grid &&
        state.time < 24 &&
        r.s > 16 &&
        r.s < 170 &&
        r !== leader &&
        r.strength > 4.62 &&
        v > 5;
      if (
        r.team &&
        !r.launched &&
        !r.feed &&
        state.time >= state.nextMove &&
        (!protectedWheel ||
          (turn.exit !== null && Math.abs(byId[turn.pacer].x - r.x) > 0.86)) &&
        (opening || (g > 0.023 && r.s > 350)) &&
        r.s < 63950 &&
        Math.abs(curvature) * v * v < 2.7
      ) {
        const final = r === leader;
        const front = group[0].s - r.s;
        const window = final
          ? r.s >= attackStation(r.team) &&
            (front < 95 || i < 9) &&
            i < 14 &&
            r.reserve > 0.22
          : !breakRiders[r.team] &&
            r.s < 5800 &&
            (opening || r.s >= 350 + ((r.id * 431) % 3100)) &&
            front < 46 &&
            i < 19 &&
            r.reserve > 0.52 &&
            r.strength > 4.12;
        // A lone chase across empty road is not a jump out of a bunch.
        const inGroup =
          (i > 0 && group[i - 1].previous - r.s < 13) ||
          group[i + 1]?.previous > r.s - 13;
        if (window && inGroup) {
          // From the grid a wheel pulling away beyond the merge
          // window leaves room to move. Keep extra space when closing.
          let boxed = false;
          for (let j = i - 1; j >= 0 && group[j].previous - r.s < 4; j--) {
            if (opening && group[j].v >= v && group[j].previous - r.s > 3.25)
              continue;
            if (
              Math.abs(group[j].x - r.x) < 0.72 ||
              (group[j].team === r.team && group[j].id !== turn?.pacer)
            ) {
              boxed = true;
              break;
            }
          }
          if (!boxed) {
            if (protectedWheel) turn.launched = state.time;
            r.launched = true;
            r.attackUntil = state.time + (final ? 27 : 42);
            state.nextMove = state.time + (final ? 20 : 35);
            if (!helper && msgTime < 0 && Math.abs(p.s - r.s) < 100)
              say("Attack · #" + bib(r.id));
          }
        }
      }
      // Use the posture at step entry for both wind load and wheel work.
      const lean = r.brakeLoad && r.steerLoad == null
        ? Math.atan(curvature * v * v / 9.81)
        : 0;
      const area = dragArea(r, lean);
      const attacking = r.attackUntil > state.time;
      r.attacking = attacking;
      r.chasing = false;
      r.bridging = false;
      const lateral = lineLimitAt(f, cell);
      const extended = cornering || launchTraffic;
      let { draft, limit, target, blocking, obstacle, tow, towLine, towGap } =
        scanRoad(
          i, r, airState, cornering, traction, lateral, extended, metresAtEntry, cell, fraction,
        );
      const exposed = 0.5 * density * area;
      const air = exposed * (1 - draft);
      // Conserve effort before the Portet. A rider who launched an early
      // break keeps riding at race pace after the initial acceleration.
      const easing = r.s < 15000 ? 4.27 : r.s < 48500 ? 4.39 : 5;
      const tempo = r.launched ? r.strength : Math.min(r.strength, easing);
      // Manual effort and steep descents each set their own power below.
      const descending = !me && g < -0.035;
      let watts = 0;
      if (!me && !descending)
        watts =
          (tempo +
            0.22 * Math.sin(state.time * 0.017 + r.id) +
            0.12 * Math.sin(r.s / 400 + r.id)) *
          r.mass;
      if (r.team && g >= -0.01) {
        // Commit to the same rival for a few seconds through a brief
        // obstruction. Only the team's pilot or an isolated leader reacts.
        let threat = responders[r.team] === r ? leadingAttack(r) : null;
        const upRoad = breakRiders[r.team];
        // Let another team close the gap if our rider is already in the
        // move. A rival riding clear of that teammate warrants a fresh chase.
        const marked = r.markId >= 0 ? byId[r.markId] : null;
        if (
          marked &&
          !marked.finish &&
          marked.previous - r.s > 1.6 &&
          marked.previous - r.s < 36 &&
          state.time < r.markUntil
        )
          threat = marked;
        const covered =
          upRoad && threat && upRoad.previous >= threat.previous - 6;
        const eligible = !r.feed && !covered && responders[r.team] === r;
        if (!eligible || attacking || r.reserve <= 0.16) r.markId = -1;
        else {
          if (threat) {
            if (r.markId !== threat.id) {
              r.markId = threat.id;
              r.reactAt = state.time + 0.55 + (r.id % 9) * 0.12;
            }
            if (threat.attacking || (threat === p && threat.watts > 470))
              r.markUntil = state.time + 4;
            if (state.time < r.reactAt) threat = null;
          } else r.markId = -1;
        }
        if (attacking) {
          watts += r === leader ? 158 : 185;
          if (!blocking && draft > 0.08) target = r.x > 0 ? 2.2 : -2.2;
        } else if (threat && r.reserve > 0.16 && eligible) {
          r.chasing = true;
          if (r.s >= 48500) {
            const gap = threat.previous - r.s;
            // Spend reserve while the gap opens and settle onto the wheel
            // as it closes. Avoid dragging the pacer clear of their captain.
            const effort = Math.min(1, (r.reserve - 0.16) / 0.25);
            const ceiling =
              r === leader
                ? watts + effort * 152
                : watts + effort * Math.min(198, 6.65 * r.mass - watts);
            watts = bridge(
              v,
              r.mass,
              g,
              air,
              gap,
              threat.v,
              ceiling,
              airDelta,
              rolling,
            );
            if (r.pulling) {
              const stretch = r.s - leader.previous - 3.2;
              watts = Math.max(0, watts - Math.max(0, stretch) * 36);
            }
            if (!blocking) target = threat.x + driftFrom(threat, r, slope);
          } else {
            watts += 108;
            if (!blocking) target = threat.x;
          }
        } else if (
          r === leader &&
          r.s >= 48500 &&
          pilot?.chasing &&
          responders[r.team] === pilot &&
          !blocking
        ) {
          const gap = pilot.previous - r.s;
          const budget = watts + 148 * Math.min(1, r.reserve * 3);
          watts = follow(
            v,
            r.mass,
            g,
            air,
            gap,
            pilot.v - v,
            budget,
            airDelta,
            rolling,
          );
          // Match the helper's acceleration before a gap opens. As the
          // captain enters the draft, credit only the extra shelter over
          // the pilot, who may already be following another wheel.
          const match =
            (pilot.watts * r.mass) / pilot.mass +
            shelterPower(exposed, v, airDelta, (pilot.draft || 0) - draft);
          watts = Math.min(
            budget,
            Math.max(watts, match + 18 * (gap - 2.8) + 54 * (pilot.v - v)),
          );
          target = pilot.x + driftFrom(pilot, r, slope);
          r.wheelId = pilot.id;
        } else if (setting) {
          if (turn.exit === null) {
            const gap = leader.previous + 2.85 - r.s;
            watts = clamp(
              5.35 * r.mass + gap * 24 + (leader.v - v) * 52,
              180,
              490,
            );
            target = r.x;
          } else {
            target = turn.exit;
            const clear = turn.launched || Math.abs(leader.x - r.x) > 0.8;
            watts = clear
              ? Math.min(220, r.mass * 2.8)
              : leader.strength * r.mass;
          }
        } else if (protectedWheel) {
          const gap = pilot.previous - r.s;
          target =
            turn.exit === null
              ? pilot.x + clamp(driftFrom(pilot, r, slope), -0.3, 0.3)
              : turn.line;
          watts = follow(
            v,
            r.mass,
            g,
            air,
            gap,
            pilot.v - v,
            r.mass * 5.6,
            airDelta,
            rolling,
          );
        } else if (r.pulling) {
          const gap = leader.s + 2.75 - r.s;
          watts = clamp(
            Math.min(easing, leader.strength) * r.mass +
              30 +
              gap * 22 +
              (leader.v - v) * 52,
            110,
            490,
          );
          if (!blocking)
            target = gap > 1.7 ? leader.x + (leader.x > 0 ? -1 : 1) : leader.x;
        } else if (
          r === leader &&
          pilot &&
          pilot.s > r.s + 1.9 &&
          pilot.s < r.s + 10 &&
          !blocking
        ) {
          target = pilot.x + driftFrom(pilot, r, slope);
          watts += clamp(
            (pilot.s - r.s - 2.8) * 14 + (pilot.v - v) * 38,
            -55,
            55,
          );
        } else if (draft > 0.2 && r !== leader) watts -= 24;
      }
      r.wheelId = tow?.id ?? -1;
      // Match a reachable wheel, without tying the field to the player.
      // Protected riders can ride through a slow group on the last climb.
      if (
        r.team &&
        tow &&
        !blocking &&
        !attacking &&
        !r.pulling &&
        !setting &&
        !r.chasing &&
        !(r === leader && pilot) &&
        r.s < 64200 &&
        !tow.attacking
      ) {
        // Downhill effort replaces normal following power. Within
        // seven metres there is no bridge to score, only a line to hold.
        const bridgeDistance = 7;
        if (descending && towGap <= bridgeDistance) {
          target = towLine;
        } else {
          const strength = tempo * r.mass;
          const speedDiff = tow.v - v;
          const budget =
            strength + Math.min(1, r.reserve * 3) * (r === leader ? 45 : 32);
          const request = follow(
            v,
            r.mass,
            g,
            air,
            towGap,
            speedDiff,
            budget,
            airDelta,
            rolling,
          );
          const floor =
            g < -0.01
              ? 0
              : strength * (r === leader && r.s > 49000 ? 0.97 : 0.85);
          if (request >= floor || towGap > 4) {
            watts = Math.max(floor, request);
            r.bridging = towGap > bridgeDistance && watts > strength;
            target = towLine;
          } else if (towGap < 4 && speedDiff < -0.08) {
            obstacle ??= tow;
            target = r.x;
          }
        }
      }
      if (
        !me &&
        r.s >= 64000 &&
        !attacking &&
        !r.pulling &&
        (r.team || p.finish || (r !== helper && r.id > 2))
      ) {
        const unsafe = Math.abs(curvature) * v * v > 2.7 * traction;
        watts = summitEffort(
          r,
          state.time,
          watts,
          draft,
          blocking,
          unsafe,
          finishPower,
        );
      }
      if (!me) watts = Math.min(watts, 348 + Math.min(1, r.reserve * 10) * 320);
      if (descending) {
        // Drive out of the bend, then settle back into the tuck.
        watts = v > 16 ? 0 : 175 + 70 * clamp((14 - v) / 3, 0, 1);
        // On a descent use soft braking to keep a safe interval. Pedal
        // through the exit if the rider ahead is opening a gap.
        if (r.team && tow && !blocking && tow.v > v - 3) {
          const safe =
            2.7 +
            Math.max(0, v - 8) * 0.14 +
            (cornering ? 2 * (1 - traction) : 0);
          const excess = towGap - safe;
          if (excess < 2)
            limit = Math.min(limit, Math.max(0, tow.v + excess * 0.5));
          watts = downhillEffort(tow, v, excess, 320);
        }
      }
      let factor = 1;
      let held = dt, intent = 0;
      if (me) {
        // Direct control preserves heading after release. A minimum pulse
        // would keep turning the bike after the key or thumb has lifted.
        // Only the assisted line controller needs time to move and settle.
        if (state.direct || state.pointerSteer !== null) {
          tapRemaining = tapDirection = 0;
        } else if (state.steer && state.steer !== tapDirection) {
          tapDirection = state.steer;
          tapRemaining = 0.16;
        }
        const dragging = state.lineTarget !== null;
        if (dragging || brakeInput || state.followId !== null)
          tapRemaining = 0;
        intent =
          state.steer || (tapRemaining > 0.0001 ? tapDirection : 0);
        if (!dragging && !state.steer) held = Math.min(dt, tapRemaining);
        tapRemaining = Math.max(0, tapRemaining - dt);
        if (!intent) tapDirection = 0;
        target = dragging ? state.lineTarget : r.x + intent * 1.5;
        watts = Math.min(
          requestedWatts,
          state.tuck ? 220 : 720,
          playerCeiling(r.reserve),
        );
        if (state.bridgeId !== null) {
          const q = byId[state.bridgeId];
          const gap = q ? q.previous - r.s : Infinity;
          if (
            dragging ||
            brakeInput ||
            intent ||
            mission ||
            p.feed ||
            state.tuck
          )
            releaseBridge("Chase cancelled");
          else if (
            !q ||
            q.finish ||
            gap > 55 ||
            gap < 1.5 ||
            state.time > state.bridgeUntil ||
            g < -0.035
          )
            releaseBridge("Chase ended");
          else if (r.reserve <= 0.1) releaseBridge("Chase ended · recover");
          else if (
            gap <= 4.2 &&
            Math.abs(
              clamp(q.x + driftFrom(q, r, slope), -lateral, lateral) -
                r.x,
            ) < 0.72 &&
            Math.abs(v - q.v) < 0.86
          ) {
            stats.catches++;
            state.followId = q.id;
            releaseBridge("On wheel #" + bib(q.id));
          } else {
            const budget = Math.min(
              580,
              337 + Math.max(0, r.reserve - 0.1) * 1250,
            );
            watts = bridge(
              v,
              r.mass,
              g,
              air,
              gap,
              q.v,
              budget,
              airDelta,
              rolling,
            );
            target = q.x + driftFrom(q, r, slope);
            limit = Math.min(
              limit,
              Math.max(0, q.v + clamp((gap - 2.65) * 0.57, -0.45, 2.05)),
            );
          }
        }
        factor = nutritionFactor(state);
        watts *= factor;
        if (dragging || state.steer || brakeInput) state.followId = null;
        if (state.followId !== null) {
          const q = byId[state.followId];
          const gap = q && !q.finish ? entryMetres[q.id] - metresAtEntry : Infinity;
          if (gap > 16 || gap < 1.45 || q.previous - r.s < 1.45) {
            state.followId = null;
            say("Wheel lost");
          } else {
            // The selected wattage stays a ceiling. No speed or position snaps.
            const ceiling = watts;
            watts = follow(
              v,
              r.mass,
              g,
              air,
              gap,
              q.v - v,
              watts,
              airDelta,
              rolling,
            );
            if (g < -0.035)
              watts = Math.max(watts, downhillEffort(q, v, gap - 2.8, ceiling));
            target = q.x + driftFrom(q, r, slope);
            limit = Math.min(limit, Math.max(0, q.v + (gap - 2.55) * 0.6));
          }
        }
        if (brakeInput) watts = 0;
      } else if (state.pacerExit?.id === r.id) {
        // Keep driving until the captain has a clean line through.
        const exit = state.pacerExit;
        const moving = exit.side && state.time - exit.signal >= 0.96;
        target = exit.waiting ? r.x : moving ? exit.lane : exit.x;
        const clear = moving && !exit.waiting && exit.side * (r.x - p.x) > 0.78;
        const desired =
          p.v +
          (clear ? -1.35 : clamp((p.previous + 2.75 - r.s) * 0.6, -0.35, 0.75));
        if (!blocking) {
          watts = clamp(
            ((p.watts ?? requestedWatts) * r.mass) / p.mass +
              (desired - v) * 155 +
              shelterPower(exposed, v, airDelta, (p.draft || 0) - draft),
            0,
            460,
          );
          if (clear) limit = Math.min(limit, Math.max(1, desired + 0.25));
        }
      } else if (!p.finish && !r.team && (r === helper || r.id <= 2)) {
        // Two domestiques try to stay on the protected rider's wheel.
        // If the captain surges they can lose contact and need time to return.
        const active = r === helper,
          pace = active && job === "pace";
        const gap = pace ? 2.75 : active ? 0 : r.id === 1 ? -2.9 : -5.6;
        const delta = p.previous - r.s + gap;
        const pacingWheel = pace && state.followId === r.id;
        const effort =
          ((pacingWheel
            ? Math.min(requestedWatts, state.tuck ? 220 : 720)
            : (p.watts ?? requestedWatts)) *
            r.mass) /
          p.mass;
        if (!blocking) {
          if (!pace && (active || r.s - p.previous > -2.2))
            target = p.x + (p.x > 0 ? -1 : 1);
          else if (pace && delta > 1.3) target = p.x + (p.x > 0 ? -1 : 1);
          else
            target = p.x + (pace ? 0 : driftFrom(p, r, slope));
        }
        watts = clamp(
          effort +
            shelterPower(exposed, v, airDelta, (p.draft || 0) - draft) +
            delta * 28 +
            (p.v - v) * 68,
          0,
          Math.min(
            active ? 560 : 422,
            345 + Math.max(0, r.reserve - 0.08) * 480,
          ),
        );
        // A domestique slowing for the captain must not brake the whole
        // group behind them. Keep riding until a clear channel opens up.
        let queue = false;
        if (active && r.s > p.previous + 1) {
          for (
            let j = i + 1;
            j < group.length && group[j].previous > r.s - 3.1;
            j++
          ) {
            const behind = group[j];
            if (behind !== p && Math.abs(behind.x - r.x) < 0.68) {
              queue = true;
              break;
            }
          }
        }
        const inPath = r.s >= p.previous && Math.abs(p.x - r.x) < 0.71;
        if (delta < -1 && !inPath && !queue)
          limit = Math.min(limit, Math.max(0, p.v + delta * 0.4));
        if (inPath && !pace) watts = Math.max(watts, effort + 25);
        if (queue && delta < 0) {
          watts = clamp(effort + (p.v - v) * 65, 170, 415);
        } else if (active && Math.abs(delta) < 6 && (!inPath || pace)) {
          // Match longitudinal speed without changing the captain's effort.
          const desired = p.v + clamp(delta * 0.78, -1.6, 1.6);
          limit = Math.min(limit, Math.max(0, desired + 0.03));
          watts = clamp(
            watts + 110 * (desired - v),
            0,
            Math.min(560, 345 + 480 * Math.max(0, r.reserve - 0.08)),
          );
        }
      }

      // Save the domestique's effort while the delivery lane is
      // blocked. Resume the approach as soon as the bars are clear.
      if (
        mission &&
        r === helper &&
        blocking &&
        obstacle &&
        !me &&
        obstacle.previous > r.s
      ) {
        watts = follow(
          v,
          r.mass,
          g,
          air,
          obstacle.previous - r.s,
          obstacle.v - v,
          watts,
          airDelta,
          rolling,
        );
      }

      const row = state.relay,
        index = row ? row.line.indexOf(r.id) : -1;
      if (index >= 0 && (attacking || r.chasing)) state.relay = null;
      if (index >= 0 && !attacking && !r.chasing) {
        r.passId = -1;
        const budget = tempo * r.mass + Math.min(48, 160 * r.reserve);
        if (row.off === r.id) {
          // Hold speed until there is a handlebar width of clearance, then
          // slide down the outside. Start matching speed before slotting in.
          const last = tailWheel(state, byId[row.line[index - 1]]);
          target = row.lane + row.side * 1.22;
          const gap = last.previous - r.s;
          const ease =
            Math.abs(r.x - row.lane) > 0.78
              ? clamp((3.05 - gap) * 0.45, 0.23, 1.24)
              : 0;
          watts = follow(
            v,
            r.mass,
            g,
            air,
            2.8,
            last.v - v - ease,
            budget,
            airDelta,
            rolling,
          );
        } else if (!index) {
          target = row.lane;
          // Ease the pull when the next wheel falls out of drafting range.
          // In a two-rider changeover the other rider is still dropping back.
          const next = row.line[1];
          const gap = next === row.off ? 0 : r.s - byId[next].previous;
          const ease = clamp((gap - 3) * 16, 0, 48);
          watts = Math.min(budget, tempo * r.mass + 12 - ease);
        } else {
          const wheel = byId[row.line[index - 1]];
          const gap = wheel.previous - r.s;
          target = row.lane + index * row.step;
          watts = follow(
            v,
            r.mass,
            g,
            air,
            gap,
            wheel.v - v,
            budget,
            airDelta,
            rolling,
          );
          r.wheelId = wheel.id;
        }
      } else if (
        turn?.launched &&
        r.id === turn.captain &&
        byId[turn.pacer].previous > r.s - 2.25 &&
        (!obstacle || obstacle.id === turn.pacer)
      ) {
        // Don't aim back at the wheel which just made room for the jump.
        target = turn.line;
        r.passId = -1;
      } else if (
        state.pacerExit?.id === r.id ||
        (setting && !r.chasing) ||
        (protectedWheel && !attacking)
      ) {
        r.passId = -1;
      } else if (!me || state.bridgeId !== null) {
        // Check both sides, then commit to a clear channel past the handlebars.
        let passing = r.passId >= 0 ? byId[r.passId] : null;
        if (
          passing &&
          (passing.finish ||
            passing.previous < r.s - 2.25 ||
            passing.previous > r.s + 7 ||
            state.time > r.passUntil)
        ) {
          r.passId = -1;
          passing = null;
        }
        if (
          !passing &&
          (me || !r.feed) &&
          obstacle &&
          (!cornering || obstacle.v < 3) &&
          (!me || obstacle.id !== state.bridgeId) &&
          (me ||
            attacking ||
            r.chasing ||
            r.pulling ||
            r === helper ||
            v - obstacle.v > 0.28 ||
            watts > (obstacle.watts ?? watts) + 25 ||
            r.s > 64200)
        ) {
          const left = obstacle.x - 0.91,
            right = obstacle.x + 0.91;
          let openLeft = left >= -lateral,
            openRight = right <= lateral;
          for (
            let j = i - 1;
            j >= firstActive && group[j].previous < obstacle.previous + 1.95;
            j--
          ) {
            const q = group[j];
            if (q === obstacle || q.finish) continue;
            if (q.x < r.x && q.x > left - 0.68) openLeft = false;
            if (q.x >= r.x && q.x < right + 0.68) openRight = false;
          }
          // It takes about a second to move a handlebar width. Leave a
          // passing rider their corridor if they'll be alongside by then.
          // The field is sorted by station, so only scan nearby wheels.
          for (
            let j = i + 1;
            j < group.length &&
            (openLeft || openRight) &&
            group[j].previous > r.s - 10;
            j++
          ) {
            const q = group[j];
            const behind = r.s - q.previous;
            if (behind >= 2.6) {
              if (behind - (q.v - v) * 1.15 >= 2.05) continue;
              // A faster rider following directly behind can take our
              // old line. Reserve the side only once they move out.
              if (Math.abs(q.x - r.x) < 0.35) continue;
            }
            if (q.x < r.x && q.x > left - 0.68) openLeft = false;
            if (q.x >= r.x && q.x < right + 0.68) openRight = false;
          }
          if (openLeft || openRight) {
            passing = obstacle;
            r.passId = passing.id;
            r.passSide = openRight && (!openLeft || r.x > passing.x) ? 1 : -1;
            r.passUntil = state.time + 4.5;
            if (!me && !cornering && v > 2 && state.time - r.glanceAt > 2.4) {
              r.glanceAt = state.time;
              r.glanceYaw = -r.passSide * 0.72;
            }
          } else target = r.x;
        }
        if (passing) target = passing.x + 0.91 * r.passSide;
        else if (
          g < -0.035 &&
          !blocking &&
          !tow &&
          !r.pulling &&
          r !== helper &&
          (i === 0 || group[i - 1].previous - r.s > 6) &&
          (i + 1 === group.length || r.s - group[i + 1].previous > 3.5)
        ) {
          // Unobstructed descenders set up wide, clip the inside, then drift out.
          // Give way to any nearer wheel. Steering the captain stays manual.
          const line = descentLine(r, traction);
          target = line * Math.min(1.42, lateral * 0.72);
        }
      }
      // The rider ahead is further around the bend. Steer for the line at
      // our own station, retaining some of their offset for parallel lines.
      if (
        cornering &&
        state.pacerExit?.id !== r.id &&
        r !== helper &&
        r.passId < 0 &&
        (!me || state.followId !== null) &&
        !r.pulling
      ) {
        const wheel = me ? byId[state.followId] : obstacle || tow;
        const span = Math.min(1.42, lateral * 0.72);
        const path = descentLine(r, traction) * span;
        const offset = wheel
          ? wheel.x - sample(descentLines, wheel.previous) * span
          : 0;
        target = path + clamp(offset * 0.45, -0.7, 0.7);
      }
      if (job === "pace" && r === helper && Math.abs(p.previous - r.s) < 7) {
        const gap = r.s - p.previous;
        if (gap > 2.05) {
          // Shield the captain from the wind. Hold a steady course once
          // they select Wheel, leaving space for them on the sheltered side.
          const offset = driftFrom(r, p, slope);
          target =
            offset && state.followId === r.id
              ? clamp(
                  r.x,
                  -lateral - Math.min(0, offset),
                  lateral - Math.max(0, offset),
                )
              : p.x - offset;
        } else if (gap > -2.05 && Math.abs(r.x - p.x) > 0.6)
          target = p.x + Math.sign(r.x - p.x) * 0.91;
        else {
          if (!(r.lineUntil > state.time)) {
            r.lineSide = helperSide(
              group, p, helper, r.lineSide, lineLimit(p.s), maxAdvance,
            );
            r.lineUntil = state.time + 2;
          }
          target = p.x + 0.91 * r.lineSide;
        }
      }
      if (mission && r === helper && Math.abs(p.previous - r.s) < 7) {
        if (Math.abs(p.previous - r.s) < 2.05 && Math.abs(r.x - p.x) > 0.62)
          mission.side = Math.sign(r.x - p.x) || mission.side;
        if (!blocking || Math.abs(p.previous - r.s) < 3.2 || obstacle === p)
          target = p.x + 0.91 * mission.side;
      }
      // Give a nearby bottle exchange a handlebar width. Only suggest
      // a line to riders already on that side. Normal clearance and
      // passing decisions still take precedence over the courtesy move.
      if (
        mission &&
        !me &&
        r !== helper &&
        !cornering &&
        r.passId < 0 &&
        Math.abs(helper.previous - p.previous) < 6 &&
        Math.abs(r.s - p.previous) < 4
      ) {
        const side = mission.side;
        const offset = (r.x - p.x) * side;
        const room = p.x + side * 1.63;
        if (offset > 0.35 && offset < 1.65 && Math.abs(room) < lateral)
          target = side * Math.max(side * target, side * room);
      }
      // Leave an open path around a stopped captain and the two
      // domestiques waiting with them. Choose a side while still rolling.
      const queue =
        p.v < 0.5 &&
        brakeInput &&
        !me &&
        r.id > 2 &&
        r !== helper &&
        r.s < p.previous + 3;
      if (queue && r.s > p.previous - 35) {
        const side =
          Math.abs(p.x) > lateral - 1.35
            ? -Math.sign(p.x)
            : Math.sign(r.x - p.x) || (r.id % 2 ? 1 : -1);
        const clearance = 1.55;
        target = side * Math.max(side * target, side * p.x + clearance);
      }
      // Apply clearance after tactics have selected a line and speed.
      limit = Math.min(limit, traffic.mergeLimit);
      // Riders behind still have their start-of-step speeds. Once even
      // the fastest cannot close this gap, no later wheel can reach us.
      const rearRange = Math.min(7, Math.max(passingRange, closingRange(fastest - v)));
      for (let j = i + 1; j < group.length; j++) {
        const q = group[j];
        // Keep the passing lane open when another rider has already
        // pulled alongside and is closing from just over a bike length.
        const d = r.s - q.previous;
        const metres = metresAtEntry - entryMetres[q.id];
        // A farther bike can still be on a tighter arc.
        if (d > rearRange && metres * 0.82 > rearRange) break;
        const arc = insideScale[q.id];
        const gap = arc ? Math.min(d, metres * arc) : d;
        if (gap >= 7 || gap > rearRange) continue;
        const side = Math.abs(q.x - r.x);
        const passing =
          gap < passingRange && q.passId === r.id && q.v > v && side >= 0.64;
        if (!needsClearance(gap, side, q.v - v, extended, passing)) continue;
        // A faster wheel comes into peripheral vision. Use the same short
        // neighbour scan as lateral clearance, including manual player passes.
        if (
          !me &&
          !cornering &&
          v > 2 &&
          q.v > v + 0.55 &&
          state.time - r.glanceAt > 3 &&
          gap < 0.65 &&
          side > 0.6 &&
          side < 1.55
        ) {
          r.glanceAt = state.time;
          r.glanceYaw = Math.sign(r.x - q.x) * 0.86;
        }
        reserveLane(r.x, q.x);
      }
      if (traffic.squeeze) {
        target =
          r.x > 0
            ? Math.min(target, traffic.edge - 0.7)
            : Math.max(target, 0.7 - traffic.edge);
      }
      const low = Math.min(r.x, traffic.low);
      const high = Math.max(r.x, traffic.high);
      // A stationary bike cannot slide sideways into the next grid slot.
      if (state.grid && state.time < 12 && v < 2.2) target = r.x;
      const delta = clamp(target, low, high) - r.x;
      const manual = me && state.followId === null && state.bridgeId === null;
      // Wind pushing right requires a leftward reaction at the tyres.
      // Lean into that force without turning the front wheel or moving
      // the rider off the chosen line. Fade the pose near a standstill.
      const crossLoad = airState
        ? windLoad(
            r.mass,
            density,
            area,
            draft,
            airState.speed,
            airState.across,
          )
        : 0;
      if (crossLoad || r.windLean) {
        const targetLean = Math.atan(crossLoad / 9.81) * Math.min(1, v / 3);
        r.windLean += (targetLean - r.windLean) * (1 - decay);
        if (Math.abs(r.windLean) < 1e-7) r.windLean = 0;
      }
      // Share a single midpoint curvature sample between the direct
      // steering frame and the arc length travelled along the road.
      const mid = surveyIndex(r.s + 0.5 * dt * v);
      const midCell = Math.floor(mid);
      const bend = interpolate(bends, midCell, mid - midCell);
      const startX = r.x, prior = r.crossSpeed;
      let x, sideways, stepping = false;
      // Use this step's brake demand for the grip reservation. The
      // achieved deceleration depends on the turn we are about to solve.
      r.tuck = me ? state.tuck : g < -0.025;
      const freeSteer = manual && state.direct && state.lineTarget === null;
      // Keep the actual steering bounds for both displays, including
      // overtakes from behind. No second neighbour scan or saved state.
      if (me) {
        state.trafficLane = null;
        if (freeSteer && (low > -lateral || high < lateral)) {
          lane.low = Math.max(-lateral, low);
          lane.high = Math.min(lateral, high);
          lane.limit = lateral;
          state.trafficLane = lane;
        }
      }
      // Wait for the rear scan before accepting a pass. A closing
      // rider beside us or a narrow verge can still block the exit.
      if (freeSteer && traffic.passRoom && intent * prior >= 0) {
        const space = Math.min(traffic.edge, prior > 0 ? high : -low) - Math.sign(prior) * startX;
        if (space >= traffic.passRoom + 0.1) traffic.emergency = traffic.passingBrake;
      }
      const wetLine = state.weather === 1 && Math.abs(startX) < paintReach + v * maxCrossFraction * dt;
      const ramp = freeSteer && (intent || state.steerTiming || wetLine) && !traffic.emergency
        ? leverRamp : undefined;
      const pressure = !me ? 0 : timedBrake
        ? leverRamp.pressure
        : advanceLever(r, Number(brakeInput), dt, ramp);
      // Direct steering samples each wheel at 120 Hz below. Other
      // riders need one estimate only when solving steering or braking.
      const grip = wetLine && !freeSteer && (manual || pressure || traffic.emergency)
        ? traction * wetPaintScale(markings, r.s, metresAtEntry, startX, v, prior, dt)
        : traction;
      const straight = pressure || traffic.emergency
        ? (grip === traction ? traffic.straightLimit : undefined) ?? brakeLimit(grip, r.tuck ? r.posture : 0)
        : 0;
      const requestedBrake = manual && straight
        ? Math.max(pressure * straight, Math.min(straight, traffic.emergency))
        : 0;
      if (freeSteer) {
        contact.paint = wetLine ? markings : null;
        contact.metres = metresAtEntry;
        x = steerBike(
          r, intent, held, Math.max(-lateral, low), Math.min(lateral, high),
          grip, laneBend(bend, startX + 0.5 * dt * prior), crossLoad,
          requestedBrake, dt, contact, lateral, ramp, state.steerTiming,
        );
        vergeContact(state, x, lateral, state.steerTiming?.value ?? intent, v, contact.edgeSpeed);
        if (state.vergeSide) {
          limit = 0;
          watts = 0;
        }
      } else if (manual) {
        x = rideLine(
          r,
          r.x + delta,
          held,
          Math.max(-lateral, low),
          Math.min(lateral, high),
          grip,
          laneBend(curvature, r.x) * v * v + crossLoad,
          requestedBrake,
          dt,
          contact,
        );
      } else {
        // After a prolonged standstill, unclip to step into an open
        // passing lane. The wheels do not rotate during a lateral step.
        if (queue && v < 0.1) r.waiting = (r.waiting || 0) + dt;
        else if (r.waiting) r.waiting = 0;
        stepping = r.waiting > 5;
        const rate = stepping ? 0.32 : Math.min(0.98, v * 0.16 + 0.2, v * 0.32);
        // Integrate the lateral acceleration up to the requested speed.
        // Travel at that speed only for the remaining part of the step.
        const initial = clamp(prior, -rate, rate);
        const desired = Math.abs(delta) < 0.045
          ? 0
          : clamp((delta - 0.5 * dt * initial) * 2.35, -rate, rate);
        const acceleration = 2.15;
        const change = clamp(desired - initial, -acceleration * dt, acceleration * dt);
        const next = initial + change;
        const ramp = Math.abs(next - initial) / acceleration;
        const wanted = r.x + next * dt + (initial - next) * ramp * 0.5;
        x = clamp(clamp(wanted, low, high), -lateral, lateral);
        r.crossSpeed = x === wanted ? next : 0;
        const targetBank = clamp(
          (prior - r.crossSpeed) / Math.max(dt, 0.001) / 9.81,
          -0.105,
          0.105,
        );
        rollToward(r, targetBank, dt, frequency, decay);
      }
      if (me && !freeSteer) {
        state.vergeSide = state.vergeImpulse = 0;
        r.steerLoad = undefined;
      }
      // Use the actual displacement after traffic and shoulder limits.
      sideways = (x - r.x) / Math.max(dt, 0.0001);
      const lineArc = clamp(1 + (startX + x) * 0.5 * bend, 0.82, 1.18);
      const scale = cellScale(cell) * lineArc;
      const toBoundary = (5 * (cell + 1) - r.s) * scale;
      // Each line gains the same elevation between two route stations.
      // Project gravity onto the tyre path, including lateral travel.
      const lateralFraction = sideways && v > 0 ? sideways / v : 0;
      const forward = lateralFraction
        ? Math.sqrt(Math.max(0, 1 - lateralFraction * lateralFraction))
        : 1;
      // Estimate the projection of gravity over the same cells the
      // wheels will cross. The final distance uses the solved speed.
      const projected = v * forward * dt;
      const lineGrade = projected > toBoundary && projected > 0
        ? g * forward * stationStep(cell, projected, scale, lineArc, toBoundary) / projected
        : (g * forward) / scale;
      if (!freeSteer) r.x = x;
      r.draft = draft;
      // A gap to the next wheel can open before this rider clears the
      // apex. Keep the inside pedal up even if the pacer asks for power.
      const turnLoad = freeSteer
        ? Math.tan(r.bank) * 9.81 / Math.max(v * v, 1)
        : v > 1.5 && (g < 0.01 || tightTurn[station] || cornering)
          ? pedalTurn(r, traction, curvature)
          : 0;
      if (spunOut(r) || (cornering && v >= limit - 0.2)) watts = 0;
      else if (freeSteer) {
        // Let the player pedal through ordinary lane changes. Ease off
        // from 16 to 20 degrees of bank before loading the outside foot.
        const fade = clamp((Math.abs(r.bank) - 0.28) / 0.07, 0, 1);
        watts *= 1 - fade * fade * (3 - 2 * fade);
      } else if (Math.abs(turnLoad) * v * v > 2.12) watts = 0;
      if (state.grid && state.time < 12 && !blocking && !(me && brakeInput))
        watts = launchPower(r, state.time, watts);
      if (r.kickAt != null && !r.chasing && watts > 450 && !blocking)
        r.attacking = true;
      if (!me && watts) {
        factor = nutritionFactor(r.stores);
        watts *= factor;
      }
      entrySpeed[r.id] = v;
      const automatic = clamp((v - limit) * 4, 0, 5 * traction);
      const capacity = manual
        ? straight * contact.brakeGrip
        : straight
          ? cornerBrake(straight, grip, laneBend(curvature, r.x) * v * v + crossLoad)
          : 0;
      const brake = Math.max(
        automatic,
        pressure * capacity,
        Math.min(capacity, traffic.emergency),
      );
      applied[r.id] = brake;
      if (me) state.braking = brake;
      // Unload the chain under braking. A rolling start and legacy
      // saves inherit the power already on the pedals.
      if (brake > 0.35) watts = 0;
      // Pick a ratio for the attainable effort before the stroke ramps
      // up. Keep wheel torque and energy tied to actual delivered power.
      const targetWatts = watts;
      // A moving freewheel reports zero rpm. Resolve the engagement
      // ratio once so the initial stroke and the cranks agree at any dt.
      let engagement = r.rpm === 0 && v > 0.15 && watts > 1
        ? selectGear(r, g, watts)
        : null;
      const pickup = engagement ? pickupTime(r, engagement) : 0;
      const unloaded = Math.min(dt, pickup);
      let spinPower = 0;
      const priorPower = r.pedalPower ?? r.watts ?? watts;
      if (priorPower < watts && dt > 0) {
        // Integrate the ramp, including the part of the step spent at
        // target. The next tick starts at the endpoint, not the mean.
        const cadence = engagement
          ? (v * 30) / (Math.PI * wheelRadius * engagement.ratio)
          : r.rpm ?? 80;
        const rise = strokeRise(cadence, dt);
        const missing = watts - priorPower;
        // Work before engagement spins up the legs and drivetrain only.
        // Integrate the same ramp up to contact, even on a long step.
        if (unloaded > 0) {
          const fraction = unloaded / dt;
          const ramp = Math.min(fraction, missing / rise);
          spinPower = fraction * watts - ramp * (missing - 0.5 * ramp * rise);
        }
        r.pedalPower = Math.min(watts, priorPower + rise);
        watts =
          rise < missing
            ? priorPower + 0.5 * rise
            : watts - 0.5 * missing * (missing / rise);
      } else {
        r.pedalPower = watts;
        if (unloaded > 0) spinPower = watts * unloaded / dt;
      }
      r.watts = watts;
      r.reserve = reserve(r.reserve, watts, me ? playerCritical : 370, dt);
      brakePosture(r, brake, dt);
      // The power meter and effort budget track average rider output.
      // Resolve the two individual pushes only at the driven wheel.
      let driven = unloaded === dt ? 0 : Math.max(0, watts - spinPower);
      // A loaded shift starts with this stroke. Select once at entry
      // speed so the force wave, transfer dip and crank motion agree.
      if (watts > 1 && r.rpm > 0 && v > 0.15)
        engagement = selectGear(r, g, targetWatts);
      if (engagement && driven > 0 && v > 1.5) {
        const omega = v / (wheelRadius * engagement.ratio);
        const wave = loadedWave(r, omega, dt, unloaded) * Math.min(1, (v - 1.5) / 2);
        driven = crankPower(driven, omega * (30 / Math.PI), r.stand ?? 0, wave);
      }
      // A loaded shift briefly reduces the power reaching the wheel.
      // The rider still did the work. Braking or coasting clears the dip.
      if (r.shiftRemaining > 0) {
        if (watts > 1) {
          driven *= shiftTransfer(
            r.shiftDuration,
            r.shiftRemaining,
            r.shiftDepth,
            dt,
          );
          r.shiftRemaining = Math.max(0, r.shiftRemaining - dt);
        } else r.shiftRemaining = 0;
      }
      r.v = velocity(
        v,
        driven,
        r.mass,
        lineGrade,
        area * (1 - draft),
        density,
        brake,
        dt,
        airDelta,
        rolling,
      );
      if (freeSteer && contact.edgeLoss && !state.vergeSide)
        r.v = Math.sqrt(Math.max(0, r.v * r.v - contact.edgeLoss));
      if (me && state.vergeSide && r.v < 0.5) r.v = 0;
      let travelSpeed = (v + r.v) * 0.5;
      // The bars were integrated at entry speed. Keep their lateral
      // fraction of travel as the brakes or pedals change wheel speed.
      if (freeSteer && lateralFraction && r.crossSpeed) {
        const wanted = startX + lateralFraction * travelSpeed * dt;
        x = clamp(wanted, Math.max(-lateral, low), Math.min(lateral, high));
        // If acceleration just carried the wheel to the verge, let the
        // next steering step resolve that impact. Only a traffic boundary
        // should cancel the movement without a verge contact.
        if (x !== wanted && Math.abs(x) < lateral) r.crossSpeed = 0;
      }
      // Apply the midpoint speed to the heading change before any hard
      // traffic cap. At walking pace steering is itself speed-limited.
      if (freeSteer && contact.speedResponse && v >= 3.5 && r.v >= 3.5 && r.crossSpeed) {
        const maxAcross = maxCrossFraction * v;
        r.crossSpeed = clamp(
          r.crossSpeed + ((travelSpeed - v) / v) * contact.speedResponse,
          -maxAcross, maxAcross,
        );
      }
      // A wheel moving onto our path may be on a wider arc. Compare
      // actual station advances after steering, including both arc lengths.
      if (i > firstActive && (extended || blocking || traffic.emergency) && dt > 0) {
        const arc = insideScale[r.id];
        const clearance = arc ? 2.05 / arc : 0;
        const distance = travelSpeed * dt;
        const reach = r.s + stationStep(cell, distance, scale, lineArc, toBoundary);
        const threshold = arc ? metresAtEntry + distance / lineArc + clearance : -Infinity;
        const scanEnd = arc ? reach + 2.05 : r.s + 4;
        for (let j = i - 1; j >= firstActive; j--) {
          const q = group[j];
          if (q.previous >= scanEnd && entryMetres[q.id] >= threshold) break;
          if (!q.finish && Math.abs(x - q.x) < 0.65) {
            let stop = q.s - 2.05;
            if (arc && entryMetres[q.id] < threshold) {
              const front = courseMetres(q.s);
              if (front < threshold) {
                // The buffer fits within one survey interval on this
                // stage. Walk back locally instead of searching the route.
                const target = front - clearance;
                let cell = Math.floor(q.s / 5);
                while (cell > 0 && roadDistances[cell] > target) cell--;
                stop = Math.min(stop, stationInCell(cell, target));
              }
            }
            const room = stop <= 5 * (cell + 1)
              ? (stop - r.s) * scale
              : toBoundary + (courseMetres(stop) - roadDistances[cell + 1]) * lineArc;
            const free = Math.max(0, room / dt);
            if (travelSpeed > free) {
              // A blocked wheel also shortens the diagonal part of the step.
              if (freeSteer && lateralFraction && r.crossSpeed)
                x = startX + (x - startX) * (free / travelSpeed);
              travelSpeed = free;
              r.v = Math.min(r.v, free);
            }
          }
        }
      }
      // Longitudinal force changes speed along the current heading.
      // Include the last-resort speed cap behind a stopped wheel.
      if (freeSteer) {
        r.x = x;
        sideways = (x - startX) / Math.max(dt, 0.0001);
        if (r.crossSpeed) r.crossSpeed = v > 0 ? r.crossSpeed * (r.v / v) : 0;
      }
      braking[r.id] = clamp((v - r.v) / Math.max(0.001, dt), 0, 4);
      // Tyre speed includes the transverse part of a line change.
      const along = sideways
        ? Math.sqrt(Math.max(0, travelSpeed * travelSpeed - sideways * sideways))
        : travelSpeed;
      const advance = stationStep(cell, dt * along, scale, lineArc, toBoundary);
      maxAdvance = Math.max(maxAdvance, advance);
      r.s += advance;
      const marker = Math.floor(r.s / 50);
      if (marker > 0 && marker < 1300 && r.previous < marker * 50) {
        // Timing markers fall exactly on survey boundaries.
        const remaining = toBoundary + (roadDistances[marker * 10] - roadDistances[cell + 1]) * lineArc;
        const crossing = state.time - dt + remaining / along;
        if (!timing[marker] || crossing < timing[marker])
          timing[marker] = crossing;
        if (me && (marker === 300 || marker === 740))
          stats.splits.push({ km: marker / 20, time: crossing });
      }
      if (me) {
        advanceBreath(r, playerCritical, dt);
        consume(state, watts, dt, factor);
        stats.work += watts * dt;
        // Equivalent crank power against the displaced air at this
        // speed. Gravity and tyre losses are unchanged by the group.
        r.draftWatts = shelterPower(exposed, v, airDelta, draft);
        stats.draftWork += r.draftWatts * dt;
        if (draft > 0.1) stats.sheltered += dt;
        stats.topSpeed = Math.max(stats.topSpeed, r.v);
        stats.climbing += Math.max(0, at(r.s) - altitude);
      } else {
        fieldConsumption(r, dt, factor);
        if (state.time >= r.stores.check)
          fieldFeed(
            r,
            state.time,
            g,
            brake > 0 ||
              blocking ||
              cornering ||
              index >= 0 ||
              r === helper ||
              state.pacerExit?.id === r.id ||
              setting ||
              protectedWheel,
            roadBend,
            grade,
            group,
            i,
          );
      }
      // Preserve an out-of-saddle attack through a brief automatic
      // check of the wheel ahead. A manual brake always ends the effort.
      if (
        me &&
        !brakeInput &&
        !r.tuck &&
        !r.feed &&
        v > 2 &&
        brake < 1 &&
        requestedWatts > 435 &&
        r.stand > 0 &&
        r.watts < 435 &&
        (r.checkTime || 0) < 0.48
      ) {
        r.checkTime = (r.checkTime || 0) + dt;
      } else {
        if (me && (r.watts >= 435 || brakeInput || requestedWatts <= 435))
          r.checkTime = 0;
        ridingStance(r, g, dt);
      }
      const brakingNow = brake > 0 || (me && brakeInput);
      const exchanging = index >= 0 || (mission && (me || r === helper));
      sprintGrip(r, g, Math.abs(turnLoad) * v * v, exchanging, dt, targetWatts, brakingNow);
      climbingGrip(r, g, tightTurn[station] || cornering || exchanging, dt, brakingNow);
      // Pre-position the outside foot while freewheeling. Keep it loaded
      // through the apex even if the next bend turns the other way.
      let pedalBend = turnLoad;
      if (!freeSteer && watts <= 1 && r.v > 1) {
        pedalBend = turnLoad || roadBend(r.s);
        if (Math.abs(pedalBend) * r.v * r.v < 1.55) {
          const preview = roadBend(r.s + r.v * (0.59 + (r.id % 7) * 0.018));
          if (Math.abs(preview) * r.v * r.v > 1.55) pedalBend = preview;
        }
      }
      advanceCranks(r, dt, g, pedalBend, travelSpeed, effortDecay, targetWatts, engagement, pickup);
      if (r.v === 0 || r.stopFoot || stepping)
        stopStance(r, advance, dt, stepping);
      if (me) {
        if (r.rpm > 0) {
          const powered = dt - unloaded;
          stats.revolutions += (powered * r.rpm) / 60;
          stats.pedalling += powered;
          if (r.stand > 0.5) stats.standing += powered;
          if (r.v > 1) stats.coasting += unloaded;
        } else if (r.v > 1) stats.coasting += dt;
      }
      if (r.s >= length - 2 && crossGate(r, state.time, dt, startX, prior, v)) {
        if (!timing[1300] || r.finish < timing[1300]) timing[1300] = r.finish;
        if (me) stats.splits.push({ km: 65, time: r.finish });
        crossings?.push(r);
      } else if (r.attacking || (me && r.watts > 470)) {
        attacks[attackCount++] = r;
      }
    }
    state.maxAdvance = maxAdvance;
  }
  if (state.grid && !state.time) {
    if (!saved) formGrid(group);
    else orderField(group);
    state.rank = group.indexOf(p) + 1;
  } else if (!saved) {
    p.watts = 310;
    p.draft = 0;
  }
  return Object.assign(state, {
    action,
    tick,
    checkpoint,
    stationAfter,
    riderById: (id) => byId[id],
  });
}

function sample(values, s) {
  const f = surveyIndex(s),
    i = Math.floor(f);
  return interpolate(values, i, f - i);
}
export const roadSlope = (s) => sample(pitches, s),
  roadBend = (s) => sample(bends, s);

export function ridingBend(s, x) {
  return laneBend(roadBend(s), x);
}
function laneBend(k, x) {
  return k / clamp(1 + x * k, 0.82, 1.18);
}

// Render only. Keep the lead time and smoothing distance in road metres
// even where the survey compresses a hairpin. Walk the five samples in
// order so they share one local search, including on the start grid.
const rollWeights = [1, 4, 6, 4, 1];
export function rollBend(s, x, v, id, centre = courseMetres(s)) {
  let cell = Math.floor(surveyIndex(s));
  const step = clamp(v * 0.3, 2.5, 5);
  let metres = centre + v * (0.09 + 0.01 * (id % 5)) - 2 * step;
  while (cell && roadDistances[cell] > metres) cell--;
  let sum = 0;
  for (let i = 0; i < rollWeights.length; i++, metres += step) {
    while (cell < roadDistances.length - 2 && roadDistances[cell + 1] < metres)
      cell++;
    const from = roadDistances[cell];
    const t = clamp((metres - from) / (roadDistances[cell + 1] - from), 0, 1);
    sum += rollWeights[i] * interpolate(bends, cell, t);
  }
  return laneBend(sum / 16, x);
}

// Use the same five-metre curvature samples as the braking profiles.
// A rider may have to move the cranks half a turn at 5 rad/s before
// loading the outer foot. Hold the current side through a reversal.
function pedalTurn(r, traction, curvature) {
  const { s, x, v } = r;
  const scale = 1 / (traction * traction);
  const here = laneBend(curvature, x) * scale;
  if (Math.abs(here) * v * v > 2.12) return here;
  const end = s + v * (0.72 + (r.id % 7) * 0.015);
  let next = ridingBend(end, x) * scale;
  for (let i = Math.floor(s / 5) + 1; i * 5 < end && i < bends.length; i++) {
    const k = bends[i],
      candidate = (k * scale) / clamp(1 + x * k, 0.82, 1.18);
    if (Math.abs(candidate) > Math.abs(next)) next = candidate;
  }
  if (Math.abs(next) * v * v > 2.12) {
    if (here * next < 0 && Math.abs(here) * v * v > 1.55)
      return Math.sign(here) * Math.abs(next);
    return next;
  }
  return here;
}

export function roadDistance(s) {
  return s >= length ? roadDistances.at(-1) : sample(roadDistances, s);
}
// The staging grid and finish runout extend at unit scale.
export function courseMetres(s) {
  return s < 0 ? s : roadDistance(s) + Math.max(0, s - length);
}
export function stationAfter(s, metres) {
  const target = roadDistance(s) + metres;
  let lo = 0, hi = roadDistances.length - 1;
  if (target >= roadDistances[hi]) return length;
  if (target <= 0) return 0;
  while (hi - lo > 1) {
    const mid = (hi + lo) >>> 1;
    if (roadDistances[mid] <= target) lo = mid;
    else hi = mid;
  }
  return stationInCell(lo, target);
}
function stationInCell(i, target) {
  return 5 * (i + (target - roadDistances[i]) / (roadDistances[i + 1] - roadDistances[i]));
}
export function arcScale(s, x) {
  return clamp(1 + x * roadBend(s), 0.82, 1.18);
}
function travelScale(s, x) {
  const f = surveyIndex(s), i = Math.floor(f);
  return cellScale(i) * clamp(1 + x * interpolate(bends, i, f - i), 0.82, 1.18);
}
function cellScale(i) {
  // The staging grid extends behind station zero at unit scale. Keep
  // that spacing over the shortened first cell as the bunch crosses.
  return i ? (roadDistances[i + 1] - roadDistances[i]) / 5 : 1;
}

// Spend the remaining wheel travel at the next cell's own scale. The
// usual step stays inside one cell and needs no further survey reads.
function stationStep(cell, distance, scale, lineArc, toBoundary) {
  if (distance <= toBoundary) return distance / scale;
  let step = toBoundary / scale;
  let rest = (distance - toBoundary) / lineArc;
  while (++cell < roadDistances.length - 1) {
    const span = roadDistances[cell + 1] - roadDistances[cell];
    if (rest <= span) return step + 5 * rest / span;
    rest -= span;
    step += 5;
  }
  return step + rest;
}

export function manualBraking(r) {
  return r.direct && r.followId === null && r.bridgeId === null;
}

export function bendLimit(s, x) {
  const f = clamp(s * 0.2, 0, 12999.99999),
    j = Math.floor(f);
  return bendLimitAt(j, f - j, x);
}
function bendLimitAt(j, t, x) {
  const a = limitRows[j], b = limitRows[j + 1], end = limitRows[j + 2];
  if (end - a === 2) return interpolate(limits, a, t);
  // A shared endpoint repeats its single limit on both sides of the lane.
  const lane = clamp(x / spacing + tracks, 0, tracks * 2),
    i = Math.min(2 * tracks - 1, Math.floor(lane));
  const u = b - a === 1 ? 0 : 1, v = end - b === 1 ? 0 : 1;
  const start = a + u * i, next = b + v * i;
  const left = limits[start] + (limits[next] - limits[start]) * t;
  const right = limits[start + u] + (limits[next + v] - limits[start + u]) * t;
  return left + (right - left) * (lane - i);
}

// A rider keeps the same turn-in timing and line width throughout the
// stage. Narrow the spread on slippery roads. The player's Wheel assist
// retains the neutral line and manual steering bypasses this entirely.
const turnStyles = Array.from({ length: 176 }, (_, id) => {
  // Decorrelate consecutive bib numbers so a team train has no repeated
  // wide/narrow pattern. Use separate bytes for the two preferences.
  const key = Math.imul(id, 0x9e3779b1);
  const bits = Math.imul(key ^ (key >>> 16), 0x85ebca6b);
  return {
    timing: id ? ((bits >>> 24) / 255 - 0.5) * 0.24 : 0,
    width: id ? ((bits & 255) / 255 - 0.6) * 0.25 : 0,
  };
});
function descentLine(r, grip) {
  const style = turnStyles[r.id];
  const lead = 0.6 + style.timing * grip;
  return sample(descentLines, r.s + r.v * lead) * (1 + style.width * grip);
}

export function airflow(s, v, wind, out = {}, lateral = 0) {
  const f = surveyIndex(s),
    i = Math.floor(f);
  return airflowAt(i, f - i, v, wind, out, lateral);
}
function airflowAt(i, t, v, wind, out, lateral) {
  const head = interpolate(windHead, i, t) * wind,
    side = interpolate(windSide, i, t) * wind;
  const along = v + head;
  out.head = head;
  out.side = side;
  out.along = along;
  // The wake follows the road, but a rider changing line faces a
  // different apparent wind. Rotate the world wind into the bike axes.
  const sin = lateral && v > 0
    ? clamp(lateral / v, -maxCrossFraction, maxCrossFraction)
    : 0;
  const cos = sin ? Math.sqrt(1 - sin * sin) : 1;
  const axial = v + head * cos - side * sin;
  const across = side * cos + head * sin;
  out.across = across;
  out.speed = Math.sqrt(axial * axial + across * across);
  out.delta = axial * out.speed - v * v;
  // Cap the drift at low speed or large yaw angles. There is no wake
  // behind the wheel when the tailwind overtakes the bicycle.
  out.slope =
    along > 0 ? clamp(side / Math.max(6, along), -maxWakeSlope, maxWakeSlope) : 0;
  return out;
}
