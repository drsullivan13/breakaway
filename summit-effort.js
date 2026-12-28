// Col du Portet. Riders judge time to the line from the speed of their
// own wheel. The personal thresholds below are gameplay choices.
export function summitEffort(r, time, watts, draft, blocked, unsafe, budget) {
  const left = 65000 - r.s;
  const captain = r.id % 8 === 0;
  const style = ((r.id * 13) % 19) / 18;
  const seconds = left / Math.max(3.5, Math.min(10, r.v + 0.45));
  const peak = Math.min(668, (captain ? 7.85 : 6.85) * r.mass + 42 * style);
  const base = Math.min(370, r.mass * (r.strength + 0.12));
  const duration = (captain ? 18 : 12) + style * 9;
  const protectedTime = Math.min(duration, (r.reserve * 24500) / (peak - 370));
  const launch = protectedTime * (draft > 0.18 ? 0.81 : 1);
  // A marked rider opening a gap can force an earlier, longer response.
  // The regular chase code already handles team assignment and reaction time.
  const counter = r.chasing && r.reserve > 0.16 && seconds <= launch + 12;
  if (
    r.kickAt == null &&
    !blocked &&
    !unsafe &&
    r.v > 1.5 &&
    r.reserve > 0.025 &&
    (counter || seconds <= launch || left < 22)
  ) {
    r.kickAt = time;
    r.kickFrom = r.watts ?? watts;
  }
  const committed = r.kickAt != null;
  const cap = budget(
    r.reserve,
    seconds,
    peak,
    committed ? 0 : protectedTime,
    370,
  );
  // Ramp up from the last kilometre. Keep the earlier chase effort if it
  // costs more than the planned tempo. Never add the two together.
  const ramp = Math.min(1, (1000 - left) / 210);
  const cruise =
    base +
    Math.min(Math.max(0, cap - 370), (peak - base) * (0.47 + 0.17 * style)) *
      ramp *
      (1 - 0.64 * draft);
  const rise = committed ? Math.min(1, (time - r.kickAt) / 0.68) : 0;
  const request = committed
    ? Math.min(cap, r.kickFrom ?? watts) * (1 - rise) + cap * rise
    : cruise;
  if (blocked || unsafe) return watts;
  return Math.max(watts, request);
}
