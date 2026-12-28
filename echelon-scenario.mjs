export function crosswind(race, wind, station = 35800, n = 5) {
  const r = race();
  r.wind = wind;
  r.nextMove = 1e6;
  const group = [23, 36, 12, 45, 55, 63].slice(0, n).map((id) => r.group[id]);
  for (const q of r.group) q.s = station - 200 - q.id * 3;
  for (const [i, q] of group.entries())
    Object.assign(q, {
      launched: true,
      s: station - i * 2.85,
      x: 0,
      v: 5.1,
      strength: 4.52,
      mass: 71,
    });
  Object.assign(r.p, { s: station - n * 2.85, v: 5.1, x: 0 });
  r.power = 460;
  r.followId = group.at(-1).id;
  return r;
}
