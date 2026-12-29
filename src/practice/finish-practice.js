import { practiceOrder } from "../sim/field-order.js";
export const sprintStart = 64700;
export function sprintPractice(r) {
  const start = sprintStart;
  r.practiceStart = start;
  r.power = 410;
  r.rank = 3;
  const front = [16, 8, 0, 24, 1, 32, 2, 40, 48];
  practiceOrder(r.group, front);
  for (let i = 0; i < r.group.length; i++) {
    const q = r.group[i];
    q.v = 5.2;
    q.reserve = 0.24 + ((q.id * 17) % 25) / 100;
    if (i < front.length) {
      q.s = start + [6, 3, 0, -1, -4, -5, -7, -8, -11][i];
      q.x = [-0.35, 0.1, 0, 1.45, 0, -1.5, 0.4, 1.7, -0.9][i];
    } else {
      const row = i - front.length;
      q.s = start - 16 - Math.floor(row / 2) * 5 - (row % 2);
      q.x = (row % 2 ? 1 : -1) * (0.9 + 0.55 * Math.sin(q.id));
    }
  }
  r.p.reserve = 0.45;
  r.p.watts = r.power;
  return r;
}
