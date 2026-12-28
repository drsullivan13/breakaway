// Store signed height changes, in sixteenths of a metre. Rasterize the
// coarser faces onto the fine grid once, outside the race loop. Both
// coarser meshes retain the original shared tile borders.
export function offsets(heights, n, middle, far) {
  const result = new Int16Array(2 * heights.length);
  function project(index, channel) {
    for (let k = 0; k < index.length; k += 3) {
      const a = index[k],
        b = index[k + 1],
        c = index[k + 2];
      const ax = a % n,
        az = Math.floor(a / n);
      const bx = b % n,
        bz = Math.floor(b / n);
      const cx = c % n,
        cz = Math.floor(c / n);
      const area = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
      // Unit triangles have no omitted grid points.
      if (area === 1) continue;
      const x0 = Math.min(ax, bx, cx),
        x1 = Math.max(ax, bx, cx);
      const z0 = Math.min(az, bz, cz),
        z1 = Math.max(az, bz, cz);
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          const u = (z - az) * (cx - ax) - (x - ax) * (cz - az);
          const v = (bz - az) * (x - ax) - (bx - ax) * (z - az);
          if (u < 0 || v < 0 || u + v > area) continue;
          const i = z * n + x;
          const h =
            heights[a] +
            (u * (heights[b] - heights[a]) + v * (heights[c] - heights[a])) /
              area;
          result[2 * i + channel] = Math.round((h - heights[i]) * 16);
        }
      }
    }
  }
  if (middle) {
    project(middle, 0);
    project(far, 1);
  }
  return result;
}

export const middleDistance = 2310,
  farDistance = 5500;
// Between switches use distance to the tile centre, the same metric as
// the index selector. Vertices exactly on a boundary have zero offsets.
export const crestDistance = 3850;
export function blendShader(high) {
  return `
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${high ? 3300 : 2080}.,${high ? crestDistance : middleDistance}.,d);
  float farWeight=smoothstep(4640.,${farDistance}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`;
}
export const mountainBlend = blendShader(false);

// A regular grid has one diagonal per square, while Martini alternates
// diagonals. Match them to avoid a vertical step halfway along a face.
// Retain the original split around the calibrated road cut.
export function routeCells(road, pitch) {
  const cells = new Set();
  const key = (x, z) => 2048 * z + x;
  for (let i = 0; i < road.length; i += 3) {
    const x = Math.floor(road[i] / pitch),
      z = Math.floor(road[i + 1] / pitch);
    for (let a = x - 1; a <= x + 1; a++)
      for (let b = z - 1; b <= z + 1; b++) cells.add(key(a, b));
  }
  return (x, z) => cells.has(key(x, z));
}

export function alignFaces(fine, mid, n, ox, oz, protectedCell) {
  if (!mid) return;
  const first = new Int32Array(n * n).fill(-1);
  for (let i = 0; i < mid.length; i += 3) {
    const a = mid[i],
      b = mid[i + 1],
      c = mid[i + 2];
    const x = Math.min(a % n, b % n, c % n),
      z = Math.floor(Math.min(a, b, c) / n);
    if (
      Math.max(a % n, b % n, c % n) - x !== 1 ||
      Math.floor(Math.max(a, b, c) / n) - z !== 1
    )
      continue;
    if (!((x + z) & 1) || !protectedCell(x + ox, z + oz)) continue;
    const j = x + z * n,
      k = first[j];
    if (k === -1) first[j] = i;
    else {
      mid[k] = j;
      mid[k + 1] = j + n;
      mid[k + 2] = j + n + 1;
      mid[i] = j;
      mid[i + 1] = j + n + 1;
      mid[i + 2] = j + 1;
    }
  }
  for (let z = 0; z < n - 1; z++)
    for (let x = 0; x < n - 1; x++) {
      if (!((x + z) & 1) || protectedCell(ox + x, oz + z)) continue;
      const i = 6 * (z * (n - 1) + x),
        j = z * n + x;
      fine[i + 2] = j + 1;
      fine[i + 3] = j + n;
    }
}
