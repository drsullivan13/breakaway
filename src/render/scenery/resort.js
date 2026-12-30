import { chevrons } from "../road/bend-signs.js";
import * as T from "three";
import { at, courseMetres } from "../../race.js";
import { ringCentre, scanOrigin } from "../road/road-markings.js";

// Centre of the Peyragudes island in the IGN image and the OSRM arc.
// All decoration stays inside the kerb, well clear of the racing line.
export const island = { x: 43313.4, z: 16197.5, y: 1607.4, r: 9.8 };
export function resort(batch, base, asphalt, grass, soft) {
  const { x, y, z, r } = island;
  const n = soft ? 48 : 80;
  // Match the circular part of the surveyed racing line. Keep the UV
  // seam on the unused side of the island, away from entry and exit.
  const radiusAtLine = 15.94;
  const anchor = Math.atan2(at(16000, 1) - z, at(16000, 0) - x);
  const metres = courseMetres(16000);
  const origin = scanOrigin(metres / 5);
  function rings(rows, material) {
    const paved = material === asphalt;
    const place = [];
    const p = [],
      uv = [],
      color = [],
      index = [];
    for (let i = 0; i < n + Number(paved); i++) {
      const a = (2 * Math.PI * i) / n - 2 * Math.PI;
      const cos = Math.cos(a), sin = Math.sin(a);
      const roadV = (metres + (anchor - a) * radiusAtLine) / 5;
      for (let j = 0; j < rows.length; j++) {
        const [radius, h, light] = rows[j],
          u = radius * cos,
          v = radius * sin;
        p.push(x + u, y + h - v * 0.003, z + v);
        if (paved) {
          uv.push((radius - radiusAtLine) / 5, roadV);
          // Use the unmarked centre of the ring for the paint mask.
          // Negative marking styles carry kerb and gutter brightness.
          place.push(0, ringCentre, -light / 0.45, roadV - origin);
        } else {
          uv.push(u / 5, v / 5);
          color.push(light, light, light);
        }
        if (j && i < n) {
          const k = i * rows.length + j,
            b = (paved ? i + 1 : (i + 1) % n) * rows.length + j;
          index.push(k - 1, b - 1, k, b - 1, b, k);
        }
      }
    }
    const g = new T.BufferGeometry();
    for (const [key, a, count] of [
      ["position", p, 3],
      ["uv", uv, 2],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(a, count));
    if (paved) {
      g.setAttribute("roadPlace", new T.Float32BufferAttribute(place, 4));
      g.setAttribute("chalkPlace", new T.BufferAttribute(new Float32Array(p.length), 3));
    } else g.setAttribute("color", new T.Float32BufferAttribute(color, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const m = new T.Mesh(g, material);
    m.receiveShadow = true;
    batch.add(m);
    if (paved) batch.apron = m;
  }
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
    asphalt,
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
        2.7,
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
        3.8,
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
    chevrons(shape, 1, true);
  }
}
