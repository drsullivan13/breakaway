export function scenario(race, blockLeft = false, blockRight = false) {
  const r = race();
  for (const q of r.group) q.s += 6500;
  r.power = 300;
  function set(id, s, x, v) {
    return Object.assign(r.group[id], { s: 7000 + s, x, v });
  }
  set(0, 0, 0, 5.3);
  set(8, 3.6, 0, 6.7).attackUntil = 12;
  set(9, 7.15, 0, 4.9);
  if (blockLeft) set(10, 3.3, -0.9, 6.5);
  if (blockRight) set(11, 3.3, 0.9, 6.5);
  set(12, 16, 0.15, 5.5);
  set(13, 19, 0.25, 5.7);
  set(14, 23, -0.55, 5.3);
  return r;
}
