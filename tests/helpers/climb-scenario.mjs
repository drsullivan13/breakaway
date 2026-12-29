export function setup(race, saved) {
  const r = race(saved),
    p = r.p,
    c = r.group[8],
    q = r.group[29];
  const ids = [29, 8, 0, 9, 14, 13, 20, 27];
  const group = ids.map((i) => r.group[i]);
  if (!saved) {
    for (const [i, b] of group.entries()) {
      Object.assign(b, { s: 55003 - i * 2.9, v: 4.54, x: 0 });
    }
    r.power = 399;
    r.followId = 8;
  }
  r.group.splice(0, 176, ...group);
  return { r, p, c, q };
}
