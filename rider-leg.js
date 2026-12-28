import { riderColor } from "./rider-color.js";
import { limbDepth } from "./rider-depth.js";
import * as T from "three";

// The renderer consumes each leg immediately, including its shadow.
// Other callers can omit the buffer to keep independent pose snapshots.
export function legBuffer() {
  return {
    pedal: new T.Vector3(),
    ankle: new T.Vector3(),
    knee: new T.Vector3(),
    hip: new T.Vector3(),
    shoe: null,
    quad: 0,
    calf: 0,
    pitch: 0,
  };
}
const legAxis = new T.Vector3(),
  kneePole = new T.Vector3(),
  outwardAxis = new T.Vector3();

// Coordinates in bicycle space. The cleat rotates with the crank, the
// ankle rotates around the cleat with the shoe. All lengths are metres.
export function pedalStroke(
  phase,
  side,
  lift,
  shift,
  hipSway = 0,
  kneeOpen = 0,
  pelvis = null,
  result = legBuffer(),
) {
  const h = phase + (side > 0 ? Math.PI : 0),
    c = Math.cos(h),
    s = Math.sin(h);
  const pedal = result.pedal.set(
    0.095 * side,
    0.32 + 0.169 * c,
    0.03 - 0.169 * s,
  );
  // Forward is -Z. Negative pitch raises the heel about the cleat.
  // Lower it as the foot loads, then lift through bottom dead centre
  // and the return stroke. The hips move forward when standing.
  const heel =
    pelvis?.heelRise ?? 0.125 + 0.16 * Math.max(0, Math.min(1, lift / 0.065));
  const driving = -heel + 0.142 * s + 0.068 * c + 0.062 * s * c;
  let pitch = -0.055 + (pelvis?.ankleDrive ?? 1) * (driving + 0.055);
  let shoe = pedal;
  if (pelvis?.support === side && pelvis.free > 0) {
    const { free, travel, rock } = pelvis;
    // Keep the toe in the same road position through the initial push.
    // Sweep out past the crank before settling onto the rising pedal.
    const arc = 4 * free * (1 - free);
    const x = side * (0.242 + 0.012 * (1 - side));
    const y = (0.038 - x * Math.sin(rock)) / Math.cos(rock);
    shoe = (
      result.shoe && result.shoe !== pedal ? result.shoe : new T.Vector3()
    ).set(x, y, -0.066 + Math.min(travel, 0.21));
    shoe.lerp(pedal, 1 - free);
    shoe.x += side * 0.052 * arc;
    shoe.y += 0.065 * arc;
    pitch += (-0.39 - pitch) * free;
  }
  const ankle = result.ankle.set(
    shoe.x,
    shoe.y + 0.063 * Math.cos(pitch) - 0.065 * Math.sin(pitch),
    shoe.z + 0.063 * Math.sin(pitch) + 0.065 * Math.cos(pitch),
  );
  const hip = result.hip.set(
    (pelvis?.hipX ?? 0.088) * side + hipSway,
    1.017 + lift + side * (pelvis?.hipY ?? 0),
    0.165 - shift + side * (pelvis?.hipZ ?? 0),
  );
  const axis = legAxis.subVectors(hip, ankle);
  const d = axis.length();
  axis.normalize();
  // The knee tracks slightly outside the foot near the top of the stroke.
  // Open only the raised inside knee. Rotating the pole preserves both
  // segment lengths and the contact between shoe and pedal.
  const open = Math.max(0, -side * kneeOpen) * Math.max(0, c);
  const pole = kneePole.set(side * (0.045 + 0.045 * c + open), axis.z, -axis.y);
  pole.addScaledVector(axis, -pole.dot(axis)).normalize();
  const thigh = 0.449,
    shin = 0.439;
  const along = (d * d + shin * shin - thigh * thigh) / (2 * d);
  const radius = Math.sqrt(Math.max(0, shin * shin - along * along));
  const knee = result.knee.copy(ankle).addScaledVector(axis, along);
  // When the bike rocks, keep the returning knee clear of the top tube.
  // Rotate on the IK circle to preserve the lengths of both bones.
  if (side * (knee.x + radius * pole.x) < 0.087 && radius > 1e-6) {
    const outside = outwardAxis.set(side, 0, 0);
    outside.addScaledVector(axis, -outside.dot(axis)).normalize();
    const outward = Math.min(
      1,
      (0.087 - side * knee.x) / (radius * Math.abs(outside.x)),
    );
    pole
      .addScaledVector(outside, -pole.dot(outside))
      .normalize()
      .multiplyScalar(Math.sqrt(1 - outward * outward))
      .addScaledVector(outside, outward);
  }
  knee.addScaledVector(pole, radius);
  // The quadriceps engage across the top and the calf takes load
  // later in the push. Use the crank components already computed.
  const force = pelvis?.tension ?? 0;
  const q = Math.max(0, 0.866 * s + 0.5 * c);
  const g = Math.max(0, 0.766 * s - 0.643 * c);
  result.quad = force * q * q;
  result.calf = force * g * g;
  result.shoe = shoe;
  result.pitch = pitch;
  return result;
}

