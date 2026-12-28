import Martini from "@mapbox/martini";
const grids = new Map();

// Keep an adaptive interior, then stitch the exact border to neighbouring
// tiles. Forcing all boundary errors to infinity here would ripple through
// the interior, spending most of the horizon budget along tile seams.
export function skyline(dem, n, tolerance = n === 65 ? 55 : 90) {
  if (!grids.has(n)) grids.set(n, new Martini(n));
  const tile = grids.get(n).createTile(dem);
  if (pinSummits(tile, tolerance)) tile.update();
  const { vertices, triangles } = tile.getMesh(tolerance);
  const result = [];
  const index = (i) => vertices[i * 2] + n * vertices[i * 2 + 1];
  function span(a, b) {
    if ((a < n && b < n) || (a >= n * (n - 1) && b >= n * (n - 1)))
      return Math.abs(a - b);
    if (a % n === b % n && (a % n === 0 || a % n === n - 1))
      return Math.abs(a - b) / n;
    return 0;
  }
  function stitch(a, b, c) {
    // Process a second boundary recursively only for the corner triangle.
    if (span(a, b) > 1) {
      const mid = (a + b) / 2;
      stitch(a, mid, c);
      stitch(mid, b, c);
    } else if (span(b, c) > 1) stitch(b, c, a);
    else if (span(c, a) > 1) stitch(c, a, b);
    else result.push(a, b, c);
  }
  for (let k = 0; k < triangles.length; k += 3)
    stitch(
      index(triangles[k]),
      index(triangles[k + 1]),
      index(triangles[k + 2]),
    );
  return new Uint16Array(result);
}

// Keep the same landmarks through both mesh transitions.
export function pinSummits(
  tile,
  tolerance = tile.martini.gridSize === 65 ? 55 : 90,
) {
  const {
    terrain: dem,
    martini: { gridSize: n },
  } = tile;
  // Retain convex crests where a simplification would lower the skyline.
  // Mark the midpoint error and let Martini propagate to parent triangles.
  let summit = 0;
  for (let i = 1; i < dem.length; i++) if (dem[i] > dem[summit]) summit = i;
  // Choose one additional sharp crest by the fall on its four sides.
  // Bound the cost even in a tile with dozens of small local maxima.
  let crest = -1,
    prominence = tolerance * 0.6;
  const r = n === 65 ? 4 : 2;
  for (let z = r; z < n - r; z++)
    for (let x = r; x < n - r; x++) {
      const m = z * n + x,
        y = dem[m];
      if (
        y < 1500 ||
        y < dem[m + 1] ||
        y <= dem[m - 1] ||
        y < dem[m + n] ||
        y <= dem[m - n]
      )
        continue;
      const drop =
        y - Math.max(dem[m - r], dem[m + r], dem[m - n * r], dem[m + n * r]);
      if (drop > prominence) {
        prominence = drop;
        crest = m;
      }
    }
  if (summit >= n && summit < n * (n - 1) && summit % n && summit % n !== n - 1)
    tile.errors[summit] = Infinity;
  if (crest >= 0) tile.errors[crest] = Infinity;
  return crest >= 0 || tile.errors[summit] === Infinity;
}
