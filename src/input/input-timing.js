// One presentation interval only. On stalls retain the latest changes,
// never an unbounded backlog. Browser event and frame times are in ms.
export const inputCapacity = 16;
export function inputTiming() {
  const capacity = inputCapacity;
  const times = new Float64Array(capacity);
  const values = new Float64Array(capacity);
  let head = 0, count = 0, previous = 0;
  let index, remaining;
  const timeline = { value: 0, elapsed: 0, sample };

  // Return the duration until the next change, consuming each event
  // once across all the physics steps in this frame.
  function sample(at) {
    while (remaining) {
      const delta = times[index] - at;
      if (delta > 1e-10) return delta;
      timeline.value = values[index];
      index = (index + 1) % capacity;
      remaining--;
    }
    return Infinity;
  }

  function change(value, time) {
    if (!Number.isFinite(time)) return;
    const last = (head + count - 1) % capacity;
    if (value === (count ? values[last] : previous)) return;
    if (count === capacity) {
      previous = values[head];
      head = (head + 1) % capacity;
      count--;
    }
    const slot = (head + count++) % capacity;
    times[slot] = time;
    values[slot] = value;
  }

  function frame(current, now, seconds) {
    const start = previous, size = count;
    previous = current;
    count = 0;
    if (!size || !seconds || !Number.isFinite(now)) return null;
    const last = (head + size - 1) % capacity;
    // Events dispatched during frame preparation can be slightly
    // newer than the animation timestamp. Preserve their spacing.
    if (times[last] > now && times[last] - now < 20) now = times[last];
    // Fall back to the ordinary input sample for cancelled gestures,
    // synthetic taps without measurable duration or incompatible clocks.
    if (values[last] !== current || times[last] > now ||
        times[last] <= now - seconds * 1000 ||
        (start === current && times[last] <= times[head])) return null;
    for (let i = 0; i < size; i++) {
      const slot = (head + i) % capacity;
      times[slot] = Math.max(0, seconds - (now - times[slot]) / 1000);
    }
    index = head;
    remaining = size;
    timeline.value = start;
    timeline.elapsed = 0;
    return timeline;
  }

  function reset() {
    count = previous = 0;
  }
  return { change, frame, reset };
}
