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
export function markingAt(styles, metres) {
  const cell = Math.floor(metres / cycleMetres);
  return styles[Math.max(0, Math.min(cell, styles.length - 1))];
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