// Fraction along thigh then shin, transverse and sagittal radii, rear
// offset and fabric zone. Extra rings carry the leg gripper and sock welt.
const fullProfile = [
  [-0.16, 0.018, 0.026, 0.008, 0],
  [-0.1, 0.066, 0.08, 0.008, 0],
  [0, 0.086, 0.099, 0.004, 0],
  [0.15, 0.09, 0.101, 0.001, 0],
  [0.3, 0.088, 0.1, -0.004, 0],
  [0.47, 0.084, 0.096, -0.004, 0],
  [0.59, 0.079, 0.088, -0.002, 0],
  [0.605, 0.08, 0.089, -0.002, 1],
  [0.64, 0.078, 0.087, -0.002, 1],
  [0.65, 0.076, 0.084, -0.002, 0],
  [0.655, 0.074, 0.083, -0.002, 2],
  [0.74, 0.072, 0.078, -0.005, 2],
  [0.86, 0.062, 0.065, -0.005, 2],
  [0.94, 0.059, 0.061, -0.004, 2],
  [1, 0.058, 0.061, -0.004, 2],
  [1.06, 0.054, 0.054, 0, 2],
  [1.17, 0.056, 0.057, 0.007, 2],
  [1.29, 0.059, 0.064, 0.012, 2],
  [1.39, 0.057, 0.062, 0.012, 2],
  [1.5, 0.049, 0.054, 0.009, 2],
  [1.55, 0.045, 0.05, 0.006, 2],
  [1.555, 0.047, 0.052, 0.006, 0],
  [1.574, 0.046, 0.051, 0.006, 0],
  [1.58, 0.046, 0.051, 0.006, 3],
  [1.602, 0.045, 0.05, 0.005, 3],
  [1.608, 0.045, 0.05, 0.005, 1],
  [1.624, 0.044, 0.049, 0.004, 1],
  [1.63, 0.044, 0.049, 0.004, 3],
  [1.76, 0.037, 0.041, 0.001, 3],
  [1.9, 0.032, 0.036, 0.002, 3],
  [1.99, 0.034, 0.038, 0.002, 3],
  [2.05, 0.031, 0.031, 0.002, 3],
];

