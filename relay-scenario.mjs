export function escape(race, wind = 0, s = 4500) {
  const r = race();
  r.wind = wind;
  r.nextMove = 1e6;
  const group = [23, 36, 12].map((id) => r.group[id]);
  r.group.splice(0, 176, ...group, r.p);
  for (const [i, q] of group.entries())
    Object.assign(q, {
      launched: true,
      s: s - 2.85 * i,
      x: 0,
      v: 5.1,
      strength: 4.52,
    });
  Object.assign(r.p, { s: s - 36, x: 0, v: 5 });
  r.power = 120;
  return r;
}
