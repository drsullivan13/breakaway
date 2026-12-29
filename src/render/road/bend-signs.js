import { at, angle, direction, shoulder, stationAfter } from "../../race.js";
import { urban, edgeShift } from "../../stage/road-layout.js";
import { corners } from "../../ui/turn-guide.js";

// Space the boards by change in bearing so they trace the outside of
// the bend even when the radius tightens halfway through the corner.
export const bendSigns = new Map();
for (const { start, end, side, hairpin } of corners) {
  if (!hairpin) continue;
  const arrow = side === "right" ? 1 : -1;
  const approach = direction(start);
  let step = 0;
  for (let s = start + 2; s < end && step < 3; s += 2) {
    const heading = direction(s);
    if (-arrow * angle(heading - approach) < 0.65 + step * 0.74) continue;
    const offset = -arrow * (shoulder(s) + (urban(s) ? 1.28 : 0.83));
    const shift = edgeShift.get(-arrow * s);
    const x = at(s, 0) + offset * Math.cos(heading) + (shift?.x ?? 0);
    const z = at(s, 1) - offset * Math.sin(heading) + (shift?.z ?? 0);
    const eye = stationAfter(s, -18);
    const yaw = Math.atan2(at(eye, 0) - x, at(eye, 1) - z);
    const section = s - s % 160;
    if (!bendSigns.has(section)) bendSigns.set(section, []);
    bendSigns.get(section).push({ s, x, y: at(s), z, yaw, arrow });
    step++;
  }
}

// Reuse the section's metal posts and box instances for the white rim,
// enamel face and arrows. All pieces are built once at section load.
export function chevrons(shape, arrow, wide = false) {
  const width = wide ? 3.34 : 0.74;
  const height = wide ? 1.42 : 1.49;
  for (const u of wide ? [-0.88, 0.88] : [0])
    shape("bar", 0x767c7f, u, 0.56, 0, 0.045, 1.65, 0.045);
  shape("box", 0xe5e6de, 0, height, 0, width, 0.87, 0.09);
  shape("box", 0x114d99, 0, height, 0.053, width - 0.08, 0.78, 0.036);
  const span = wide ? 2 : 0;
  for (let i = -span; i <= span; i++)
    for (const sign of [-1, 1])
      shape("box", 0xf6f4e9, i * 0.63, height + sign * 0.151, 0.083,
        0.434, 0.137, 0.026, 0, 0, -arrow * sign * 0.84);
}
