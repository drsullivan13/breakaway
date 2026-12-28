export function descent(race, weather = 0) {
  const r = race(),
    train = r.group.slice(8, 14);
  train.push(r.p);
  r.group.splice(0, 176, ...train);
  train.forEach((q, i) => Object.assign(q, { s: 16617 - 4 * i, v: 14, x: 0 }));
  r.weather = weather;
  r.followId = 13;
  r.tuck = true;
  return r;
}

export function doubleFile(race, weather = 0, start = 16617) {
  const r = race();
  r.weather = weather;
  const riders = r.group.slice(8, 23);
  riders.push(r.p);
  r.group.splice(0, 176, ...riders);
  r.followId = 21;
  r.tuck = true;
  riders.forEach((q, i) =>
    Object.assign(q, {
      s: start - 3.5 * Math.floor(i / 2),
      x: i % 2 ? 0.65 : -0.65,
      v: 14,
    }),
  );
  return r;
}

// Digital inputs at 24 frames/s. Short left corrections on the approach,
// then a sustained right turn and two corrections as the bend opens.
export const hairpinBrake = { 72: 1, 120: 0 };
export const hairpinKeys = {
  18: -1, 30: 0, 42: -1, 54: 0, 60: -1, 72: 0, 96: -1, 102: 0,
  150: 1, 246: 0, 258: 1, 264: 0, 270: 1, 276: 0,
};
