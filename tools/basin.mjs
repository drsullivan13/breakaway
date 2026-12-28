// Mean signed rise across opposing bearings cancels a constant grade.
// A narrow ravine can be open along its axis, so average all bearings.
export function basinSampler(height, pitch) {
  const taps = [];
  for (const radius of [3, 7, 14, 25]) {
    const d = Math.round(radius / Math.SQRT2);
    taps.push([radius, 0], [0, radius], [d, d], [d, -d]);
  }
  const scale = taps.map(
    ([x, y]) => 1 / (2 * pitch * Math.hypot(x, y) * taps.length),
  );
  return (x, y, h) => {
    let rise = 0;
    for (let i = 0; i < taps.length; i++) {
      const [dx, dy] = taps[i];
      rise +=
        (height(x + dx, y + dy) + height(x - dx, y - dy) - 2 * h) * scale[i];
    }
    // Protect deep shadows and keep bright ridge tops below clipping.
    return Math.max(0.62, Math.min(1.22, 1 - 1.8 * rise));
  };
}
