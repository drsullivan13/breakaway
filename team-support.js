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

// Format only when the HUD reads the status. A routine pacing update
// must never hide a drink, gel or resupply cue during a long pull.
export function raceNotice(r, team, nutrition = "") {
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
  return label + " · " + Math.round(gap) + " m";
}
