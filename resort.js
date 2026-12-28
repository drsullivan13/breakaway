import * as T from "three";
import { ribbon } from "./pace-materials.js";

// Centre of the Peyragudes island in the IGN image and the OSRM arc.
// All decoration stays inside the kerb, well clear of the racing line.
export const island = { x: 43313.4, z: 16197.5, y: 1607.4, r: 9.8 };
let surface;
export function resort(batch, base, asphalt, grass, soft) {
  const { x, y, z, r } = island;
  const n = soft ? 48 : 80;
  function rings(rows, material) {
    const p = [],
      uv = [],
      color = [],
      index = [];
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n;
      for (let j = 0; j < rows.length; j++) {
        const [radius, h, light] = rows[j],
          u = radius * Math.cos(a),
          v = radius * Math.sin(a);
        p.push(x + u, y + h - v * 0.003, z + v);
        uv.push(u / 5, v / 5);
        color.push(light, light, light);
        if (j) {
          const k = i * rows.length + j,
            b = ((i + 1) % n) * rows.length + j;
          index.push(k - 1, b - 1, k, b - 1, b, k);
        }
      }
    }
    const g = new T.BufferGeometry();
    for (const [key, a, count] of [
      ["position", p, 3],
      ["uv", uv, 2],
      ["color", color, 3],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(a, count));
    g.setIndex(index);
    g.computeVertexNormals();
    const m = new T.Mesh(g, material);
    m.receiveShadow = true;
    batch.add(m);
  }
  surface ??= ribbon(asphalt.map, false);
  rings(
    [
      [r - 0.45, 0.14, 2.9],
      [r, 0.11, 3.4],
      [r + 0.04, -0.072, 1.48],
      [r + 0.42, -0.075, 0.29],
      [12, -0.085, 0.46],
      [18, -0.105, 0.44],
      [20, -0.15, 0.38],
      [20.12, -0.151, 1.96],
      [20.33, -0.155, 1.96],
      [20.5, -0.16, 0.4],
      [20.65, -1.95, 0.14],
    ],
    surface,
  );
  rings(
    [
      [0, 1.08, 0.43],
      [3.4, 1.04, 0.65],
      [6.8, 0.62, 0.95],
      [r - 0.4, 0.08, 0.69],
    ],
    grass,
  );
  // Grade the outer lip into the surrounding terrain.
  rings(
    [
      [20.43, -0.176, 0.61],
      [20.85, -0.15, 0.83],
      [24.3, -1.49, 0.69],
      [26, -2.65, 0.55],
    ],
    grass,
  );
  base.position.set(x, y, z);
  base.rotation.set(0, 0, 0);
  base.updateMatrix();
  const shape = (...args) => batch.shape(...args);
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4,
      radius = 1 + Math.sqrt(i) * 1.47;
    const h = 0.9 + 0.36 * Math.cos(i * 13.23);
    for (let j = 0; j < 2; j++)
      shape(
        "leaf" + (2 + (i % 2)),
        0x988f66,
        radius * Math.cos(a),
        0.86 + h * 0.22,
        radius * Math.sin(a),
        2.7,
        h,
        1,
        0,
        a + j * Math.PI * 0.5,
      );
  }
  for (const a of [0, 1.52, 2.96, 4.48])
    for (let j = 0; j < 2; j++)
      shape(
        "leaf3",
        0x918f68,
        2 * Math.cos(a),
        2.98,
        2 * Math.sin(a),
        3.8,
        5.7,
        1,
        0,
        a + j * Math.PI * 0.5,
      );
  // A right-pointing chevron board faces the east approach.
  for (const [yaw, cx, cz, altitude] of [
    [2.24, x + 8.42 * Math.sin(2.24), z + 8.42 * Math.cos(2.24), y],
    [Math.PI, 43297.8, 16208.4, y - 0.3],
  ]) {
    base.position.set(cx, altitude, cz);
    base.rotation.set(0, yaw, 0);
    base.updateMatrix();
    for (const u of [-0.88, 0.88])
      shape("bar", 0x767c7f, u, 0.65, 0, 0.045, 1.28, 0.045);
    shape("box", 0xe5e6de, 0, 1.42, 0, 3.34, 0.87, 0.09);
    shape("box", 0x114d99, 0, 1.42, 0.053, 3.26, 0.78, 0.036);
    for (let i = -2; i <= 2; i++)
      for (const sign of [-1, 1])
        shape(
          "box",
          0xf6f4e9,
          i * 0.63,
          1.42 + sign * 0.151,
          0.083,
          0.434,
          0.137,
          0.026,
          0,
          0,
          -sign * 0.84,
        );
  }
}
