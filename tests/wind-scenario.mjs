export function windLine(race, wind, s = 14400, count = 1) {
  const r = race();
  r.wind = wind;
  const front = r.group.slice(8, 8 + count);
  r.group.splice(0, 176, ...front, r.p);
  for (const [i, q] of r.group.entries())
    Object.assign(q, { s: s + (count - i) * 2.85, x: 0, v: 6.6 });
  r.power = 420;
  return r;
}
