// Riders crossing in the same tick can arrive out of road order. Keep
// ties stable because the traffic scan advances riders from front to back.
function compare(a, b) {
  return a.finish && b.finish ? a.finish - b.finish : b.s - a.s;
}

// Each shift corresponds to one change of places. Bound the insertion work
// before falling back to the native stable sort for a shuffled checkpoint.
export function orderField(group) {
  let budget = group.length;
  for (let i = 1; i < group.length; i++) {
    const rider = group[i];
    if (compare(group[i - 1], rider) <= 0) continue;
    let j = i;
    do {
      group[j] = group[j - 1];
      budget--;
      j--;
    } while (j && compare(group[j - 1], rider) > 0);
    group[j] = rider;
    if (budget <= 0) {
      group.sort(compare);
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
