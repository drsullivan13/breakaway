// Fictional GC order. The race leader wears #1 (internal rider 16).
// Include strong non-captains who can risk an early break.
const gc = [
  16, 64, 104, 13, 32, 80, 144, 24, 120, 0, 8, 136, 72, 40, 52, 112, 56, 88,
  160, 152,
];
const rows = [1, 2, 3, 4, 5, 5];

// The painted boxes and the simulation share the same front positions.
export const frontGrid = rows.flatMap((size, row) =>
  Array.from({ length: size }, (_, i) => {
    const slot = row === 3 && i === 3 ? 1 : row === 3 && i === 1 ? 3 : i;
    return {
      s: (3 - row) * 2.8 + 0.27 - i * 0.09,
      x: (slot - (size - 1) / 2) * (size < 4 ? 1.65 : 1.14),
    };
  }),
);

export function formGrid(group) {
  const order = gc.map((id) => group[id]);
  const rest = group
    .filter((q) => !gc.includes(q.id))
    .sort(
      (a, b) =>
        b.strength - a.strength || ((a.id * 73) % 179) - ((b.id * 73) % 179),
    );
  // Two road captains start close enough to help, separated by other teams.
  rest.splice(
    rest.findIndex((q) => q.id === 1),
    1,
  );
  rest.splice(
    rest.findIndex((q) => q.id === 2),
    1,
  );
  rest.splice(2, 0, group[1]);
  rest.splice(13, 0, group[2]);
  order.push(...rest);
  order.forEach((q, rank) => {
    const rear = rank - 20;
    const position = frontGrid[rank] ?? {
      s:
        -10.5 -
        Math.floor(rear / 20) * 12.6 -
        Math.floor((rear % 20) / 5) * 2.45 -
        (rear % 5) * 0.09,
      x: ((rear % 5) - 2) * 1.07,
    };
    const support = (q.id * 19) % 31 > 18 ? -1 : 1;
    Object.assign(q, position, {
      support,
      v: 0,
      watts: 0,
      gridOrigin: position.s,
      phase: (support < 0 ? Math.PI : 0) + 0.68 + ((q.id * 17) % 23) * 0.012,
      drive: 0,
      rpm: 0,
      draft: 0,
    });
  });
  group.sort((a, b) => b.s - a.s);
}

export function launchPower(q, time, watts) {
  const delay =
    q.id === 0
      ? 0
      : 0.11 + ((q.id * 17) % 29) * 0.009 + Math.max(0, -q.s) * 0.009;
  const t = time - delay;
  if (t <= 0) return 0;
  // Cap wheel force while the first pedal stroke gets the bike moving.
  const cap =
    q.mass * (2.55 + (0.32 * ((q.id * 13) % 7)) / 6) * Math.max(1.3, q.v);
  if (q.team && !q.attacking && !q.chasing) {
    const surge = Math.min(1, Math.max(0, (8 - t) / 4));
    watts += surge * (q.id % 8 === 0 ? 55 : 120);
  }
  return Math.min(watts, cap);
}
