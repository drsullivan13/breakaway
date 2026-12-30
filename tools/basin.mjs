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

// Local landform at 56 and 168 metres. Opposed samples cancel the
// underlying grade so even a steep planar face retains its illumination.
export function spurSampler(height, pitch) {
  return (x, y, h) => {
    let rise = 0;
    for (let r = 2; r <= 6; r += 4) {
      rise += (4 * h - height(x - r, y) - height(x + r, y)
        - height(x, y - r) - height(x, y + r)) / (4 * r * pitch);
    }
    return Math.max(-0.32, Math.min(0.26, rise * 1.65));
  };
}
