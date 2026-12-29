const zones = [
  [0, 460, 0],
  [14480, 15520, 15000],
  [36480, 37520, 37000],
  [64480, 65032, 65000],
];
export function spectatorZone(s) {
  return zones.some(([start, end]) => s >= start && s < end);
}
// Blend in the extra camera clearance before reaching either end of a
// barrier, including when the lens is ahead of a rider looking back.
export function railProximity(s, back) {
  const low = Math.min(s, s - back), high = Math.max(s, s - back);
  for (let i = 0; i < zones.length; i++) {
    const gap = Math.max(zones[i][0] - high, low - zones[i][1]);
    if (gap <= 0) return 1;
    if (gap < 10) {
      const t = 1 - gap / 10;
      return t * t * (3 - 2 * t);
    }
  }
  return 0;
}
export function crowdLevel(s) {
  for (const [start, end, gate] of zones) {
    if (s <= start - 65) break;
    if (s >= end + 65) continue;
    const fade = Math.min(1, (s - start + 65) / 95, (end + 65 - s) / 95);
    return (
      fade *
      (0.65 +
        0.16 * Math.sin(s * 0.057) +
        0.72 * Math.exp(-Math.abs(s - gate) / 85))
    );
  }
  return 0;
}
export function audience(ctx) {
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(ctx.destination);
  fetch("./cheers.mp3")
    .then((r) => r.arrayBuffer())
    .then((data) => ctx.decodeAudioData(data))
    .then((buffer) => {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(gain);
      source.start();
    })
    .catch((e) => console.warn("Crowd audio unavailable", e));
  let last = 0;
  return (level, now) => {
    if (level === last || (Math.abs(level - last) < 0.012 && level !== 0))
      return;
    last = level;
    gain.gain.setTargetAtTime(level, now, level === 0 ? 0.015 : 0.18);
  };
}
