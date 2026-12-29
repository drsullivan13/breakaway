// Match the single-wheel target in Blood's shelterWidth and the drill score.
export const shelterTarget = 0.3;

// Avoid showing a successful 30% while the drill is still below threshold.
export function draftPercent(fraction = 0) {
  const rounded = Math.round(fraction * 100);
  return fraction < shelterTarget && rounded === 30 ? 29 : rounded;
}
