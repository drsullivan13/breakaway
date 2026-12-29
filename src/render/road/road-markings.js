import { halfWheelbase, maxCrossFraction, carbonTyre } from "../../sim/bike-fit.js";

// Survey stations for the paved roundabout and its asphalt transitions.
export const ringCentre = 16010, ringInner = 26, ringOuter = 34;

// A French T1 cycle has one 3 m stroke in 13 m. T3 fits three in
// the same interval. Centre a stroke on each boundary so the styles
// meet inside paint even when the 2 m road rows straddle a change.
export const cycleMetres = 13;
export const strokeMetres = 3;

export const grainAlong = 0.13;

// Longitudinal grain, stone (1.73) and wet ripples (.21) repeat together
// every 100 scan lengths. Shift a whole section by a common period so
// interpolation never crosses a wrap and nearby texels retain precision.
export function scanOrigin(roadV) {
  return 100 * Math.round(roadV / 100);
}

// The scan and wheel contacts share metric UVs. Each triangle stays on
// one side of the centre, so distance to that edge interpolates linearly.
export function pavementVertex(uv, place, x, edge, roadV, station, style, origin) {
  uv.push(x / 5, roadV);
  place.push(edge - Math.abs(x), station, style, roadV - origin);
}

// Illustrative passing restrictions derived from the road survey.
// Use the same cumulative distances as the pavement and the wheels.
export function markingProfile({ bends, roadDistances }) {
  const count = Math.floor(roadDistances.at(-1) / cycleMetres) + 1;
  const styles = new Uint8Array(count);
  for (let i = 0; i < bends.length; i++) {
    const curvature = Math.abs(bends[i]);
    if (curvature < 1 / 75) continue;
    const cell = Math.floor(roadDistances[i] / cycleMetres);
    const sharp = curvature >= 1 / 42;
    const radius = sharp ? 4 : 1;
    for (
      let j = Math.max(0, cell - radius);
      j <= Math.min(count - 1, cell + radius);
      j++
    ) {
      if (sharp && Math.abs(j - cell) <= 1) styles[j] = 2;
      else if (!styles[j]) styles[j] = 1;
    }
  }
  return styles;
}

// Continue the end markings along the launch area and finish runout.
// Store the kerb flag above the three paint styles in the existing
// vertex component. Decode before interpolation so paint stays continuous.
export const kerbFlag = 4;
export function markingAt(styles, metres, kerb = 0) {
  const cell = Math.floor(metres / cycleMetres);
  return styles[Math.max(0, Math.min(cell, styles.length - 1))] + kerb * kerbFlag;
}

const centreHalfWidth = 0.06;
export const paintReach = halfWheelbase * maxCrossFraction + centreHalfWidth + carbonTyre;

// Average the stripe under each tyre over a physics step. At the
// longest race step the footprint can span both ends of a T3 gap.
function tyrePaint(styles, metres, x, travel, sweep) {
  const across = Math.abs(x);
  const width = Math.max(2 * carbonTyre, sweep);
  if (across >= centreHalfWidth + width / 2) return 0;
  const overlap = Math.min(1, 2 * centreHalfWidth / width, 0.5 + (centreHalfWidth - across) / width);
  const style = markingAt(styles, metres);
  if (style === 2) return overlap;
  const period = cycleMetres / (style ? 3 : 1);
  const span = Math.max(0.04, travel);
  const start = metres + (strokeMetres - span) / 2;
  const a = start - period * Math.floor(start / period);
  const b = a + span;
  const cycles = Math.floor(b / period);
  const painted = cycles * strokeMetres + Math.min(b - cycles * period, strokeMetres)
    - Math.min(a, strokeMetres);
  return overlap * Math.min(1, Math.max(0, painted / span));
}

export function wetPaintScale(styles, station, metres, x, speed, across, dt) {
  const sweep = Math.abs(across) * dt;
  // A 1.02 m wheelbase at the maximum steering yaw reaches 19.4 cm
  // either side of the bike centre. Most riders miss the stripe.
  if (Math.abs(x) >= paintReach + sweep) return 1;
  const ring = Math.abs(station - ringCentre);
  if (ring <= ringInner) return 1;
  const t = Math.min(1, (ring - ringInner) / (ringOuter - ringInner));
  const sin = Math.max(-maxCrossFraction, Math.min(maxCrossFraction, across / Math.max(3, speed)));
  const dx = halfWheelbase * sin;
  const ds = halfWheelbase * Math.sqrt(1 - sin * sin);
  const travel = speed * dt;
  const mid = metres + travel / 2;
  const lane = x + across * dt / 2;
  const front = tyrePaint(styles, mid + ds, lane + dx, travel, sweep);
  const rear = tyrePaint(styles, mid - ds, lane - dx, travel, sweep);
  return 1 - 0.09 * 0.5 * (front + rear) * t * t * (3 - 2 * t);
}

// Origins are constant over a whole mesh. Remove complete paint cycles
// before interpolation, keeping both sides of the 500 m scan joins in
// phase without another vertex attribute.
export const markingCoordinates = `
float scanStart=floor((uv.y-roadPlace.w)*.01+.5)*500.;
paintMetres=roadPlace.w*5.+mod(scanStart,${cycleMetres}.);
`;

// Integral of a periodic rectangular pulse at the two pixel boundaries.
// A distant pixel can cover multiple strokes, or two ends across a gap.
// Reduce the centre first so even a tiny footprint survives subtraction.
export const markingShader = `
float paintCoverage(float metres,float width,float period,float stroke){
  float centre=mod(metres,period)+.5*stroke;
  vec2 ends=centre+vec2(-.5,.5)*width;
  vec2 cycles=floor(ends/period);
  vec2 paint=cycles*stroke+min(ends-cycles*period,vec2(stroke));
  return clamp((paint.y-paint.x)/width,0.,1.);
}
`;
