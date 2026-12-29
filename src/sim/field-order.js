// Riders crossing in the same tick can arrive out of road order. Keep
// ties stable because the traffic scan advances riders from front to back.
function compare(a, b) {
  return a.finish && b.finish ? a.finish - b.finish : b.s - a.s;
}

// Each shift corresponds to one change of places. Bound the insertion work
// before falling back to the native stable sort for a shuffled checkpoint.
// Earlier finishers already have their final places. Keep absolute
// indices so tactics can still use each rider's stage rank.
export function orderField(group, first = 0) {
  let budget = group.length - first;
  for (let i = first + 1; i < group.length; i++) {
    const rider = group[i];
    if (compare(group[i - 1], rider) <= 0) continue;
    let j = i;
    do {
      group[j] = group[j - 1];
      budget--;
      j--;
    } while (j > first && compare(group[j - 1], rider) > 0);
    group[j] = rider;
    if (budget <= 0) {
      if (!first) group.sort(compare);
      else {
        const active = group.slice(first).sort(compare);
        for (let k = 0; k < active.length; k++) group[first + k] = active[k];
      }
      return;
    }
  }
}

// Practice starts use the same full field. Place the designated riders
// first and fill the remaining slots in their original order. Keep the
// array itself because race.tick and the renderer share it.
export function practiceOrder(group, front) {
  const slots = new Map(front.map((id, i) => [id, i]));
  let next = front.length;
  for (const rider of group.slice()) {
    group[slots.get(rider.id) ?? next++] = rider;
  }
}

// Search positions from the beginning of the step, before overtakes.
export function firstAtOrBehind(group, front) {
  if (!group.length || group[0].previous <= front) return 0;
  let lo = 0,
    hi = group.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (group[mid].previous > front) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Signed gaps from the player, in metres. Search the sorted start-of-step
// stations, then check actual gaps in the caller. The fastest advance
// bounds a wheel entering from behind. Saved grids have no ordering yet.
export function riderWindow(race, riders, minGap, maxGap, out) {
  const { p, maxAdvance } = race;
  if (maxAdvance == null) {
    out.first = 0;
    out.back = -Infinity;
  } else {
    out.first = firstAtOrBehind(riders, p.s + maxGap + 0.001);
    out.back = p.s + minGap - maxAdvance - 0.001;
  }
}

// The map extends 260 m ahead and 65 m behind. Rear view needs 155 m.
// Previous stations stay sorted through overtakes. Include the longest
// advance so even a rider passing the near boundary is still considered.
export function frameRiders(race, buffer) {
  const { group, maxAdvance, p } = race;
  if (maxAdvance == null || !group.length) return group;
  // A millimetre of slack avoids rounding away a boundary wheel.
  const front = p.s + 260.001;
  const back = p.s - (race.rear ? 155.001 : 65.001) - maxAdvance;
  if (group[0].previous <= front && group.at(-1).previous >= back) return group;

  const lo = firstAtOrBehind(group, front);
  // In a dense bunch a copy can cost more than the scans it saves.
  const middle = lo + (group.length >>> 1);
  if (middle < group.length && group[middle].previous >= back) return group;
  let count = 0;
  for (let i = lo; i < group.length && group[i].previous >= back; i++)
    buffer[count++] = group[i];
  buffer.length = count;
  return buffer;
}
