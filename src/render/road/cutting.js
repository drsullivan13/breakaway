import * as T from "three";
// D618. The visible limits of the cutting come from the roadside photos.
// Interpolate across chunk seams in stage metres, not chunk-local coordinates.
export function cutting(batch, start, frame, edge, materials, soft) {
  const lo = Math.max(start, 512),
    hi = Math.min(start + 160, 816);
  if (lo >= hi) return;
  const pos = [],
    idx = [],
    uv = [],
    colors = [],
    p = new T.Vector3();
  const steps = soft ? 6 : 12;
  for (let s = lo; s <= hi; s += soft ? 2 : 1) {
    const transform = frame(s);
    const width = edge(s);
    const envelope =
      T.MathUtils.smoothstep(s, 512, 578) *
      (1 - T.MathUtils.smoothstep(s, 757, 816));
    const h =
      1.1 +
      envelope * (9 + 1.5 * Math.sin(s * 0.142) + 0.6 * Math.cos(s * 0.61));
    for (let j = 0; j <= steps; j++) {
      const u = j / steps,
        y = -0.76 + h * u;
      const stratum = s + 0.55 * y;
      const fault =
        0.38 * Math.sin(stratum * 1.18) +
        0.6 * Math.sin(stratum * 0.42) +
        0.13 * Math.cos(s * 6.72 + y * 3);
      const x =
        width +
        1.82 +
        u * u * 3.6 +
        fault * (0.6 + u * 0.3) +
        0.21 * Math.sin(s * 0.07);
      p.set(x, y, 0).applyMatrix4(transform);
      const k = pos.length / 3;
      pos.push(p.x, p.y, p.z);
      uv.push((s + 0.26 * y) / 6.7, y / 6);
      const light =
        (0.84 + 0.24 * Math.sin(stratum * 1.18)) *
        (0.44 + 0.56 * T.MathUtils.smoothstep(y, -0.45, 1.1));
      colors.push(
        light * 0.37,
        light * (0.64 + u * 0.22),
        light * (1.19 - 0.34 * u),
      );
      if (s > lo && j) {
        const a = k - steps - 1;
        idx.push(a - 1, a, k, k, k - 1, a - 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", pos, 3],
    ["uv", uv, 2],
    ["color", colors, 3],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, size));
  g.setIndex(idx);
  g.computeVertexNormals();
  materials.cutting ??= new T.MeshLambertMaterial({
    map: materials.stone.map,
    side: T.DoubleSide,
    vertexColors: true,
    flatShading: true,
  });
  const m = new T.Mesh(g, materials.cutting);
  m.receiveShadow = true;
  m.castShadow = !soft;
  batch.add(m);
}
