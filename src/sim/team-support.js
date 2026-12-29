import { firstAtOrBehind } from "./field-order.js";
import { bib } from "./teams.js";

// Count both lanes in one pass. Delivery checks run before anyone moves.
// A pacer chooses mid-step, so search previous stations with enough room
// for overtakes and measure clearance against the current positions.
export function helperSide(
  group,
  player,
  helper,
  previous,
  bound,
  advance = 0,
) {
  const left = player.x - 0.91;
  const right = player.x + 0.91;
  let leftCost = Math.abs(helper.x - left) + (previous === -1 ? 0 : 0.8);
  let rightCost = Math.abs(helper.x - right) + (previous === 1 ? 0 : 0.8);
  if (Math.abs(left) > bound + 0.15) leftCost += 30;
  if (Math.abs(right) > bound + 0.15) rightCost += 30;
  const back = player.s - 3.201 - advance;
  for (
    let i = firstAtOrBehind(group, player.s + 3.201);
    i < group.length;
    i++
  ) {
    const q = group[i];
    if (q.previous < back) break;
    if (
      Math.abs(q.s - player.s) > 3.2 ||
      q === player ||
      q === helper ||
      q.finish
    )
      continue;
    if (Math.abs(q.x - left) < 0.69) leftCost += 6;
    if (Math.abs(q.x - right) < 0.69) rightCost += 6;
  }
  return leftCost <= rightCost ? -1 : 1;
}

// Before the field moves, its sorted stations and fastest speed bound
// every wheel that could enter either lane during the exit. A climb
// pacer only anticipates closing riders from behind. The player's pacer
// also accounts for slower wheels ahead during the elbow signal.
export function clearExit(
  group,
  pacer,
  captain,
  fastest,
  first,
  second = null,
  climb = false,
) {
  if (first === null && second === null) return null;
  const { s, v, x } = pacer;
  const front = climb ? 3.1 : 2.6 + 1.7 * v;
  // A standalone planner may receive an unordered field without a speed bound.
  const reach = fastest == null ? Infinity : Math.max(0, fastest - v);
  const back = s - (climb ? 3.8 + 1.5 * reach : 3.2 + 1.7 * reach) - 0.001;
  const start = fastest == null ? 0 : firstAtOrBehind(group, s + front + 0.001);
  const lo = Math.min(x, first ?? x) - 0.72,
    hi = Math.max(x, first ?? x) + 0.72;
  const altLo = Math.min(x, second ?? x) - 0.72,
    altHi = Math.max(x, second ?? x) + 0.72;
  for (let i = start; i < group.length; i++) {
    const other = group[i];
    const station = other.s;
    if (station < back) break;
    const d = station - s;
    if (other === pacer || other === captain || other.finish) continue;
    if (climb) {
      if (d >= 3.1 || d <= -3.8 - Math.max(0, other.v - v) * 1.5) continue;
    } else {
      const future = d + 1.7 * (other.v - v);
      if (Math.min(d, future) >= 2.6 || Math.max(d, future) <= -3.2) continue;
    }
    const lateral = other.x;
    if (climb ? lateral >= lo && lateral <= hi : lateral > lo && lateral < hi)
      first = null;
    if (
      climb
        ? lateral >= altLo && lateral <= altHi
        : lateral > altLo && lateral < altHi
    )
      second = null;
    if (first === null && second === null) return null;
  }
  return first ?? second;
}

// Format only when the HUD reads the status. A routine pacing update
// must never hide a drink, gel or resupply cue during a long pull.
export function raceNotice(r, team, nutrition = "") {
  const edge = r.vergeSide || r.vergeImpulse;
  if (edge) return edge > 0 ? "Road edge · steer left" : "Road edge · steer right";
  const { mission, helper, ready } = team;
  if (mission?.elapsed > 0)
    return (
      "Handing over · " +
      Math.floor((100 * mission.elapsed) / mission.duration) +
      "%"
    );
  if (r.alert) return r.alert;
  if (!mission && nutrition) return nutrition;
  if (!helper) return "";
  if (ready && r.followId !== helper.id)
    return "Pacer #" + bib(helper.id) + " · use Wheel";
  const gap = Math.abs(helper.s - r.p.s);
  if (mission && gap < 1) {
    if (r.brake) return "Supply · release brake";
    if (r.steer || r.lineTarget !== null) return "Supply · release steering";
  }
  const label = !mission
    ? "Pace"
    : mission.side > 0
      ? "Supply on right"
      : "Supply on left";
  return label + " · " + Math.round(Math.abs(r.gapMetres(helper))) + " m";
}
