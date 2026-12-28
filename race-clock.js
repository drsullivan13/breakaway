// Keep isolated hitches bounded without slowing the stage on a renderer
// that regularly needs several physics steps per frame. A single short
// interval between two slow frames is common with buffered presentation.
export function raceClock() {
  let recent = 0;
  function reset() {
    recent = 0;
  }
  function advance(elapsed, rate) {
    const sustained = recent >= 0.125 && elapsed <= 1;
    recent = elapsed > 1 ? 0 : Math.max(elapsed, recent * 0.5);
    // No outstanding debt. At 30x the original limit of 75 steps still applies.
    const seconds = Math.max(0.001, Math.min(sustained ? 0.75 : 0.25, elapsed));
    return Math.min(7.5, seconds * rate);
  }
  return { advance, reset };
}
