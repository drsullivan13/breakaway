import { gears, sprockets } from "../../sim/gearing.js";
import * as T from "three";

const tau = Math.PI * 2,
  pitch = 0.0127;
export const driveLine = 0.057;
export const frontTeeth = 50,
  rearTeeth = 23;
export const driveRatio = frontTeeth / rearTeeth;
// Signed pitch radii reverse the wrap on the upper guide wheel. The
// coordinates are height and distance rearwards in the bicycle frame.
export const cogX = (teeth) => 0.039 + sprockets.indexOf(teeth) * 0.00348;
export const ringX = (teeth) => (teeth === 50 ? driveLine : 0.048);

// Solve cage rotation at build time. Include the lateral distance of
// both cross-chain spans in the 120-link path.
export function layout({ front, rear }) {
  const frontX = ringX(front),
    rearX = cogX(rear);
  const set = [
    { x: frontX, y: 0.32, z: 0.03, r: (front * pitch) / tau },
    { x: rearX, y: 0.344, z: 0.51, r: (rear * pitch) / tau },
    { x: rearX, y: 0, z: 0.504, r: (-11 * pitch) / tau },
    { x: rearX, y: 0, z: 0, r: (12 * pitch) / tau },
  ];
  set[2].y = set[1].y - set[1].r - 0.034;
  let lo = -1.1,
    hi = 1.1;
  for (let i = 0; i < 22; i++) {
    const a = (lo + hi) / 2;
    set[3].y = set[2].y - 0.095 * Math.cos(a);
    set[3].z = set[2].z + 0.095 * Math.sin(a);
    if (chainPath(true, set).at(-1).distance < 120 * pitch) lo = a;
    else hi = a;
  }
  return set;
}
export const wheels = layout({ front: frontTeeth, rear: rearTeeth });
export const layouts = gears.map(layout);
export function chainPath(low, set = wheels) {
  const tangent = set.map(({ y, z, r }, i) => {
    const next = set[(i + 1) % set.length],
      dy = next.y - y,
      dz = next.z - z;
    return Math.atan2(dz, dy) - Math.acos((r - next.r) / Math.hypot(dy, dz));
  });
  const path = [];
  let distance = 0;
  for (let i = 0; i < set.length; i++) {
    const { y, z, r } = set[i],
      start = tangent[(i + 3) % 4],
      sign = Math.sign(r);
    const span = sign * ((sign * (tangent[i] - start) + tau) % tau);
    const x = set[i].x ?? driveLine;
    const steps = Math.ceil(Math.abs(span) * (low ? 4 : 8));
    for (let j = 0; j <= steps; j++) {
      const a = start + (span * j) / steps,
        ny = Math.cos(a),
        nz = Math.sin(a);
      const Y = y + ny * r,
        Z = z + nz * r;
      if (j) distance += Math.abs(span * r) / steps;
      else if (i)
        distance += Math.hypot(
          Y - path.at(-1).y,
          Z - path.at(-1).z,
          x - path.at(-1).x,
        );
      path.push({ x, y: Y, z: Z, ny, nz, distance, wheel: i });
    }
  }
  distance += Math.hypot(
    path[0].y - path.at(-1).y,
    path[0].z - path.at(-1).z,
    path[0].x - path.at(-1).x,
  );
  path.push({ ...path[0], distance });
  return path;
}

// Each repeat covers two half-inch pitches, including alternating inner
// and outer side plates. Trilinear mip filtering merges the pins at distance.
function plates() {
  const data = new Uint8Array(64 * 16 * 4);
  for (let j = 0; j < 16; j++)
    for (let i = 0; i < 64; i++) {
      const x = (((i + 0.5) % 32) - 16) / 16,
        y = (j - 7.5) / 8;
      const pin = Math.hypot(x * 1.55, y);
      const value =
        pin < 0.31
          ? 85
          : pin < 0.51
            ? 235
            : Math.abs(y) > 0.94 - 0.38 * Math.abs(x)
              ? 43
              : i < 32
                ? 182
                : 145;
      data.set([value, value + 2, value + 5, 255], (j * 64 + i) * 4);
    }
  const map = new T.DataTexture(data, 64, 16);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

export function buildChain(g, m, low) {
  g.driveChain = geometry(low, wheels);
  const variants = layouts.map((set) => geometry(low, set));
  g.driveChain.userData.select = (gear) => variants[gear] ?? g.driveChain;
  m.driveChain = new T.MeshPhongMaterial({
    map: plates(),
    shininess: 42,
    specular: 0x383d42,
  });
}
function geometry(low, set) {
  const path = chainPath(low, set),
    length = path.at(-1).distance;
  const repeats = Math.round(length / (pitch * 2));
  // Closed rectangular cross-section with separate normals for the edges.
  const position = [],
    normal = [],
    uv = [],
    idx = [];
  const corners = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ];
  for (const { x: axle, y, z, ny, nz, distance } of path) {
    for (let i = 0; i < 4; i++) {
      const a = corners[i],
        b = corners[(i + 1) % 4],
        nx = (a[0] + b[0]) * 0.5,
        n = (a[1] + b[1]) * 0.5;
      const k = position.length / 3;
      for (const [x, r] of [a, b]) {
        position.push(
          axle + x * 0.0031,
          y + ny * r * 0.0042,
          z + nz * r * 0.0042,
        );
        normal.push(nx, n * ny, n * nz);
        uv.push((distance * repeats) / length, r * 0.5 + 0.5);
      }
      if (k >= 8) idx.push(k - 8, k - 7, k, k, k - 7, k + 1);
    }
  }
  const chain = new T.BufferGeometry();
  chain.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  chain.setAttribute("normal", new T.Float32BufferAttribute(normal, 3));
  chain.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  chain.setIndex(idx);
  return chain;
}
export function chainOffset(phase) {
  // Positive crank phase draws the top span forward, opposite the UV path.
  const repeats = (phase * frontTeeth) / (2 * tau);
  return repeats - Math.floor(repeats);
}
