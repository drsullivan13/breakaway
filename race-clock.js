export function physicsSteps(seconds, rate) {
  // Keep manual steering stable on slow displays. Bound fast-forward work.
  return Math.max(1, Math.ceil(seconds * (rate === 1 ? 48 : 10)));
}

// Keep isolated hitches bounded without slowing the stage on a renderer
// that regularly needs several physics steps per frame. A single short
// interval between two slow frames is common with buffered presentation.
export function raceClock() {
  let recent = 0, lag = 0;
  function reset() {
    recent = lag = 0;
  }
  function advance(elapsed, rate) {
    const sustained = recent >= 0.125 && elapsed <= 1;
    recent = elapsed > 1 ? 0 : Math.max(elapsed, recent * 0.5);
    const limit = sustained ? 0.75 : 0.25;
    const seconds = Math.max(0.001, Math.min(limit, elapsed));
    // Recover ordinary rendering stalls at 1× without replaying a pause
    // or charging a fast-forward interval to the next steering input.
    if (rate !== 1 || elapsed > 1) {
      lag = 0;
      return Math.min(7.5, seconds * rate);
    }
    const extra = Math.min(lag, seconds * 0.16, limit - seconds);
    lag = Math.min(0.5, lag - extra + Math.max(0, elapsed - seconds));
    return seconds + extra;
  }
  return { advance, reset };
}

// Only store completed racing intervals. Keep a fixed window and leave
// aggregation and sorting to the pause screen.
export function frameHistory() {
  const capacity = 180;
  const intervals = new Float32Array(capacity);
  const rates = new Uint8Array(capacity);
  const advances = new Float32Array(capacity);
  let count = 0,
    cursor = 0;

  function reset() {
    count = cursor = 0;
  }

  function record(seconds, rate, simulated) {
    if (seconds <= 0) return;
    intervals[cursor] = seconds * 1000;
    rates[cursor] = rate;
    advances[cursor] = simulated * 1000;
    cursor = (cursor + 1) % capacity;
    if (count < capacity) count++;
  }

  function summary() {
    if (!count) return null;
    let elapsed = 0,
      target = 0,
      advanced = 0,
      slow = 0;
    for (let i = 0; i < count; i++) {
      const ms = intervals[i];
      elapsed += ms;
      target += ms * rates[i];
      advanced += advances[i];
      if (ms > 50) slow++;
    }
    const sorted = intervals.slice(0, count).sort();
    return {
      count,
      fps: (1000 * count) / elapsed,
      p95Ms: sorted[Math.ceil(count * 0.95) - 1],
      slow,
      clockRatio: advanced / target,
    };
  }

  return { record, reset, summary };
}
