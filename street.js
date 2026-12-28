// Survey positions and all setback distances are in metres. Test an outward
// ray from the centreline against the local axes of each mapped footprint.
export function frontage(x, z, dx, dz, buildings) {
  let hit = Infinity;
  for (const h of buildings) {
    const u = (h.x - x) * h.c - (h.z - z) * h.t,
      v = (h.x - x) * h.t + (h.z - z) * h.c;
    const a = dx * h.c - dz * h.t,
      b = dx * h.t + dz * h.c;
    if (
      (Math.abs(a) < 1e-8 && Math.abs(u) > h.w) ||
      (Math.abs(b) < 1e-8 && Math.abs(v) > h.d)
    )
      continue;
    const A = Math.abs(a) < 1e-8 ? -Infinity : (u - Math.sign(a) * h.w) / a;
    const B = Math.abs(b) < 1e-8 ? -Infinity : (v - Math.sign(b) * h.d) / b;
    const near = Math.max(0, A, B);
    if (near >= hit) continue;
    const far = Math.min(
      Math.abs(a) < 1e-8 ? Infinity : (u + Math.sign(a) * h.w) / a,
      Math.abs(b) < 1e-8 ? Infinity : (v + Math.sign(b) * h.d) / b,
    );
    if (far > near) hit = near;
  }
  return hit;
}
export function streets({
  at,
  direction,
  shoulder,
  urban,
  edgeShift,
  homes,
  ground,
  shade,
}) {
  function project(s, x, z) {
    // Two tangent projections find the station of this particular doorway
    // even when the centre of a long building sits high above the street.
    let station = s;
    for (let i = 0; i < 2; i++) {
      const yaw = direction(station);
      station -=
        (x - at(station, 0)) * Math.sin(yaw) +
        (z - at(station, 1)) * Math.cos(yaw);
    }
    return station;
  }
  function threshold(s, x, z, fallback, eave) {
    const station = project(s, x, z);
    if (!urban(station)) return fallback;
    const y = at(station);
    if (eave - y < 2.54 || Math.abs(y - fallback) > 2.35) return fallback;
    const setback =
      Math.hypot(x - at(station, 0), z - at(station, 1)) - shoulder(station);
    return setback < 7.3 ? y + 0.075 : fallback;
  }
  function shopClear(s, x, z, X, Z, bottom) {
    const station = project(s, X, Z);
    if (
      !urban(station) ||
      bottom - at(station) < 2.2 ||
      bottom - at(station) > 4.8
    )
      return false;
    const dx = at(station, 0) - X,
      dz = at(station, 1) - Z;
    const distance = Math.hypot(dx, dz);
    const setback = distance - shoulder(station);
    if (setback < 0.45 || setback > 7.4) return false;
    // Reject end walls and canopies directed into a back garden.
    return (
      dx * (X - x) + dz * (Z - z) > 0.64 * distance * Math.hypot(X - x, Z - z)
    );
  }
  const aprons = new Map();
  function build(start, face) {
    const blocks = [];
    for (let i = start / 160 - 1; i <= start / 160 + 1; i++) {
      for (const [s, x, z, , w, d, yaw] of homes[i] ?? []) {
        if (s < start - 44 || s > start + 204) continue;
        blocks.push({
          x,
          z,
          radius: Math.hypot(w, d) * 0.5 + 17,
          w: w / 2,
          d: d / 2,
          c: Math.cos(yaw),
          t: Math.sin(yaw),
        });
      }
    }
    if (!blocks.length) return;
    const rubble = [3, 0.014, 0.09, 0.235, 0.262],
      cap = [3, 0.198, 0.569, 0.811, 0.597];
    const stone = 0xddcfba;
    for (const side of [-1, 1]) {
      let prev, open;
      const base = 1.68,
        back = 2.06;
      function end(p) {
        face(
          [
            p.pt(base, -0.43),
            p.pt(back, -0.43),
            p.pt(back, p.top + 0.09),
            p.pt(base, p.top + 0.09),
          ],
          stone,
          rubble,
          [0.22, 0.22, 0.74, 0.74],
        );
      }
      function close() {
        if (open) end(open);
        open = null;
      }
      for (let s = start; s <= start + 160; s += 2) {
        if (!urban(s)) {
          close();
          prev = null;
          continue;
        }
        const shift = edgeShift?.get(side * s);
        const x = at(s, 0) + (shift?.x ?? 0),
          z = at(s, 1) + (shift?.z ?? 0),
          y = at(s),
          edge = shoulder(s),
          yaw = direction(s),
          dx = side * Math.cos(yaw),
          dz = -side * Math.sin(yaw);
        const pt = (out, h) => [
          x + dx * (edge + out),
          y + h,
          z + dz * (edge + out),
        ];
        const dist = frontage(x, z, dx, dz, blocks) - edge;
        const height = (out) =>
          ground(x + dx * (edge + out), z + dz * (edge + out)) ?? y;
        const approach = dist < 7.4 && height(dist) < y + 1.4;
        const width = approach ? Math.max(1.48, dist + 0.52) : 1.76;
        const light = 1 - 0.46 * shade(s, side * (edge + 1.24));
        const bank = height(12) - y;
        const top = Math.min(1.96, 0.78 + 0.34 * Math.max(0, bank));
        aprons.set(side * s, width);
        const cur = { pt, dist, approach, light, top, bank };
        if (prev) {
          const a = prev,
            b = cur;
          const paving = a.approach || b.approach;
          if (
            !paving &&
            blocks.some(
              (h) =>
                (h.x - x) * dx + (h.z - z) * dz > 0 &&
                (h.x - x) ** 2 + (h.z - z) ** 2 < h.radius * h.radius,
            ) &&
            Math.min(a.dist, b.dist) > 2.5 &&
            (Math.max(a.bank, b.bank) > 0.12 ||
              Math.floor((s + side * 4) / 2) % 12 < 9)
          ) {
            if (!open) end(a);
            open = b;
            const quad = (o, h, O, H, tex, tint, shade) =>
              face(
                [a.pt(o, h(a)), b.pt(o, h(b)), b.pt(O, H(b)), a.pt(O, H(a))],
                tint,
                tex,
                shade,
              );
            const crest = (p) => p.top,
              rim = (p) => p.top + 0.092;
            quad(base, () => -0.43, base, crest, rubble, stone, [
              0.16,
              0.16,
              b.light * 0.84,
              a.light * 0.84,
            ]);
            quad(
              base - 0.042,
              crest,
              base - 0.042,
              rim,
              cap,
              0xb4a89a,
              [0.53, 0.53, 0.8, 0.8],
            );
            quad(base - 0.042, rim, back, rim, cap, 0xeee2d1, [
              a.light,
              b.light,
              b.light,
              a.light,
            ]);
            quad(
              back,
              rim,
              back,
              () => -1.4,
              rubble,
              0x8a7e6e,
              [0.85, 0.85, 0.28, 0.28],
            );
          } else close();
        }
        prev = cur;
      }
      close();
    }
  }
  return {
    threshold,
    shopClear,
    build,
    width: (s, side) =>
      aprons.get(side * s) ?? (urban(s) && s > 960 ? 1.76 : undefined),
  };
}
