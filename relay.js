// A temporary agreement between riders from different teams. Store bib
// indices, not references, so a save can resume in the middle of a turn.
export function relayPlanner({
  grade,
  roadBend,
  shoulder,
  airflow,
  clamp,
  wake,
}) {
  const safe = (q) => {
    const g = grade(q.s);
    return (
      q.team &&
      !q.feed &&
      !q.finish &&
      q.s > 950 &&
      q.s < 48500 &&
      q.reserve > 0.12 &&
      g >= -0.009 &&
      g < 0.095 &&
      q.v > 3 &&
      Math.abs(roadBend(q.s)) * q.v * q.v < 2.3
    );
  };
  const sideFor = (q, wind) => {
    const slope = wind ? airflow(q.s, q.v, wind).slope : 0;
    return Math.abs(slope) > 0.04 ? -Math.sign(slope) : q.x > 0 ? -1 : 1;
  };
  // A crosswind shifts the wake of each successive wheel. Reserve a
  // windward return lane and compress the diagonal on narrow roads.
  function echelon(row, state, byId) {
    const front = byId[row.line[0]];
    const slope = state.wind ? airflow(front.s, front.v, state.wind).slope : 0;
    row.home ??= row.lane;
    if (!slope) {
      row.step = 0;
      if (row.off < 0 && row.signal === undefined) row.lane = row.home;
      return;
    }
    const attached =
      state.followId === row.line.at(-1) && front.s - state.p.s < 32;
    const slots = row.line.length - 1 + Number(attached);
    let width = 2.68;
    for (const id of row.line)
      width = Math.min(width, shoulder(byId[id].s) - 0.61);
    if (attached) width = Math.min(width, shoulder(state.p.s) - 0.61);
    const drift = wake(2.7, slope);
    const side = Math.sign(drift);
    const committed = row.off >= 0 || row.signal !== undefined;
    // The returning rider owns the outside until safely behind the tail.
    // If the wind reverses during a change, fall into single file first.
    if (committed && side === row.side) {
      row.step = 0;
      return;
    }
    if (!committed) {
      const room = Math.max(0, width - 1.36);
      row.lane = clamp(row.home - 0.5 * slots * drift, -room, room);
    }
    row.step =
      side *
      Math.min(
        Math.abs(drift),
        Math.max(0, width - side * row.lane - 0.04) / slots,
      );
  }
  function form(race, pilots) {
    const a = race.group;
    for (let i = 0; i < Math.min(12, a.length); i++) {
      const q = a[i];
      if (!safe(q) || (i && a[i - 1].s - q.s < 16)) continue;
      let j = i;
      while (j + 1 < a.length && j - i < 6 && a[j].s - a[j + 1].s < 12) j++;
      if (j === i || j - i >= 6 || (a[j + 1] && a[j].s - a[j + 1].s < 16))
        continue;
      // A player on the last wheel decides their own effort and steering.
      if (a[j] === race.p) j--;
      if (j <= i) continue;
      let teams = 0,
        eligible = true,
        escaped = false;
      for (let k = i; k <= j; k++) {
        const mate = a[k],
          flag = 1 << mate.team;
        if (
          !safe(mate) ||
          mate.attackUntil > race.time ||
          (pilots[mate.team] && Math.abs(pilots[mate.team].s - mate.s) < 18) ||
          mate.passId >= 0 ||
          teams & flag ||
          (k > i && a[k - 1].s - mate.s < 2.12)
        ) {
          eligible = false;
          break;
        }
        teams |= flag;
        escaped ||= mate.launched;
      }
      if (!eligible || (!escaped && !i)) continue;
      return {
        line: a.slice(i, j + 1).map((q) => q.id),
        since: race.time,
        off: -1,
        lane: clamp(q.x, -0.55, 0.55),
        side: sideFor(q, race.wind),
      };
    }
    return null;
  }
  return function plan(state, byId, pilots) {
    let row = state.relay;
    if (!row) {
      // Scan twice a second rather than on every physics substep.
      if (state.time < (state.scanAt ?? 0)) return;
      state.scanAt = state.time + 0.5;
      row = state.relay = form(state, pilots);
      if (!row) return;
    }
    const line = row.line,
      front = byId[line[0]];
    let lo = Infinity,
      hi = -Infinity;
    for (const id of line) {
      const q = byId[id];
      if (
        !safe(q) ||
        (pilots[q.team] && Math.abs(pilots[q.team].s - q.s) < 18) ||
        q.attackUntil > state.time
      ) {
        state.relay = null;
        return;
      }
      lo = Math.min(lo, q.s);
      hi = Math.max(hi, q.s);
    }
    // A catch, a split or a rider moving up from the bunch ends the agreement.
    if (hi - lo > line.length * 7 + 3) {
      state.relay = null;
      return;
    }
    for (const q of state.group) {
      if (q.s > hi + 9) continue;
      if (q.s < lo - 9) break;
      if (line.includes(q.id)) continue;
      const last = byId[line.at(row.off < 0 ? -1 : -2)];
      if (
        q === state.p &&
        (q.s <= lo - 2.1 ||
          (state.followId === last.id && q.s <= last.s - 1.95))
      )
        continue;
      state.relay = null;
      return;
    }
    echelon(row, state, byId);
    if (row.off >= 0) {
      const off = byId[row.off],
        last = byId[line.at(-2)];
      if (tailWheel(state, last).s - off.s > 2.55) {
        if (row.clearPlayer) state.relay = null;
        else row.off = -1;
      } else if (state.time - row.since > 20) state.relay = null;
      return;
    }
    // An elbow flick invites the second wheel through. Check separation
    // again after the gesture, before committing to the outside line.
    if (row.signal !== undefined) {
      if (state.time - row.signal < 1.15) return;
      delete row.signal;
      const next = byId[line[1]];
      if (
        front.s - next.s < 2.04 ||
        front.s - next.s > 5 ||
        Math.abs(next.x - row.lane - row.step) > 0.7 ||
        Math.abs(front.x - row.lane) > 0.24
      )
        return;
      const last = byId[line.at(-1)];
      row.clearPlayer = state.followId === last.id && last.s - state.p.s < 8;
      row.off = line.shift();
      line.push(row.off);
      row.since = state.time;
      return;
    }
    const turn = 14 + front.reserve * 8 + (front.id % 5);
    if (state.time - row.since < turn) return;
    const next = byId[line[1]];
    if (
      !next ||
      front.s - next.s < 2.25 ||
      front.s - next.s > 4.4 ||
      Math.abs(next.v - front.v) > 0.65 ||
      Math.abs(front.x - row.lane) > 0.2
    )
      return;
    for (let k = 1; k < line.length; k++) {
      const q = byId[line[k]];
      const gap = byId[line[k - 1]].s - q.s;
      if (
        Math.abs(q.x - row.lane - k * row.step) > 0.68 ||
        gap < 1.97 ||
        gap > 5
      )
        return;
    }
    row.side = sideFor(front, state.wind);
    const outside = row.lane + row.side * 1.22;
    if (Math.abs(outside) > shoulder(front.s) - 0.74) return;
    row.signal = state.time;
  };
}

// An attached player keeps the selected wheel. The rider coming off the
// front has to clear the player too, rather than diving into a short gap.
export function tailWheel(race, last) {
  const p = race.p;
  return race.relay?.clearPlayer ? p : last;
}
export function elbowCue(row, id, side, time) {
  if (row?.signal === undefined || row.line[0] !== id || side !== -row.side)
    return 0;
  const t = time - row.signal;
  return t >= 0 && t < 0.96 ? Math.sin((t * Math.PI) / 0.48) ** 2 : 0;
}
