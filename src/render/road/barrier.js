import * as T from "three";
import { spectatorZone } from "../../stage/summit.js";

// Build in road order so a single indexed draw covers both shoulders.
export function barrier(frame, shoulder, end) {
  const positions = [],
    colors = [],
    indices = [],
    spans = [];
  const steel = new T.Color(0xabb1b5);
  const flags = [
    [0x103a84, 0xfffcf0, 0xec243c],
    [0x16191f, 0xffcf21, 0xbf1327],
    [0x098548, 0xfffcf0, 0xdc2732],
  ].map((row) => row.map((c) => new T.Color(c)));
  const v = new T.Vector3();
  function edge(s, side) {
    return new T.Vector3(side * (shoulder(s) - 0.24), 0, 0).applyMatrix4(
      frame(s),
    );
  }
  function point(a, b, u, out, y, c, shade) {
    // Follow the exact chord of the vinyl, including across tight bends.
    v.lerpVectors(a, b, u);
    const inv = out / Math.hypot(b.z - a.z, b.x - a.x);
    positions.push(v.x + (a.z - b.z) * inv, v.y + y, v.z + (b.x - a.x) * inv);
    colors.push(c.r * shade, c.g * shade, c.b * shade);
  }
  function quad(stride) {
    const n = positions.length / 3 - 1;
    indices.push(n - stride - 1, n - stride, n, n - stride - 1, n, n - 1);
  }
  // The unseen back of the pipe is open. Its dark underside meets the hem.
  const profile = [
    [-0.004, 1.018, 0.28],
    [-0.014, 1.037, 0.57],
    [-0.007, 1.056, 0.86],
    [0.011, 1.063, 1],
    [0.032, 1.052, 0.7],
  ];
  function pipe(a, b, side) {
    for (let u = 0; u <= 1; u++)
      for (let i = 0; i < profile.length; i++) {
        const [out, h, shade] = profile[i];
        point(a, b, u, side * out, h, steel, shade);
        if (u && i) quad(profile.length);
      }
  }
  function drape(a, b, c, side, s, palette) {
    const depth = 0.65 + 0.12 * Math.sin(s);
    // Duplicate stripe boundaries for crisp colours. Six sections per stripe.
    for (let band = 0; band < 3; band++)
      for (let k = 0; k <= 6; k++) {
        const t = (band + k / 6) / 3;
        const u = 0.19 + t * 1.62;
        const fold = Math.sin(t * 27 + s) + 0.45 * Math.cos(t * 48 + s);
        const incline = 0.047 * Math.sin(s * 5) * (t - 0.5);
        const rows = [
          [0.035, 1.063, 0.82],
          [0.009, 1.075, 1],
          [-0.023, 1.051, 0.94],
          [-0.032 + 0.008 * fold, 0.86 + incline, 0.88],
          [-0.042 + 0.013 * fold, 1 - depth + 0.018 * fold + incline, 0.81],
          [-0.044 + 0.013 * fold, 0.986 - depth + 0.018 * fold + incline, 0.59],
        ];
        for (let j = 0; j < rows.length; j++) {
          const [out, h, shade] = rows[j];
          point(
            u <= 1 ? a : b,
            u <= 1 ? b : c,
            u <= 1 ? u : u - 1,
            side * out,
            h,
            palette[side < 0 ? band : 2 - band],
            shade * (1 - 0.09 * fold),
          );
          if (j && k) quad(rows.length);
        }
      }
  }
  for (let s = -16; s < end; s += 4) {
    if (s >= 0 && !spectatorZone(s)) continue;
    const first = indices.length;
    for (const side of [-1, 1]) {
      const pts = Array.from({ length: 5 }, (_, i) => edge(s + i, side));
      for (let i = 0; i < 4; i++) pipe(pts[i], pts[i + 1], side);
      const hash = Math.sin(s * 39.71 + side * 7.6) * 43831;
      const roll = hash - Math.floor(hash);
      if (roll < 0.135)
        drape(
          pts[1],
          pts[2],
          pts[3],
          side,
          s,
          flags[roll < 0.085 ? 0 : roll < 0.115 ? 1 : 2],
        );
    }
    spans.push({ s, first, end: indices.length });
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const mesh = new T.Mesh(
    g,
    new T.MeshPhongMaterial({
      side: T.DoubleSide,
      vertexColors: true,
      shininess: 36,
      specular: 0x34383b,
    }),
  );
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  let last;
  mesh.updateRange = (s) => {
    const cell = Math.floor(s / 4) * 4;
    if (cell === last) return;
    last = cell;
    let start = g.index.count,
      stop = 0;
    for (const r of spans)
      if (Math.abs(r.s - cell) <= 48) {
        start = Math.min(start, r.first);
        stop = r.end;
      }
    mesh.visible = stop > start;
    g.setDrawRange(start, Math.max(0, stop - start));
  };
  return mesh;
}
