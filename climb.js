// A protected rider can ask for one last turn before attacking the Portet.
// All positions here are sampled before the bunch moves for this tick.
export const attackStation = (team) => 49800 + ((team * 2771) % 11000);

export function climbPlanner({ grade, roadBend, shoulder }) {
  const safe = (q) =>
    !q.feed &&
    q.s < 63950 &&
    grade(q.s) > 0.023 &&
    Math.abs(roadBend(q.s)) * q.v * q.v < 2.7;
  function exitLane(group, q, captain) {
    const width = Math.min(
      2.68,
      shoulder(q.s) - 0.65,
      shoulder(q.s + q.v * 2) - 0.65,
    );
    const preferred = q.x > 0 ? -1 : 1;
    for (const sign of [preferred, -preferred]) {
      const x = q.x + sign * 1.15;
      if (Math.abs(x) > width || Math.abs(x - captain.x) < 0.9) continue;
      const lo = Math.min(x, q.x) - 0.72,
        hi = Math.max(x, q.x) + 0.72;
      let clear = true;
      for (const r of group) {
        if (r === q || r === captain || r.finish || r.x < lo || r.x > hi)
          continue;
        const d = r.s - q.s;
        if (d > -3.8 - Math.max(0, r.v - q.v) * 1.5 && d < 3.1) {
          clear = false;
          break;
        }
      }
      if (clear) return x;
    }
    return null;
  }
  return function plan(state, byId, pilots) {
    const { time, group } = state;
    if (state.climbTurn) {
      const move = state.climbTurn,
        c = byId[move.captain],
        q = byId[move.pacer];
      const gap = q.s - c.s;
      if (move.launched) {
        if (time > move.launched + 5 || gap < -5) state.climbTurn = null;
        return;
      }
      if (
        c.finish ||
        q.finish ||
        c.launched ||
        c.reserve <= 0.22 ||
        q.reserve < 0.18 ||
        time < state.nextMove ||
        !safe(c) ||
        !safe(q) ||
        gap > 7 ||
        gap < 1.3 ||
        q.chasing ||
        time > move.end + 8
      ) {
        state.climbTurn = null;
        state.turnRetry = time + 12;
        return;
      }
      pilots[c.team] = q;
      if (
        time >= move.end &&
        c.s >= attackStation(c.team) &&
        move.exit === null
      ) {
        const lane = exitLane(group, q, c);
        if (lane !== null) {
          move.exit = lane;
          move.line = c.x;
        }
      }
      return;
    }
    if (group[0].s < 49600 || time < state.nextMove || time < state.turnRetry)
      return;
    for (let i = 1; i < Math.min(14, group.length); i++) {
      const c = group[i],
        q = pilots[c.team];
      if (
        !q ||
        c.id % 8 ||
        c.launched ||
        c.reserve < 0.32 ||
        c.s < attackStation(c.team) - 90 ||
        (i >= 9 && group[0].s - c.s > 95) ||
        q.reserve < 0.32 ||
        q.chasing ||
        q.passId >= 0 ||
        c.passId >= 0 ||
        q.s - c.s < 2.1 ||
        q.s - c.s > 4.8 ||
        Math.abs(c.x - q.x) > 0.69 ||
        !safe(c) ||
        !safe(q)
      )
        continue;
      // Avoid spending the last helper to attack an empty road.
      if (
        !group.some(
          (r) => !r.finish && r.team !== c.team && Math.abs(r.s - c.s) < 18,
        )
      )
        continue;
      state.climbTurn = {
        captain: c.id,
        pacer: q.id,
        end: time + 14 + (c.team % 6),
        exit: null,
        line: c.x,
      };
      return;
    }
  };
}
