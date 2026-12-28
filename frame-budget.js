// The HUD lives outside the canvas. Change only the scene resolution.
// Drop a level after a sustained slowdown. Increase it only after a much
// longer run of smooth frames to avoid oscillating at a refresh boundary.
export function resolutionBudget(soft, software) {
  let lower,
    upper,
    ratio,
    frames = 0,
    total = 0,
    cool = 0,
    severe = 0,
    fast = 0;
  function reset(w, h, dpr) {
    const max = Math.min(dpr, 1.45);
    const cap = soft && software ? Math.sqrt(620000 / (w * h)) : max;
    upper = Math.min(max, cap);
    lower = Math.min(soft ? 0.55 : 0.7, upper);
    // Spend the same initial pixel count as a 1280x800 Performance
    // viewport on smaller displays. Respect DPR and leave the floor intact.
    const initial = Math.max(
      0.68,
      Math.sqrt((1280 * 800 * 0.68 ** 2) / (w * h)),
    );
    ratio = Math.max(lower, Math.min(upper, soft ? initial : max));
    frames = fast = total = severe = 0;
    cool = 5;
    return ratio;
  }
  function sample(dt) {
    if (!(dt > 0) || dt > 0.25) {
      severe = 0;
      return;
    }
    // At 4 fps the usual 20-frame window would take five seconds. Only
    // bypass it for four consecutive stalls, never a single shader compile.
    severe = dt >= 0.125 ? severe + 1 : 0;
    if (severe >= 4 && ratio > lower) {
      frames = fast = total = severe = 0;
      cool = 3;
      ratio = lower;
      return ratio;
    }
    if (cool > 0) {
      cool--;
      return;
    }
    total += Math.min(0.1, dt);
    if (++frames < 15) return;
    const average = total / frames;
    total = frames = 0;
    fast = average < 0.0175 ? fast + 1 : 0;
    // Pixel work scales with the square of the ratio. On a large miss,
    // aim for 30 ms rather than stepping down over several seconds.
    const change =
      average > 0.045
        ? Math.sqrt(0.03 / average)
        : average > 0.026
          ? 0.91
          : fast >= 6
            ? 1.055
            : 1;
    const next = Math.min(upper, Math.max(lower, ratio * change));
    if (next !== ratio) {
      fast = 0;
      cool = 3;
      ratio = next;
      return ratio;
    }
  }
  return { reset, sample };
}

// The section builder yields its unfinished batch at safe stopping points.
// Keep it out of the scene until the generator returns. If a fast descent
// overtakes preparation, finish only the outstanding work on demand.
const idle =
  globalThis.requestIdleCallback?.bind(globalThis) ??
  ((callback) => setTimeout(callback, 8));

export function roadAhead(
  build,
  dispose,
  schedule = idle,
  now = () => performance.now(),
) {
  let wanted = -1,
    job = null,
    lastProgress = 0,
    pending = false;
  function begin(key) {
    const result = build(key);
    return result?.next
      ? { iterator: result, done: false }
      : { value: result, done: true };
  }
  function step(work) {
    const result = work.iterator.next();
    work.value = result.value;
    work.done = result.done;
  }
  function queue() {
    if (pending || wanted < 0 || !schedule || job?.done) return;
    pending = true;
    schedule(run, { timeout: 65 });
  }
  function run(deadline) {
    pending = false;
    if (wanted < 0) return;
    const available =
      deadline && !deadline.didTimeout ? deadline.timeRemaining() - 0.5 : 2;
    // Repeated short idle slots can otherwise reset the timeout forever.
    if (available >= 0.25 || now() - lastProgress >= 65) {
      const end = now() + Math.min(2, available);
      job ??= begin(wanted);
      while (!job.done) {
        step(job);
        if (now() >= end) break;
      }
      lastProgress = now();
    }
    queue();
  }
  function prepare(key) {
    if (key === wanted) return;
    if (job) {
      if (!job.done) job.iterator.return?.();
      if (job.value != null) dispose(job.value);
      job = null;
    }
    wanted = key;
    lastProgress = now();
    queue();
  }
  function take(key) {
    const work = key === wanted && job ? job : begin(key);
    if (key === wanted) {
      wanted = -1;
      job = null;
    }
    while (!work.done) step(work);
    return work.value;
  }
  return { prepare, take };
}
