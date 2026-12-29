import { BufferGeometry, Float32BufferAttribute } from "three";
import { saddleRise } from "../../sim/bike-fit.js";

// Sections in mm from nose to tail. Each gives Z, half-width, centre
// height, half-thickness, relief depth and setback of the two wings.
const sections = [
  [28, 8, 945, 6, 0, 0],
  [36, 18, 946, 11, 0, 0],
  [64, 21, 948, 13, 1, 0],
  [114, 22, 950, 14, 3, 0],
  [155, 27, 951, 15, 5, 0],
  [187, 40, 952, 16, 7, 0],
  [220, 63, 953, 17, 8, 0],
  [244, 73, 954, 16, 9, 0],
  [263, 75, 955, 15, 10, 4],
  [282, 70, 958, 13, 10, 10],
  [292, 60, 959, 9, 9, 15],
  [296, 49, 959, 5, 7, 16],
];

export function saddleShell(low, pack = false) {
  const n = pack ? (low ? 4 : 6) : (low ? 8 : 20);
  const xyz = [], uv = [], indices = [];
  const rings = pack
    ? (low ? [1, 7, 11] : [1, 4, 7, 11])
    : (low ? [0, 1, 3, 4, 6, 8, 10, 11] : sections.keys());
  let row = 0;
  for (const i of rings) {
    const [z, width, height, radius, dip, setback] = sections[i];
    for (let j = 0; j < n; j++) {
      const angle = (2 * Math.PI * j) / n;
      const x = Math.cos(angle), y = Math.sin(angle);
      const relief = dip * Math.max(0, 1 - 4 * x * x);
      const wing = 4 * x * x * (1 - x * x);
      xyz.push(
        width * x / 1000,
        saddleRise + (height + radius * y - relief) / 1000,
        (z + setback * wing) / 1000,
      );
      uv.push(j / n, i / (sections.length - 1));
      if (row) {
        const a = (row - 1) * n + j, b = (row - 1) * n + (j + 1) % n;
        indices.push(a, b, a + n, b, b + n, a + n);
      }
    }
    row++;
  }
  // Join the top and underside at matching widths so the rear edge
  // follows the relief channel without spanning the notch.
  for (const end of [0, row - 1]) {
    const base = end * n;
    for (let j = 0; j < n / 2; j++) {
      const a = base + j, b = a + 1;
      const c = base + (n - j) % n, d = base + n - j - 1;
      if (a !== c) indices.push(a, end ? b : c, end ? c : b);
      if (b !== d) indices.push(c, end ? b : d, end ? d : b);
    }
  }
  const shell = new BufferGeometry();
  shell.setAttribute("position", new Float32BufferAttribute(xyz, 3));
  shell.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  shell.setIndex(indices);
  shell.computeVertexNormals();
  return shell;
}
