import { shelterTarget } from "../sim/drafting.js";
import { practiceOrder } from "../sim/field-order.js";
import { timedPractice } from "./descent-practice.js";
export const windStart = 14490;
export function windPractice(r, wind = 1) {
  r.wind = wind;
  r.practiceStart = windStart;
  r.practiceEnd = r.stationAfter(windStart, 300);
  r.power = 385;
  const front = [8, 9, 10, 11, 0, 1, 2];
  practiceOrder(r.group, front);
  for (let i = 0; i < r.group.length; i++) {
    const q = r.group[i];
    q.v = 6.6;
    if (i < front.length) {
      q.s = windStart + 2.85 * (4 - i);
      q.x = 0;
    } else {
      const row = i - front.length;
      q.s = windStart - 40 - 3.7 * Math.floor(row / 2) - 0.3 * (row % 2);
      q.x = row % 2 ? 0.66 : -0.66;
    }
  }
  r.rank = 5;
  r.p.watts = r.power;
  r.coverTime = r.manualCover = r.dragTotal = 0;
  return timedPractice(r, (r, dt) => {
    r.dragTotal += dt * r.p.draft;
    if (r.p.draft >= shelterTarget) {
      r.coverTime += dt;
      if (r.followId == null && r.bridgeId == null) r.manualCover += dt;
    }
  });
}
export function windResult(r) {
  const pct = (t) => Math.round((100 * t) / r.time) + "%";
  return `<b>Peyragudes · 300 m</b><p>Time in shelter　${pct(r.coverTime)}</p><p>Manually sheltered　${r.manualCover.toFixed(1)} s</p><p>Average draft　${pct(r.dragTotal)}</p><p>Time　${r.time.toFixed(2)} s</p><small>Shelter starts at 30% draft. Manual time excludes Wheel and Bridge.</small>`;
}