export function legSurface(low) {
  // Preserve both sides of the shorts and sock boundaries, plus the
  // knee flexion rings. Omit the thin inset stripes on small screens.
  const profile = low
    ? [
        0, 1, 2, 3, 5, 6, 7, 8, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 28,
        29, 31,
      ].map((i) => fullProfile[i])
    : fullProfile.slice();
  // Subdivide the patella so the front stays round in deep flexion.
  const kneeIndex = profile.findIndex(([f]) => f === 1);
  profile.splice(
    kneeIndex,
    1,
    [0.97, 0.0585, 0.061, -0.004, 2],
    profile[kneeIndex],
    [1.03, 0.056, 0.058, -0.002, 2],
  );
  const sides = low ? 8 : 14,
    capacity = low ? 8 : 22;
  const vertices = sides * profile.length * capacity;
  const g = new T.BufferGeometry(),
    idx = [];
  for (let l = 0; l < capacity; l++)
    for (let j = 1; j < profile.length; j++)
      for (let i = 0; i < sides; i++) {
        const k = (l * profile.length + j) * sides + i,
          n = i + 1 === sides ? k - sides + 1 : k + 1;
        idx.push(k - sides, k, n, n, n - sides, k - sides);
      }
  g.setIndex(idx);
  g.userData.bareBand = {
    sides,
    rows: profile.length,
    first: profile.findIndex((row) => row[4] === 2),
    last: profile.findLastIndex((row) => row[4] === 2),
  };
  const attrs = ["position", "normal", "color"].map((key) => {
    const attr = new T.BufferAttribute(
      new Float32Array(vertices * 3),
      3,
    ).setUsage(T.DynamicDrawUsage);
    g.setAttribute(key, attr);
    return attr;
  });
  const [pos, norm, rgb] = attrs;
  const material = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 15,
    specular: 0x171724,
  });
  const mesh = new T.Mesh(g, material);
  if (!low)
    limbDepth(
      mesh,
      profile.length,
      sides,
      [
        0, 1, 2, 3, 5, 7, 11, 12, 13, 14, 15, 16, 17, 19, 21, 23, 30, 31, 32,
        33,
      ],
    );
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.renderOrder = -4;
  const colors = [
    new T.Color(0x252838),
    null,
    null,
    new T.Color(0xeeeef1),
  ];
  const ring = Array.from({ length: sides }, (_, i) => [
    Math.sin((2 * Math.PI * i) / sides),
    Math.cos((2 * Math.PI * i) / sides),
  ]);
  // Bake occlusion once per side in limb coordinates. Reuse these weights
  // through every pedal stroke, including the inside of the flexed knee.
  const shades = [-1, 1].map((side) => {
    const values = new Float32Array(profile.length * sides);
    for (const [j, [f, , , , zone]] of profile.entries()) {
      for (const [i, [sin, cos]] of ring.entries()) {
        const inside = Math.max(0, -side * sin);
        const rear = Math.max(0, cos);
        const knee = Math.exp(-(((f - 1) / 0.105) ** 2));
        const calf = Math.exp(-(((f - 1.32) / 0.21) ** 2));
        const cuff = Math.exp(-(((f - 0.655) / 0.052) ** 2));
        const sock = Math.exp(-(((f - 1.56) / 0.048) ** 2));
        const panel = zone === 0 && side * sin > 0.55 ? 1.52 : 1;
        const muscle =
          zone === 2
            ? 0.88 -
              0.3 * knee * rear -
              0.24 * cuff -
              0.15 * sock +
              calf * (0.29 * rear - 0.17 * inside) +
              0.14 * rear * rear
            : 1;
        values[j * sides + i] =
          panel *
          muscle *
          (1 - 0.36 * inside) *
          (f < 0.15 ? 0.72 : 1) *
          (f > 1.93 ? 0.76 : 1);
      }
    }
    return values;
  });
  // In the straight limb's local frame, the medial head of the calf extends
  // farther down than the lateral head. The Achilles narrows between the
  // two ankle bones. Store the contour and its normals once, then rotate
  // them with the flexion rings instead of rebuilding normals per stroke.
  const contours = [-1, 1].map((side) => {
    const buildRings = (flex) =>
      profile.map(([f, rx, rz, offset]) =>
        ring.map(([sin, cos]) => {
          const out = side * sin,
            rear = Math.max(0, cos),
            front = Math.max(0, -cos);
          const bell = (centre, width) =>
            Math.exp(-(((f - centre) / width) ** 2));
          const inner = bell(1.36, 0.166) * Math.max(0, -out);
          const outer = bell(1.275, 0.135) * Math.max(0, out);
          const heads = inner + outer;
          const tendon = bell(1.8, 0.123);
          const quad = bell(0.69, 0.184) * Math.max(0, -out);
          const x =
            sin *
            (rx +
              0.004 * heads +
              0.003 * quad -
              0.004 * tendon * rear +
              0.003 * bell(1.94 - 0.033 * out, 0.05));
          const z =
            offset +
            cos * rz +
            rear *
              (0.018 * heads -
                0.005 * bell(1.32, 0.17) +
                0.004 * tendon * rear) -
            front * (0.005 * quad + 0.004 * bell(0.99, 0.064) * front);
          // Keep the patella, joint centres and sock edge still. Muscle
          // bellies round out under load while the flanks narrow slightly.
          const calf =
            f > 1.06 && f < 1.55 ? bell(1.31 - 0.036 * out, 0.129) : 0;
          const thigh =
            f > 0.15 && f < 0.94 ? bell(0.58 - 0.07 * out, 0.203) : 0;
          const dx =
            sin *
            (calf * (0.0027 * rear - 0.0012 * front) +
              thigh * (0.0027 * front - 0.001 * rear));
          const dz =
            calf * rear * (0.002 + 0.005 * heads) -
            thigh * front * (0.003 + 0.002 * quad);
          return new T.Vector3(x + flex * dx, -0.444 * f, z + flex * dz);
        }),
      );
    const rings = buildRings(0),
      flexed = buildRings(1);
    function ringNormal(rows, j, i) {
      const along = rows[Math.min(j + 1, rows.length - 1)][i]
        .clone()
        .sub(rows[Math.max(0, j - 1)][i]);
      const across = rows[j][(i + 1) % sides]
        .clone()
        .sub(rows[j][(i + sides - 1) % sides]);
      return along.cross(across).normalize();
    }
    // Interleave each rest sample with its displacement and normal
    // change so the hot loop reads one contiguous block per leg.
    const data = new Float32Array(rings.length * sides * 12);
    for (let j = 0; j < rings.length; j++)
      for (let i = 0; i < sides; i++) {
        const v = rings[j][i],
          normal = ringNormal(rings, j, i);
        const delta = ringNormal(flexed, j, i).sub(normal);
        // Quadratic fillet around the pivot, fading to zero in the
        // crease so folded surfaces cannot cross behind the knee.
        const blend =
          (Math.max(0, 0.142 - Math.abs(profile[j][0] - 1)) ** 2 /
            (4 * 0.142)) *
          (1 - T.MathUtils.smoothstep(v.z, -0.025, 0.047));
        const k = j * sides + i;
        data.set(
          [
            v.x,
            v.z,
            normal.x,
            normal.y,
            normal.z,
            blend,
            flexed[j][i].x - v.x,
            flexed[j][i].z - v.z,
            delta.x,
            delta.y,
            delta.z,
            shades[side > 0 ? 1 : 0][k],
          ],
          12 * k,
        );
      }
    return data;
  });
  const bend = profile.map(([f]) => T.MathUtils.smoothstep(f, 0.56, 1.44));
  let total = 0;
  function add(frame, leg, side, skin, kit) {
    const { hip, knee, ankle } = leg;
    const a = Math.atan2(knee.z - hip.z, hip.y - knee.y),
      b = Math.atan2(ankle.z - knee.z, knee.y - ankle.y);
    const bx = hip.x + ankle.x - 2 * knee.x,
      by = hip.y + ankle.y - 2 * knee.y,
      bz = hip.z + ankle.z - 2 * knee.z;
    const M = frame.elements;
    const data = contours[side > 0 ? 1 : 0];
    let k = 0;
    // Pack vertices relative to the first nearby rider. Float32 world
    // coordinates tens of kilometres from zero lose millimetre-scale detail.
    if (!total) mesh.position.set(M[12], M[13], M[14]);
    const dx = M[12] - mesh.position.x,
      dy = M[13] - mesh.position.y,
      dz = M[14] - mesh.position.z;
    colors[1] = riderColor(kit);
    colors[2] = riderColor(skin);
    for (let j = 0; j < profile.length; j++) {
      const f = profile[j][0],
        zone = profile[j][4];
      const from = f < 1 ? hip : knee,
        to = f < 1 ? knee : ankle,
        u = f < 1 ? f : f - 1;
      const x = from.x + (to.x - from.x) * u,
        y = from.y + (to.y - from.y) * u,
        z = from.z + (to.z - from.z) * u;
      // Distribute flexion across the surrounding muscle. A sharp bend
      // over just the kneecap can invert faces behind a raised knee.
      const t = bend[j],
        ang = a + (b - a) * t;
      const sy = Math.sin(ang),
        cz = Math.cos(ang),
        col = colors[zone];
      const force = f < 1 ? leg.quad : leg.calf;
      for (let i = 0; i < sides; i++, k += 12) {
        const lateral = data[k] + force * data[k + 6],
          depth = data[k + 1] + force * data[k + 7],
          nx = data[k + 2] + force * data[k + 8],
          up = data[k + 3] + force * data[k + 9],
          rear = data[k + 4] + force * data[k + 10],
          blend = data[k + 5];
        const X = x + lateral + blend * bx,
          Y = y + sy * depth + blend * by,
          Z = z + cz * depth + blend * bz;
        const ny = rear * sy + up * cz,
          nz = rear * cz - up * sy;
        pos.setXYZ(
          total,
          M[0] * X + M[4] * Y + M[8] * Z + dx,
          M[1] * X + M[5] * Y + M[9] * Z + dy,
          M[2] * X + M[6] * Y + M[10] * Z + dz,
        );
        norm.setXYZ(
          total,
          M[0] * nx + M[4] * ny + M[8] * nz,
          M[1] * nx + M[5] * ny + M[9] * nz,
          M[2] * nx + M[6] * ny + M[10] * nz,
        );
        const shade = data[k + 11];
        rgb.setXYZ(total++, shade * col.r, shade * col.g, shade * col.b);
      }
    }
  }
  function finish() {
    g.setDrawRange(
      0,
      (((total / sides) * (profile.length - 1)) / profile.length) * sides * 6,
    );
    for (const attr of attrs) {
      attr.clearUpdateRanges();
      attr.addUpdateRange(0, total * 3);
      attr.needsUpdate = true;
    }
  }
  return {
    mesh,
    add,
    finish,
    reset() {
      total = 0;
    },
    rivals: capacity / 2 - 1,
  };
}
