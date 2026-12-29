import * as T from "three";

// Row-major grid shared by the nearby terrain and the mountain survey.
export function regularGrid(cols, tail) {
  const full = (cols - 1) ** 2 * 6;
  const grid = new Uint16Array(full + (tail?.length ?? 0));
  let cursor = 0;
  for (let row = 1; row < cols; row++)
    for (let column = 1; column < cols; column++) {
      const q = row * cols + column;
      grid[cursor++] = q - cols - 1;
      grid[cursor++] = q - 1;
      grid[cursor++] = q;
      grid[cursor++] = q - cols - 1;
      grid[cursor++] = q;
      grid[cursor++] = q - cols;
    }
  if (tail) grid.set(tail, full);
  return grid;
}

const span = 128 * 28.06;
const radius = 5900;

// Mark tile centres within the middle detail band, including the margin
// between 500 m survey samples. Each station reaches at most 4 x 4 tiles.
function mountainCoverage(at) {
  const tiles = new Set();
  for (let s = 0; s <= 65000; s += 500) {
    const x = at(s, 0),
      z = at(s, 1);
    const left = Math.ceil((x - radius) / span - 0.5);
    const right = Math.floor((x + radius) / span - 0.5);
    const top = Math.ceil((z - radius) / span - 0.5);
    const bottom = Math.floor((z + radius) / span - 0.5);
    for (let row = top; row <= bottom; row++)
      for (let col = left; col <= right; col++) tiles.add(row * 32 + col);
  }
  return (x, z) => tiles.has((z / 128) * 32 + x / 128);
}

const palette = [0x335331, 0x73804a, 0x8a8874, 0xb4b3aa].map(
  (hex) => new T.Color(hex),
);

export function mountainGrid(heights, soft, at) {
  const step = soft ? 4 : 2;
  const cols = 128 / step + 1;
  const count = cols * cols;
  const dx = step / 2;
  const dz = step * 640;
  const ny = 6 * step * 28.06;
  const covered = mountainCoverage(at);
  const grid = new T.BufferAttribute(regularGrid(cols), 1);
  const flat = new T.BufferAttribute(new Int16Array(2 * count), 2);
  const elevation = new Float32Array(count);

  // The caller consumes elevation synchronously before building the next tile.
  function tile(x, z) {
    const geometry = new T.BufferGeometry();
    const normal = new Float32Array(count * 3);
    const position = new Float32Array(count * 3);
    // The Performance shader derives photo coordinates and tint from position
    // and normal. Only High consumes the survey UVs and vertex colors.
    const uv = soft ? null : new Float32Array(count * 2);
    const colors = soft ? null : new Float32Array(count * 3);
    let i = 0;
    for (let k = 0; k <= 128; k += step)
      for (let j = 0; j <= 128; j += step) {
        const sample = (z + k) * 640 + (x + j) / 2;
        const y = heights[sample];
        // Sum the six incident face normals for regularGrid's NW-SE diagonal.
        // The survey extends beyond the rendered tiles, even at outer edges.
        const ew = heights[sample - dx] - heights[sample + dx];
        const ns = heights[sample - dz] - heights[sample + dz];
        const diagonal = heights[sample - dz - dx] - heights[sample + dz + dx];
        const nx = 2 * ew + diagonal - ns;
        const nz = 2 * ns + diagonal - ew;
        const scale = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
        normal[3 * i] = nx * scale;
        normal[3 * i + 1] = ny * scale;
        normal[3 * i + 2] = nz * scale;
        elevation[i] = y;
        position[3 * i] = (x + j) * 28.06;
        position[3 * i + 1] = y;
        position[3 * i + 2] = (z + k) * 28.06;
        if (!soft) {
          uv[2 * i] = (x + j - 255.5) / 2048;
          uv[2 * i + 1] = 1 - (z + k + 0.5) / 1024;
          const tint = palette[y > 2520 ? 3 : y > 2080 ? 2 : y > 1660 ? 1 : 0];
          // Shared vertices need identical tint regardless of tile order.
          const key = Math.imul(sample, 0x9e3779b1);
          const bits = Math.imul(key ^ (key >>> 16), 0x85ebca6b);
          const light = 0.74 + 0.4 * ((bits >>> 0) / 4294967296);
          colors[3 * i] = tint.r * light;
          colors[3 * i + 1] = tint.g * light;
          colors[3 * i + 2] = tint.b * light;
        }
        i++;
      }
    geometry.setAttribute("position", new T.BufferAttribute(position, 3));
    if (uv) geometry.setAttribute("uv", new T.BufferAttribute(uv, 2));
    if (colors)
      geometry.setAttribute("color", new T.BufferAttribute(colors, 3));
    const detailed = covered(x, z);
    // Only tiles with a middle mesh realign their diagonals. Distant tiles
    // share their immutable index and zero height offsets for the whole stage.
    geometry.setIndex(detailed ? grid.clone() : grid);
    geometry.setAttribute("normal", new T.BufferAttribute(normal, 3));
    if (!detailed) geometry.setAttribute("ridgeDelta", flat);
    return { geometry, detailed };
  }
  return { cols, step, elevation, tile };
}
