import {
  angle,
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
} from "./race.js";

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
    corners.push({
      apex,
      start: Math.max(0, start - 5),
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
    if (roadDistance(corners[mid].apex) + 4 < here) lo = mid + 1;
    else hi = mid;
  }
  const bend = corners[lo];
  if (!bend || bend.apex > r.practiceEnd) return null;
  const distance = roadDistance(bend.apex) - here;
  if (distance > 150) return null;
  const grip = roadGrip(r.weather),
    target = grip * bendLimit(bend.apex, x);
  const preview = Math.min(bend.apex, stationAfter(s, v * 1.2));
  const phase =
    distance <= 4
      ? "Apex"
      : r.braking > 0.15
        ? "Braking"
        : v > target + 0.6 &&
            (preview === bend.apex || v >= grip * bendLimit(preview, x) - 0.25)
          ? manualBraking(r)
            ? "Brake"
            : "Ease off"
          : bend.hairpin
            ? "Hairpin"
            : "Bend";
  return {
    bend,
    phase,
    metres: distance <= 4 ? 0 : Math.max(5, Math.round(distance / 5) * 5),
    speed: Math.round(target * 3.6),
  };
}
