import * as T from "three";
import { passing, animate } from "./placards.js";
import { flagClock } from "./flags.js";

// Face centres measured across each eight-metre texture, from left to right.
const faces = [
  [
    34, 78, 127, 172, 214, 268, 317, 366, 413, 458, 506, 554, 612, 639, 685,
    730, 769, 822, 862,
  ],
  [
    68, 123, 177, 221, 273, 340, 385, 432, 475, 530, 586, 628, 680, 726, 773,
    822, 877,
  ],
].map((xs) => xs.map((x) => x / 900));

function cheer(shader) {
  Object.assign(shader.uniforms, {
    raceStation: passing,
    cheersEnabled: animate,
    cheerTime: flagClock,
  });
  shader.vertexShader =
    `
    attribute vec4 reaction;
    attribute vec2 relief;
    uniform float raceStation, cheersEnabled, cheerTime;
  ` +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
    vec3 transformed=position;
    float gap=reaction.x-raceStation;
    float nearRail=1.-smoothstep(16.,36.,abs(gap));
    float response=cheersEnabled*nearRail*reaction.z;
    // Limit foreshortening at grazing angles along the barriers.
    transformed.xz+=relief*min(1.,3.0/(3.+abs(gap)));
    vec2 phases=reaction.yw;
    vec2 beats=sin(phases+cheerTime*(4.4+0.7*sin(phases)));
    float beat=.5*(beats.x+beats.y);
    transformed.y+=response*(.044+.043*beat);
  `,
    );
}

export function crowdMaterial(material) {
  material.vertexColors = true;
  material.onBeforeCompile = cheer;
  material.map.anisotropy = 4;
  const depth = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking,
    map: material.map,
    alphaTest: material.alphaTest,
    side: T.DoubleSide,
  });
  depth.onBeforeCompile = cheer;
  return depth;
}

const random = (n) => {
  const x = Math.sin(n * 128.51 + 2.3) * 39471.35;
  return x - Math.floor(x);
};

// Group the centre and two edges of each body into one shallow relief.
// The bottom stays behind the fence when a spectator rises.
export function audienceMesh(variant, material, depth, frame, shoulder) {
  const pos = [],
    colors = [],
    uv = [],
    reaction = [],
    offsets = [],
    strips = [];
  const point = new T.Vector3();
  function add(s, side, row, flip, inside, key) {
    const first = pos.length / 3;
    const centers = faces[variant];
    const tint = new T.Color(0xfff6ed);
    const n = centers.length;
    for (let j = 0; j <= 2 * n; j++) {
      const k = j >> 1;
      const edge = !(j % 2);
      const u = edge
        ? k === 0
          ? 0
          : k === n
            ? 1
            : (centers[k - 1] + centers[k]) / 2
        : centers[k];
      const station = s + 8 * (flip ? 1 - u : u);
      const seed = key * 31 + k;
      const previous = edge ? seed - 1 : seed;
      const amount = (random(seed) + random(previous)) * 0.5;
      const relief = inside ? 0.022 : 0.057;
      const gap = inside ? -0.095 : 0.28 + row * 0.66;
      const height = (row ? 0.24 : 0) + 0.1 * amount;
      const mat = frame(station);
      const distance = shoulder(station) + gap;
      const phase = 6.28 * random(seed + 152);
      for (const v of [0, 0.37, 1]) {
        const offset = relief * (edge ? 0.38 : -(0.52 + amount * 0.48));
        const bulge = side * offset * (v === 0 ? 0.45 : 1);
        offsets.push(mat.elements[0] * bulge, mat.elements[2] * bulge);
        point.set(side * distance, 0, 0).applyMatrix4(mat);
        pos.push(point.x, point.y + 0.68 + height + 2.12 * v, point.z);
        uv.push(u, v);
        const shade =
          (row ? 0.63 : 0.96) *
          (edge ? 0.91 : 1) *
          (v === 0 ? 0.43 : 1) *
          (0.88 + 0.16 * random(seed + 89));
        colors.push(tint.r * shade, tint.g * shade, tint.b * shade);
        reaction.push(
          station,
          phase,
          v === 0 ? 0 : v === 1 ? 1.27 : 0.75,
          6.28 * random(previous + 152),
        );
      }
    }
    strips.push({ first, s, columns: 2 * n });
  }
  function finish() {
    if (!strips.length) return;
    const g = new T.BufferGeometry();
    for (const [key, a, size] of [
      ["position", pos, 3],
      ["uv", uv, 2],
      ["color", colors, 3],
      ["reaction", reaction, 4],
      ["relief", offsets, 2],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(a, size));
    const indices = new T.BufferAttribute(
      new Uint16Array(strips.length * 2 * faces[variant].length * 12),
      1,
    ).setUsage(T.DynamicDrawUsage);
    g.setIndex(indices);
    const panel = new T.Mesh(g, material);
    panel.customDepthMaterial = depth;
    panel.frustumCulled = true;
    // Change only the index list, once per eight metres. Both levels
    // sample the same texture coordinates on the same curved road.
    let last;
    panel.updateCrowd = (station) => {
      const cell = Math.floor(station / 8);
      if (last === cell) return;
      if (
        last !== undefined &&
        !strips.some(
          ({ s }) =>
            Math.abs(s / 8 - last) <= 5 !== Math.abs(s / 8 - cell) <= 5,
        )
      ) {
        last = cell;
        return;
      }
      last = cell;
      let count = 0;
      const a = indices.array;
      for (const { first, s, columns } of strips) {
        const close = Math.abs(s / 8 - cell) <= 5;
        const steps = close ? columns : 8;
        for (let j = 0; j < steps; j++) {
          const l = first + 3 * Math.round((j * columns) / steps);
          const r = first + 3 * Math.round(((j + 1) * columns) / steps);
          const stride = close ? 1 : 2;
          for (let v = 0; v < 2; v += stride) {
            a[count++] = l + v;
            a[count++] = r + v;
            a[count++] = r + v + stride;
            a[count++] = l + v;
            a[count++] = r + v + stride;
            a[count++] = l + v + stride;
          }
        }
      }
      g.setDrawRange(0, count);
      indices.clearUpdateRanges();
      indices.addUpdateRange(0, count);
      indices.needsUpdate = true;
    };
    return panel;
  }
  return { add, finish };
}

// Individual supporters at the rail. The montage is 1254 px square, with
// uneven gutters and a slightly wider first portrait on the last row.
const frames = [
  [9, 316, 5, 411],
  [324, 631, 5, 411],
  [639, 949, 6, 411],
  [954, 1252, 6, 411],
  [2, 311, 424, 832],
  [320, 629, 421, 832],
  [639, 943, 423, 832],
  [953, 1251, 425, 832],
  [6, 318, 844, 1248],
  [337, 621, 844, 1248],
  [637, 946, 842, 1248],
  [958, 1250, 844, 1248],
];
export function railGroup(material, frame, shoulder) {
  const position = [],
    uv = [],
    color = [],
    relief = [],
    reaction = [],
    indices = [],
    ranges = [];
  const p = new T.Vector3();
  function add(s, side) {
    const key = s / 8 + side * 113;
    const first = indices.length;
    // Two clusters, with a sight line to the supporters further back.
    const count = 3 + Math.floor(random(key) * 3);
    // Both sides use the same shuffled list and take disjoint halves.
    const order = frames.map((_, i) => i);
    for (let j = order.length - 1; j > 0; j--) {
      const swap = Math.floor(random(s * 3 + j) * (j + 1));
      [order[j], order[swap]] = [order[swap], order[j]];
    }
    const shift = 0.65 + random(key + 159) * 1.3;
    for (let i = 0; i < count; i++) {
      const id = order[(side < 0 ? 0 : 6) + i];
      const [left, right, top, bottom] = frames[id];
      const seed = key * 29 + i;
      const station =
        s + shift + i * 0.78 + (i >= 2 ? 1.32 : 0) + 0.11 * random(seed);
      const mat = frame(station);
      const lateral = shoulder(station);
      const height = 0.89 + 0.17 * random(seed + 99);
      const width = (height * (right - left)) / (bottom - top);
      const turn = 0.42 + 0.21 * random(seed + 9);
      const phase = 6.28 * random(seed + 88);
      const flip = side < 0;
      const base = position.length / 3;
      for (let k = 0; k < 3; k++) {
        const t = k * 0.5,
          d = (t - 0.5) * width;
        for (let j = 0; j < 3; j++) {
          const v = j * 0.5;
          // Arc the shoulders away from the fence, keeping the waist hidden.
          const offset =
            0.07 + side * d * turn + (k === 1 ? -0.046 : 0.042) - 0.037 * v;
          p.set(
            side * (lateral + offset),
            0,
            side * d * Math.sqrt(1 - turn * turn),
          ).applyMatrix4(mat);
          position.push(p.x, p.y + 0.84 + height * v, p.z);
          uv.push(
            (left + (right - left) * (flip ? 1 - t : t)) / 1254,
            1 - (bottom - (bottom - top) * v) / 1254,
          );
          const shade =
            [0.35, 0.92, 1.03][j] *
            (k === 1 ? 1 : 0.85) *
            (0.86 + 0.14 * random(seed + 75));
          color.push(shade, shade * 0.96, shade * 0.91);
          relief.push(0, 0);
          const filming = [1, 7, 8].includes(id);
          reaction.push(
            station,
            phase,
            v * (filming ? 0.23 : 1.05),
            phase + 0.4,
          );
          if (k && j) {
            const a = base + 3 * k + j;
            indices.push(a - 4, a - 1, a, a - 4, a, a - 3);
          }
        }
      }
    }
    ranges.push({ s, first, end: indices.length });
  }
  function finish() {
    if (!ranges.length) return;
    const g = new T.BufferGeometry();
    for (const [name, values, size] of [
      ["position", position, 3],
      ["uv", uv, 2],
      ["color", color, 3],
      ["relief", relief, 2],
      ["reaction", reaction, 4],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(values, size));
    g.setIndex(indices);
    const panel = new T.Mesh(g, material);
    panel.customDepthMaterial = material.userData.cheerDepth;
    // Sections are built in station order. Keep one contiguous draw range
    // around the camera in both directions, including the rear view.
    let last;
    panel.updateCrowd = (station) => {
      const cell = Math.floor(station / 8) * 8;
      if (last === cell) return;
      last = cell;
      let first = g.index.count,
        end = 0;
      for (const r of ranges)
        if (Math.abs(r.s - cell) <= 64) {
          first = Math.min(first, r.first);
          end = r.end;
        }
      panel.visible = end > first;
      g.setDrawRange(first, Math.max(0, end - first));
    };
    return panel;
  }
  return { add, finish };
}
