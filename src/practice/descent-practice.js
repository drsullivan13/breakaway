import { practiceOrder } from "../sim/field-order.js";
export const descentStart = 16615;

export function descentPractice(r) {
  r.practiceStart = descentStart;
  r.practiceEnd = r.stationAfter(descentStart, 300);
  r.power = 300;
  r.tuck = false;
  r.direct = true;
  r.followId = null;
  // Rolling entry to the braking zone, with less speed on slick roads.
  const entrySpeed = r.weather === 2 ? 13 : r.weather === 1 ? 15 : 16.5;
  const front = [8, 9, 10, 11, 13, 12, 14, 0];
  practiceOrder(r.group, front);
  // The right wheel starts 30 cm ahead in each pair.
  for (let i = 0; i < r.group.length; i += 2) {
    const left = r.group[i],
      right = r.group[i + 1];
    // Leave a clear runway for acceleration and a correction on either side.
    right.s = descentStart + 12 - 2 * i + (i < 6 ? 1 : i > 6 ? -4 : 0);
    left.s = right.s - 0.3;
    left.x = -0.65;
    right.x = 0.65;
    left.v = right.v = entrySpeed;
    r.group[i] = right;
    r.group[i + 1] = left;
  }
  // Separate the lead group so their braking cannot dictate turn entry.
  // Leave one selectable wheel on the left for assisted runs.
  for (let i = 0; i < 5; i++) r.group[i].s += 68;
  r.group[5].s = descentStart + 12;
  r.group[5].x = -1.7;
  r.group[7].s = descentStart - 4;
  r.p.watts = r.power;
  r.rank = 7;
  return timedPractice(r);
}

export function timedPractice(r, onStep) {
  r.practicePeak = r.p.v;
  const tick = r.tick;
  r.tick = (dt) => {
    if (r.p.finish) return;
    const before = r.p.v;
    const start = r.time;
    tick(dt);
    const p = r.p;
    if (p.s >= r.practiceEnd) {
      // Compare positions at the same instant, including close passes.
      const fraction = (r.practiceEnd - p.previous) / (p.s - p.previous);
      p.finish = r.time -= dt * (1 - fraction);
      p.v = before + fraction * (p.v - before);
      p.s = r.practiceEnd;
      r.rank =
        1 +
        r.group.filter(
          (q) => q !== p && q.previous + fraction * (q.s - q.previous) > p.s,
        ).length;
    }
    onStep?.(r, r.time - start);
    r.practicePeak = Math.max(r.practicePeak, p.v);
  };
  return r;
}

export function descentResult(r) {
  const speed = (v) => (v * 3.6).toFixed(1) + " km/h";
  return `<b>Peyragudes · 300 m</b><p>Time　${r.p.finish.toFixed(2)} s</p><p>Peak speed　${speed(r.practicePeak)}</p><p>Exit speed　${speed(r.p.v)}</p><p>Position　${r.rank} / ${r.group.length} · Started 7th</p>`;
}
