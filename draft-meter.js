import { bib } from "./teams.js";
export function draftMeter(zone, x) {
  if (!zone) return '<div class="draft-meter">No wheel in range</div>';
  const pos = (m) =>
    Math.round(Math.max(0, Math.min(100, 50 + (50 * m) / zone.limit)));
  const caption = "#" + bib(zone.id);
  const gap = zone.gap.toFixed(1) + " m";
  const display =
    zone.status ||
    `<span class="draft-scale" aria-hidden="true"><em style="left:${pos(zone.low)}%;right:${100 - pos(zone.high)}%"></em><i style="left:${pos(x)}%"></i></span>`;
  return `<div class="draft-meter">${caption} ${display} ${gap}</div>`;
}
