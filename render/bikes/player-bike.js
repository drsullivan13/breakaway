import { cages } from "../riders/rider-motion.js";
import { saddleRise } from "../../bike-fit.js";
import { rivalBike, teamFinish } from "./rival-bike.js";
import { sprockets } from "../../gearing.js";
import {
  buildChain,
  driveLine,
  wheels,
  layouts,
  cogX,
  ringX,
} from "./drivetrain.js";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// All dimensions in metres, forward along -Z, rider's right along +X.
// Independent assemblies keep small parts out of the per-frame update.
export function buildBike(g, m, low) {
  const V = T.Vector3,
    pi = Math.PI,
    tau = 2 * pi;
  const dark = 0x151923,
    carbon = 0x323643,
    ink = 0x101217,
    light = 0xf3f3ef,
    metal = 0x959aa2,
    team = 0xffcc05;
  const frontParts = [];
  let rotating = false;
  const parts = [],
    radial = low ? 6 : 12,
    round = low ? 24 : 48;
  const coat = low
    ? new T.MeshPhongMaterial({ vertexColors: true, shininess: 50 })
    : new T.MeshPhysicalMaterial({
        vertexColors: true,
        clearcoat: 0.85,
        clearcoatRoughness: 0.16,
        metalness: 0.16,
        roughness: 0.33,
      });
  const matte = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 21,
    specular: 0x38383a,
  });
  function paint(mesh, color) {
    const a = new Float32Array(3 * mesh.attributes.position.count),
      col = new T.Color(color);
    for (let i = 0; i < a.length; i += 3) col.toArray(a, i);
    mesh.setAttribute("color", new T.BufferAttribute(a, 3));
    mesh.userData.teamPaint = color === team;
    (rotating ? frontParts : parts).push(mesh);
  }
  function finish(k, mat = matte, partsForMesh = parts) {
    const parts = partsForMesh;
    g[k] = mergeGeometries(parts);
    if (k === "carbonFork" || k === "carbonFrame" || k === "carbonWheel") {
      const mask = new Uint8Array(g[k].attributes.position.count);
      let offset = 0;
      for (const part of parts) {
        const end = offset + part.attributes.position.count;
        if (part.userData.teamPaint) mask.fill(1, offset, end);
        offset = end;
      }
      g[k].setAttribute("teamPaint", new T.BufferAttribute(mask, 1));
    }
    m[k] = mat;
    for (let p of parts) p.dispose();
    parts.length = 0;
  }
  function rod(a, b, r, c, end = r, n = radial, closed = false) {
    const start = new V(...a),
      v = new V(...b).sub(start),
      mid = start.clone().addScaledVector(v, 0.5);
    const mesh = new T.CylinderGeometry(end, r, v.length(), n, 1, !closed);
    mesh.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), v.normalize()),
    );
    paint(mesh.translate(...mid.toArray()), c);
  }
  function turn(x, r, w, c, n = round) {
    rod([x - w / 2, 0, 0], [x + w / 2, 0, 0], r, c, r, n, true);
  }
  function curve(path, r, c, n = 10) {
    const spline = new T.CatmullRomCurve3(path.map((p) => new V(...p)));
    paint(
      new T.TubeGeometry(spline, low ? Math.ceil(n * 0.65) : n, r, radial),
      c,
    );
  }
  function oval(x, y, z, a, b, d, c, tilt = 0) {
    paint(
      new T.SphereGeometry(1, radial + 2, low ? 5 : 8)
        .scale(a, b, d)
        .rotateX(tilt)
        .translate(x, y, z),
      c,
    );
  }
  const BB = [0, 0.32, 0.03],
    seat = [0, 0.795, 0.147],
    fork = [0, 0.712, -0.442],
    head = [0, 0.868, -0.395];
  rod(BB, seat, 0.035, team, 0.022);
  rod(seat, [0, 0.93 + saddleRise, 0.185], 0.017, dark, 0.014);
  rod(BB, fork, 0.039, team, 0.031);
  rod(fork, head, 0.03, dark, 0.024);
  rod(seat, head, 0.019, dark, 0.025);
  rotating = true;
  rod(head, [0, 0.91, -0.382], 0.018, carbon);
  rod([0, 0.91, -0.382], [0, 0.93, -0.528], 0.021, carbon, 0.016);
  rod([-0.185, 0.93, -0.528], [0.185, 0.93, -0.528], 0.015, carbon);
  rotating = false;
  rod(
    [-0.065, 0.32, 0.03],
    [0.065, 0.32, 0.03],
    0.036,
    dark,
    0.036,
    radial,
    true,
  );
  for (const side of [-1, 1]) {
    const rear = [side * 0.074, 0.344, 0.51],
      hub = [side * 0.045, 0.344, -0.51],
      x = side * 0.207;
    rod(rear, [side * 0.019, 0.728, 0.132], 0.009, team, 0.014);
    rod(rear, [side * 0.039, 0.32, 0.03], 0.01, dark, 0.019);
    rotating = true;
    rod(hub, [side * 0.02, 0.712, -0.442], 0.012, team, 0.021);
    rotating = false;
    rod([side * 0.019, 0.728, 0.132], seat, 0.014, team, 0.017);
    rod(
      [side * 0.055, 0.344, 0.51],
      [side * 0.074, 0.344, 0.51],
      0.015,
      metal,
      0.011,
      radial,
      true,
    );
    rotating = true;
    curve(
      [
        [side * 0.164, 0.93, -0.528],
        [x, 0.93, -0.557],
        [x, 0.914, -0.607],
        [x, 0.84, -0.612],
        [x, 0.789, -0.535],
        [x, 0.785, -0.438],
      ],
      0.015,
      ink,
      15,
    );
    rod([x, 0.898, -0.59], [x, 0.96, -0.617], 0.021, carbon, 0.014);
    oval(x, 0.952, -0.613, 0.017, 0.016, 0.018, ink);
    oval(x, 0.917, -0.602, 0.021, 0.023, 0.031, carbon, 0.3);
    rod(
      [x, 0.785, -0.442],
      [x, 0.785, -0.436],
      0.015,
      carbon,
      0.015,
      radial,
      true,
    );
    rod([x, 0.916, -0.618], [x, 0.812, -0.637], 0.009, metal, 0.005);
    if (!low) {
      curve(
        [
          [x, 0.923, -0.56],
          [side * 0.149, 0.86, -0.54],
          [side * 0.072, 0.829, -0.34],
          [0, 0.755, -0.415],
        ],
        0.002,
        ink,
      );
      rotating = false;
      rod(
        [side * 0.023, 0.93 + saddleRise, 0.264],
        [side * 0.022, 0.944 + saddleRise, 0.106],
        0.004,
        metal,
      );
    }
    rotating = false;
  }
  oval(0, 0.95 + saddleRise, 0.208, 0.082, 0.021, 0.112, dark, -0.035);
  oval(0, 0.945 + saddleRise, 0.113, 0.034, 0.017, 0.089, ink);
  oval(0, 0.949 + saddleRise, 0.278, 0.06, 0.008, 0.029, team);
  // Build each cage around the same extraction axis used by feedHand.
  // The spine bolts to the adjacent tube, with a stop under the bottle.
  for (const [, y, z, angle] of cages) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      sign = Math.sign(angle);
    const rack = (u, d, x = 0) => [
      x,
      y + u * c - sign * d * s,
      z + u * s + sign * d * c,
    ];
    const rail = (a, b, r = 0.004, colour = carbon) =>
      rod(a, b, r, colour, r, low ? 4 : 6);
    rail(rack(-0.135, 0.044), rack(0.005, 0.044), 0.006);
    rail(rack(-0.136, 0.044), rack(-0.136, -0.012));
    for (const u of [-0.105, -0.041])
      rail(rack(u, 0.04), rack(u, 0.068), 0.006, metal);
    for (const side of [-1, 1]) {
      const bottom = rack(-0.116, 0, side * 0.041),
        top = rack(-0.012, 0, side * 0.041);
      rail(rack(-0.127, 0.044), bottom);
      rail(bottom, top);
      rail(top, rack(0.002, 0.044));
    }
  }
  // A hanger on the right dropout supports the sprung parallelogram.
  // Two cage plates flank the moving return span.
  const pivot = [0.085, 0.302, 0.535];
  rod([0.078, 0.344, 0.51], pivot, 0.009, carbon, 0.013);
  rod(
    [0.076, 0.344, 0.51],
    [0.087, 0.344, 0.51],
    0.011,
    metal,
    0.011,
    radial,
    true,
  );
  // Brake calipers stay on the left fork and rear stay. The pads sit
  // over the swept track of the rotating disc, 72 mm from the axle.
  for (const [z, angle, mount] of [
    [-0.51, 0.18, -0.04],
    [0.51, -0.79, -0.066],
  ]) {
    rotating = z < 0;
    const y = 0.344 + 0.072 * Math.cos(angle);
    const depth = z + 0.072 * Math.sin(angle);
    const x = (mount - 0.034) / 2;
    paint(
      new T.BoxGeometry(0.028 + Math.abs(mount + 0.034), 0.026, 0.053)
        .rotateX(angle)
        .translate(x, y, depth),
      dark,
    );
    if (!low)
      paint(
        new T.BoxGeometry(0.004, 0.012, 0.032)
          .rotateX(angle)
          .translate(mount - 0.014, y, depth),
        metal,
      );
  }
  rotating = false;
  const first = parts.reduce((sum, g) => sum + g.attributes.position.count, 0);
  function cage(wheels) {
    const driveLine = wheels[2].x ?? 0.057;
    const guide = [driveLine + 0.016, wheels[2].y, wheels[2].z];
    for (const dz of [-0.011, 0.011])
      rod(
        [pivot[0], pivot[1], pivot[2] + dz],
        [guide[0], guide[1], guide[2] + dz],
        0.007,
        dark,
      );
    rod(
      [driveLine + 0.008, wheels[2].y, wheels[2].z],
      guide,
      0.014,
      carbon,
      0.017,
      radial,
      true,
    );
    for (const side of [-1, 1]) {
      const x = driveLine + side * 0.007;
      rod(
        [x, wheels[2].y, wheels[2].z],
        [x, wheels[3].y, wheels[3].z],
        0.006,
        carbon,
        0.005,
      );
    }
    for (const { y, z, r } of wheels.slice(2)) {
      const radius = Math.abs(r) - 0.003;
      rod(
        [driveLine - 0.002, y, z],
        [driveLine + 0.002, y, z],
        radius,
        ink,
        radius,
        low ? 10 : 18,
        true,
      );
      rod(
        [driveLine - 0.009, y, z],
        [driveLine + 0.009, y, z],
        0.007,
        metal,
        0.007,
        radial,
        true,
      );
      rod(
        [driveLine + 0.009, y, z],
        [driveLine + 0.011, y, z],
        0.004,
        ink,
        0.004,
        6,
        true,
      );
    }
  }
  cage(wheels);
  finish("carbonFrame", coat);
  // Keep the derailleur in the static frame's draw. Only its tail range
  // changes on shifts. No per-frame mesh construction or extra draw calls.
  const frame = g.carbonFrame;
  const attrs = ["position", "normal"];
  const original = attrs.map((key) =>
    frame.attributes[key].array.slice(first * 3),
  );
  const variants = layouts.map((set) => {
    cage(set);
    const data = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    parts.length = 0;
    const result = attrs.map((key) => data.attributes[key].array);
    data.dispose();
    return result;
  });
  let current;
  frame.userData.setGear = (gear) => {
    if (current === gear) return;
    current = gear;
    const buffers = variants[gear] ?? original;
    for (let i = 0; i < attrs.length; i++) {
      const attr = frame.attributes[attrs[i]];
      attr.array.set(buffers[i], first * 3);
      attr.clearUpdateRanges();
      attr.addUpdateRange(first * 3, buffers[i].length);
      attr.needsUpdate = true;
    }
  };
  buildChain(g, m, low);
  rivalBike(g, m, first, variants, original);
  finish("carbonFork", m.rivalFrame, frontParts);
  const pt = (y) => [0, y, 0];
  rod(pt(-0.134), pt(0.035), 0.037, light, 0.038, radial, true);
  rod(pt(-0.102), pt(-0.045), 0.039, dark);
  rod(pt(0.014), pt(0.036), 0.039, team);
  rod(pt(0.035), pt(0.067), 0.038, light, 0.029);
  rod(pt(0.067), pt(0.085), 0.029, dark, 0.016, radial, true);
  rod(pt(0.085), pt(0.105), 0.009, team, 0.01, radial, true);
  finish("bidon");
  // Wheel local origin is its axle. Deep rims have an open centre.
  paint(
    new T.TorusGeometry(0.329, 0.015, low ? 5 : 8, round).rotateY(pi / 2),
    ink,
  );
  const rim = new T.LatheGeometry(
    [
      [0.316, -0.012],
      [0.293, -0.01],
      [0.283, 0],
      [0.293, 0.01],
      [0.316, 0.012],
    ].map(([x, y]) => new T.Vector2(x, y)),
    round,
  ).rotateZ(pi / 2);
  paint(rim, carbon);
  turn(0, 0.015, 0.085, metal, radial);
  // Both sides of a 160 mm rotor. Merge the carrier into the existing
  // wheel draw, leaving the six ventilation openings genuinely open.
  for (const side of [-1, 1]) {
    const x = -0.034 + side * 0.0009;
    const face = (inner, outer, n, a = 0, span = tau) =>
      new T.RingGeometry(inner, outer, n, 1, a, span)
        .rotateY(-pi / 2)
        .translate(x, 0, 0);
    function disc(part, c) {
      if (side > 0) {
        const idx = part.index.array;
        for (let i = 0; i < idx.length; i += 3)
          [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
        part.computeVertexNormals();
      }
      paint(part, c);
    }
    disc(face(0.063, 0.08, low ? 18 : 36), 0xadb2b5);
    disc(face(0.013, 0.027, low ? 12 : 24), carbon);
    for (let i = 0; i < 6; i++) {
      const a = (tau * i) / 6;
      disc(face(0.026, 0.064, 3, a, 0.17), 0x595e64);
    }
  }
  for (let j = 0; j < 3; j++)
    for (const side of [-1, 1]) {
      const a = (tau * j) / 3;
      paint(
        new T.RingGeometry(0.296, 0.307, low ? 4 : 8, 1, a, 0.39)
          .rotateY((side * pi) / 2)
          .translate(side * 0.012, 0, 0),
        light,
      );
      paint(
        new T.RingGeometry(0.296, 0.307, 3, 1, a + 0.42, 0.105)
          .rotateY((side * pi) / 2)
          .translate(side * 0.012, 0, 0),
        team,
      );
    }
  // The tyre alone gives a stable silhouette at shadow-map resolution.
  const tyreIndices = parts[0].index.count;
  finish("carbonWheel", teamFinish(matte));
  g.carbonWheel.userData.shadowIndices = tyreIndices;
  // Sprocket stack rotates independently from the rear wheel on a descent.
  for (const [i, teeth] of sprockets.entries()) {
    turn(
      cogX(teeth),
      (teeth * 0.0127) / tau - 0.0016,
      0.0016,
      i % 2 ? metal : 0x777d86,
      low ? 10 : 20,
    );
  }
  turn(0.056, 0.016, 0.038, dark, radial);
  for (let i = 0; i < 5; i++) {
    const a = (tau * i) / 5;
    rod(
      [0.074, 0.013 * Math.cos(a), 0.013 * Math.sin(a)],
      [0.076, 0.013 * Math.cos(a), 0.013 * Math.sin(a)],
      0.003,
      metal,
      0.003,
      5,
      true,
    );
  }
  finish("cassette");
  // Open spider and chainring, with a machined outer edge.
  function band(inner, outer, x, tint) {
    for (const side of [-1, 1])
      paint(
        new T.RingGeometry(inner, outer, round)
          .rotateY((side * pi) / 2)
          .translate(x + side * 0.002, 0, 0),
        tint,
      );
    rod([x - 0.002, 0, 0], [x + 0.002, 0, 0], outer, tint, outer, round);
  }
  band(0.073, 0.096, driveLine, ink);
  band(0.096, 0.1, driveLine, metal);
  band(0.056, 0.067, ringX(34), carbon);
  turn(0.06, 0.037, 0.022, carbon, radial);
  for (let j = 0; j < 5; j++) {
    const a = (tau * j) / 5;
    const arm = (x, r) => [x, r * Math.cos(a), r * Math.sin(a)];
    rod(arm(0.063, 0.025), arm(0.06, 0.081), 0.014, carbon, 0.009);
    rod(arm(0.051, 0.078), arm(0.07, 0.078), 0.004, metal, 0.004, 6, true);
  }
  for (const side of [-1, 1]) {
    rod(
      [side * 0.077, 0, 0],
      [side * 0.078, side * 0.169, 0],
      0.018,
      dark,
      0.012,
    );
    rod(
      [side * 0.078, side * 0.169, 0],
      [side * 0.114, side * 0.169, 0],
      0.007,
      metal,
    );
  }
  finish("crankset");
}
