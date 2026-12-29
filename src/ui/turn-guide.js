import { brakeLimit } from "../sim/handling.js";
import {
  angle,
  at,
  bendLimit,
  direction,
  grade,
  length,
  manualBraking,
  roadBend,
  roadGrip,
  roadDistance,
  stationAfter,
  roundabout,
} from "../race.js";

// Collect sustained curvature of one sign. Brief changes in the surveyed
// radius within a hairpin belong to the same turn. A reversal starts a new one.
export const corners = [];
let turn;
function finish() {
  if (!turn) return;
  const { apex, start, end, peak, angle } = turn;
  if (
    peak >= 0.032 &&
    angle >= (roundabout(apex) ? 0.35 : 0.48) &&
    (grade(apex) < -0.018 || roundabout(apex))
  ) {
    const entry = Math.max(0, start - 5);
    // Estimate gravity along the last 50 rendered metres before turn-in.
    // Cache this once, along with the distances used by the binary search.
    const approach = stationAfter(entry, -50);
    const entryDistance = roadDistance(entry);
    corners.push({
      apex,
      apexDistance: roadDistance(apex),
      entryDistance,
      gravity: 9.81 * (at(approach) - at(entry)) /
        Math.max(1, entryDistance - roadDistance(approach)),
      start: entry,
      end: end + 5,
      side: turn.side,
      hairpin: angle > 2.12,
    });
  }
  turn = null;
}
let previousEnd, previousHeading;
for (let s = 5; s < length; s += 5) {
  const k = roadBend(s),
    side = k > 0 ? "left" : "right";
  if (Math.abs(k) < 0.017) continue;
  if (turn && (side !== turn.side || s - turn.end > 15)) finish();
  if (!turn) turn = { start: s, peak: 0, angle: 0, side };
  turn.end = s;
  // Consecutive five-metre intervals share a boundary, even at reversals.
  const start = s - 2.5;
  const entry = previousEnd === start ? previousHeading : direction(start);
  previousEnd = s + 2.5;
  previousHeading = direction(previousEnd);
  turn.angle += Math.abs(angle(previousHeading - entry));
  if (Math.abs(k) > turn.peak) {
    turn.peak = Math.abs(k);
    turn.apex = s;
  }
}
finish();

// Pure lookup so a jump in race time, a saved game or a change of weather
// never replays a stale warning. Use the rendered road for approach distances.
export function turnGuide(r) {
  const { s, x, v, finish } = r.p;
  if (finish || r.rear) return null;
  const here = roadDistance(s);
  let lo = 0,
    hi = corners.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (corners[mid].apexDistance + 4 < here) lo = mid + 1;
    else hi = mid;
  }
  const bend = corners[lo];
  if (!bend || bend.apex > r.practiceEnd) return null;
  const distance = bend.apexDistance - here;
  if (distance > 150) return null;
  const grip = roadGrip(r.weather),
    target = grip * bendLimit(bend.apex, x);
  let phase = bend.hairpin ? "Hairpin" : "Bend";
  let countdown = 0;
  const braking = r.braking > 0.15;
  if (braking) phase = "Braking";
  const partial = r.brake > 0 && r.brake < 0.9;
  if (distance <= 4) phase = "Apex";
  else if (!r.countdown && v > target + 0.6 && (!braking || partial)) {
    if (manualBraking(r)) {
      const capacity = brakeLimit(grip, r.tuck ? r.p.posture : 0);
      // Allow 0.65 s to react, 0.13 s for the map refresh and 0.07 s
      // for the lever to load. Reserve 10% for corrections and ignore drag.
      const room = bend.entryDistance - here;
      const energy = 0.5 * (v * v - target * target);
      const decel = Math.max(0.5, 0.9 * capacity - bend.gravity);
      const lead = (room - energy / decel) / v - 0.85;
      if (braking) {
        // A light squeeze must not mask an urgent warning. Estimate
        // steady lever force so the initial ramp on Space cannot trigger
        // it. Never ask for more pressure after turn-in.
        const applied = Math.max(r.braking, r.brake * capacity);
        if (lead <= 0 && room > 0 && energy > room * (applied - bend.gravity))
          phase = "Brake harder";
      } else if (lead <= 0) phase = "Brake";
      else if (lead <= 3) countdown = Math.ceil(lead);
    } else if (!braking) {
      // Wheel and Bridge still use the controller's braking profile.
      const preview = Math.min(bend.apex, stationAfter(s, v * 1.2));
      if (preview === bend.apex || v >= grip * bendLimit(preview, x) - 0.25)
        phase = "Ease off";
    }
  }
  const speed = Math.round(target * 3.6);
  return {
    bend,
    phase,
    countdown,
    metres: distance <= 4 ? 0 : Math.max(5, Math.round(distance / 5) * 5),
    speed,
    atTarget: Math.round(v * 36) <= speed * 10,
  };
}
