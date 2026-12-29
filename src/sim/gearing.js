// A compact double and an eleven-speed mountain cassette. Skip the
// overlapping cross-chain combinations when moving between rings.
export const sprockets = [30, 26, 23, 21, 19, 17, 15, 14, 13, 12, 11];
export const gears = [
  ...sprockets.slice(0, 7).map((rear) => [34, rear]),
  ...sprockets.slice(3).map((rear) => [50, rear]),
].map(([front, rear]) => ({ front, rear, ratio: front / rear }));
export const wheelRadius = 0.344;
const top = (gears.at(-1).ratio * wheelRadius * Math.PI) / 30;
export function spunOut(r) {
  r.spinningOut = r.v > top * (r.spinningOut ? 120 : 135);
  return r.spinningOut;
}

// The midpoints are geometric so a shift in either direction has the
// same relative cadence error. Hold an extra 4% on either side.
export function autoGear(r, target) {
  const desired = r.v / (wheelRadius * target);
  let i = r.gear;
  const known = !!gears[i];
  if (!known) i = 0;
  if (
    known &&
    r.shiftWait > 0 &&
    desired < gears[i].ratio * 1.22 &&
    desired > gears[i].ratio * 0.8
  )
    return gears[i];
  const hi = known ? 1.04 : 1,
    lo = known ? 0.96 : 1;
  const square = desired * desired;
  while (
    i + 1 < gears.length &&
    square > gears[i].ratio * gears[i + 1].ratio * hi * hi
  )
    i++;
  while (i > 0 && square < gears[i].ratio * gears[i - 1].ratio * lo * lo) i--;
  if (known && i !== r.gear) {
    // Only a loaded shift interrupts drive. Selecting the first ratio
    // after a coast or a standing start has no transfer penalty.
    if (r.rpm > 0 && r.watts > 1) {
      const ring = gears[i].front !== gears[r.gear].front;
      const extra = Math.min(2, Math.abs(i - r.gear) - 1);
      const torque = r.watts / (Math.max(45, r.rpm) * (Math.PI / 30));
      const load = Math.min(1, torque / 85);
      r.shiftDuration = (ring ? 0.23 : 0.115) + extra * 0.025;
      r.shiftRemaining = r.shiftDuration;
      r.shiftDepth = (ring ? 0.15 : 0.055) + 0.1 * load;
    } else if (r.shiftDuration) {
      // A freewheel change supersedes any previous loaded shift.
      r.shiftDuration = r.shiftRemaining = 0;
    }
    r.shiftWait = 0.65;
    if (!r.id) r.shifts = (r.shifts || 0) + 1;
  }
  r.gear = i;
  return gears[i];
}
