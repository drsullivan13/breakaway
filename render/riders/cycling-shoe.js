import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Millimetres from the cleat. Follow the upturned toe, arch and heel
// separately on the sole and the upper.
const last = [
  [-148, 4, 26, 32],
  [-143, 21, 21, 41],
  [-132, 37, 15, 49],
  [-115, 46, 10, 54],
  [-89, 51, 6, 59],
  [-60, 52, 5, 64],
  [-33, 51, 5, 73],
  [-9, 49, 5, 86],
  [13, 46, 6, 96],
  [32, 43, 10, 97],
  [53, 41, 13, 91],
  [74, 42, 12, 93],
  [91, 41, 10, 101],
  [106, 37, 9, 105],
  [117, 30, 10, 101],
  [124, 21, 12, 92],
  [128, 12, 17, 83],
  [130, 3, 28, 69],
];
const carbon = 0x171b25,
  rubber = 0x323543,
  pearl = 0xf5f4ef,
  silver = 0xa6b2be;
export function cyclingShoe(low, pack = false) {
  const compact = pack || low;
  const rows =
    low && pack
      ? [0, 3, 5, 8, 10, 12, 14, 17].map((i) => last[i])
      : compact
        ? [0, 2, 4, 6, 8, 10, 12, 14, 16, 17].map((i) => last[i])
        : last;
  // Width and height from the centre seam down one side of the shoe.
  const half =
    pack && low
      ? [
          [0, 1],
          [0.88, 0.69],
          [1, 0.23],
          [0.9, 0.1],
          [0, 0],
        ]
      : compact
        ? [
            [0, 1],
            [0.68, 0.87],
            [0.98, 0.53],
            [1, 0.22],
            [0.97, 0.15],
            [0, 0],
          ]
        : [
            [0, 1],
            [0.38, 0.97],
            [0.72, 0.86],
            [0.93, 0.67],
            [1, 0.4],
            [1, 0.235],
            [0.995, 0.19],
            [0.97, 0.15],
            [0.82, 0.043],
            [0, 0],
          ];
  const section = half.concat(
    half
      .slice(1, -1)
      .reverse()
      .map(([x, y]) => [-x, y]),
  );
  const p = [],
    c = [],
    idx = [],
    n = section.length;
  for (const [z, w, b, h] of rows) {
    for (const [j, [x, y]] of section.entries()) {
      const k = p.length / 3;
      p.push(x * w, b + (h - b) * y, z);
      const color =
        y <= 0.15
          ? carbon
          : y < 0.2
            ? rubber
            : z > 32 && z < 117 && y > 0.85
              ? rubber
              : z >= 128
                ? carbon
                : z >= 117
                  ? silver
                  : pearl;
      new T.Color(color).multiplyScalar(y < 0.25 ? 0.68 : 1).toArray(c, k * 3);
      if (k >= n) {
        const a = j === n - 1 ? k - n + 1 : k + 1;
        idx.push(k - n, k, a, a, a - n, k - n);
      }
    }
  }
  for (let j = 1; j < n - 1; j++) {
    const back = p.length / 3 - n;
    idx.push(0, j, j + 1, back, back + j + 1, back + j);
  }
  const g = new T.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  g.computeVertexNormals();
  const pieces = [g];
  function trim(part, color, x, y, z) {
    part.translate(x, y, z);
    part.deleteAttribute("uv");
    const tones = [],
      tone = new T.Color(color);
    for (let i = 0; i < part.attributes.position.count; i++)
      tone.toArray(tones, i * 3);
    part.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
    pieces.push(part);
  }
  if (!pack) {
    trim(new T.BoxGeometry(44, 7, 45), rubber, 0, 3, 0);
    trim(new T.BoxGeometry(37, 6, 28), carbon, 0, 8, 99);
    for (const [z, y, width] of [
      [-34, 73, 51],
      [1, 91, 48],
    ]) {
      // A closure band wraps over the instep. Its two ends tuck into the upper.
      const path = new T.CatmullRomCurve3(
        [-1, -0.74, 0, 0.74, 1].map(
          (f) => new T.Vector3(f * width, y + 2 - 21 * f * f, z),
        ),
      );
      trim(new T.TubeGeometry(path, low ? 4 : 8, 3.4, 5), silver, 0, 0, 0);
      for (const side of [-1, 1]) {
        const dial = new T.CylinderGeometry(10, 11, 7, low ? 7 : 12).rotateZ(
          Math.PI / 2,
        );
        trim(dial, carbon, side * (width - 1), y - 20, z);
        if (!low)
          trim(
            new T.CylinderGeometry(6, 6, 1, 10).rotateZ(Math.PI / 2),
            silver,
            side * (width + 2.5),
            y - 20,
            z,
          );
      }
    }
    // Project each vent onto the actual faceted upper at construction time.
    const shell = new T.Mesh(g, null);
    const ray = new T.Raycaster();
    ray.ray.direction.set(0, -1, 0);
    shell.material = { side: T.FrontSide };
    for (const s of [-1, 1]) {
      trim(new T.BoxGeometry(6, 8, 41).rotateX(0.41), carbon, s * 40, 52, 77);
      if (!low)
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 2; j++) {
            const z = -92 + i * 7,
              x = s * (18 + j * 9);
            ray.ray.origin.set(x, 120, z);
            const hit = ray.intersectObject(shell, false)[0];
            const vent = new T.CircleGeometry(1.6, 6);
            vent.applyQuaternion(
              new T.Quaternion().setFromUnitVectors(
                new T.Vector3(0, 0, 1),
                hit.face.normal,
              ),
            );
            trim(vent, rubber, x, hit.point.y + 0.45, z);
          }
    }
  }
  const shoe = mergeGeometries(pieces);
  for (const part of pieces) part.dispose();
  return shoe.scale(0.001, 0.001, 0.001);
}
export const shoeFinish = () =>
  new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 34,
    specular: 0x242630,
  });
