export const descentStart = 16615;

export function descentPractice(r) {
  r.practiceStart = descentStart;
  r.practiceEnd = descentStart + 300;
  r.power = 210;
  r.tuck = true;
  r.followId = 13;
  const front = [8, 9, 10, 11, 12, 13, 14, 0];
  const order = [
    ...front,
    ...r.group.map((q) => q.id).filter((id) => !front.includes(id)),
  ];
  for (const q of r.group) {
    const i = order.indexOf(q.id);
    q.s = descentStart + 12 - 4 * Math.floor(i / 2) - (i % 2 ? 0 : 0.3);
    q.x = i % 2 ? 0.65 : -0.65;
    q.v = 14;
  }
  r.p.watts = r.power;
  r.rank = 7;
  r.group.sort((a, b) => b.s - a.s);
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
