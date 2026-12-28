import { riderColor } from "./rider-color.js";
import { limbDepth } from "./rider-depth.js";
import * as T from "three";

// Station 0..1 runs from under the sleeve to the elbow arc, 1..2
// around the joint and 2..3 down the forearm. Radii are millimetres.
const profile = [
  [0, 48, 49, 0.62],
  [0.44, 51, 51, 0.59],
  [0.71, 47, 48, 0.92],
  [1, 43, 44, 0.96],
  [1.25, 43, 45, 0.95],
  [1.5, 44, 46, 0.9],
  [1.75, 43, 43, 0.95],
  [2, 43, 42, 1],
  [2.14, 45, 43, 1],
  [2.3, 44, 42, 0.97],
  [2.5, 39, 37, 0.98],
  [2.73, 31, 29, 0.98],
  [2.86, 30, 26, 0.93],
  [2.94, 31, 26, 0.76],
  [3, 17, 16, 0.55],
];

export function armSurface(low, capacity) {
  const sides = low ? 7 : 12;
  const rows = low
    ? profile.filter((_, i) => ![2, 4, 6, 9, 12].includes(i))
    : profile;
  const size = rows.length * sides;
  const geometry = new T.BufferGeometry();
  const [pos, normal, color] = ["position", "normal", "color"].map((name) => {
    const attr = new T.BufferAttribute(
      new Float32Array(size * capacity * 3),
      3,
    ).setUsage(T.DynamicDrawUsage);
    geometry.setAttribute(name, attr);
    return attr;
  });
  const mesh = new T.Mesh(
    geometry,
    new T.MeshPhongMaterial({
      vertexColors: true,
      shininess: 22,
      specular: 0x161311,
    }),
  );
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.renderOrder = -4;
  const indices = [];
  for (let limb = 0; limb < capacity; limb++) {
    for (let j = 1; j < rows.length; j++)
      for (let i = 0; i < sides; i++) {
        const a = limb * size + j * sides + i,
          b = a + 1 - (i === sides - 1 ? sides : 0);
        indices.push(a - sides, a, b, b, b - sides, a - sides);
      }
  }
  geometry.setIndex(indices);
  if (!low) limbDepth(mesh, rows.length, sides, [0, 1, 3, 5, 7, 8, 11, 13, 14]);
  const ring = Array.from({ length: sides }, (_, i) => {
    const t = (i * Math.PI * 2) / sides;
    return [Math.sin(t), Math.cos(t)];
  });
  const upper = new T.Vector3(),
    lower = new T.Vector3(),
    across = new T.Vector3(),
    outside = new T.Vector3(),
    radial = new T.Vector3(),
    center = new T.Vector3(),
    start = new T.Vector3(),
    p = new T.Vector3(),
    n = new T.Vector3(),
    tangent = new T.Vector3(),
    around = new T.Vector3();
  let count = 0;
  function add(frame, shoulder, elbow, hand, skin, width) {
    if (count === capacity) throw new RangeError("Arm capacity exceeded");
    if (!count) mesh.position.setFromMatrixPosition(frame);
    const base = count++ * size;
    const ink = riderColor(skin);
    upper.subVectors(elbow, shoulder).normalize();
    lower.subVectors(hand, elbow);
    const length = lower.length();
    lower.normalize();
    across.crossVectors(upper, lower);
    const angle = Math.atan2(across.length(), upper.dot(lower));
    if (across.lengthSq() < 1e-10) {
      across.set(1, 0, 0);
      if (Math.abs(upper.x) > 0.88) across.set(0, 1, 0);
      across.addScaledVector(upper, -across.dot(upper));
    }
    across.normalize();
    outside.crossVectors(upper, across);
    // Tangent circular fillet. Limit its length in deep flexion so the
    // upper end stays beneath the sleeve and the inner crease cannot fold.
    const half = Math.tan(angle * 0.5);
    const cut = T.MathUtils.clamp(0.052 * half, 0.018, 0.091);
    const radius = cut / Math.max(half, 1e-6);
    start.copy(elbow).addScaledVector(upper, -cut);
    for (let j = 0; j < rows.length; j++) {
      const [f, w, d, light] = rows[j];
      const turn = angle * Math.max(0, Math.min(f - 1, 1));
      radial
        .copy(outside)
        .multiplyScalar(Math.cos(turn))
        .addScaledVector(upper, Math.sin(turn));
      if (f <= 1)
        center.copy(start).addScaledVector(upper, (f - 1) * (0.143 - cut));
      else if (f < 2 && half < 1e-6)
        center.copy(elbow).addScaledVector(upper, 2 * (f - 1.5) * cut);
      else if (f < 2)
        center
          .copy(start)
          .addScaledVector(radial, radius)
          .addScaledVector(outside, -radius);
      else
        center
          .copy(elbow)
          .addScaledVector(lower, cut + (length - 0.013 - cut) * (f - 2));
      for (let i = 0; i < sides; i++) {
        const [x, z] = ring[i];
        const crease =
          Math.max(0, -z) * Math.max(0, 1 - Math.abs(f - 1.5) * 1.6);
        const back =
          z < 0 && f >= 1 && f <= 2
            ? Math.min(radius * 0.85, d * 0.001 * width)
            : d * 0.001 * width;
        const bone = Math.max(0, z) * Math.max(0, 1 - 2 * Math.abs(f - 1.5));
        p.copy(center)
          .addScaledVector(across, x * w * 0.001 * width)
          .addScaledVector(radial, z * back + 0.004 * bone * bone)
          .applyMatrix4(frame)
          .sub(mesh.position);
        const k = base + j * sides + i;
        pos.setXYZ(k, p.x, p.y, p.z);
        const shade = light * (1 - 0.38 * crease - 0.12 * Math.max(0, -z));
        color.setXYZ(
          k,
          ink.r * shade,
          ink.g * shade * (1 - 0.08 * bone),
          ink.b * shade * (1 - 0.1 * bone),
        );
      }
    }
    // Smooth normals from adjacent rings, including the moving joint.
    for (let j = 0; j < rows.length; j++)
      for (let i = 0; i < sides; i++) {
        const k = base + j * sides + i;
        tangent
          .fromBufferAttribute(pos, j === rows.length - 1 ? k : k + sides)
          .sub(p.fromBufferAttribute(pos, j === 0 ? k : k - sides));
        around
          .fromBufferAttribute(pos, i === sides - 1 ? k + 1 - sides : k + 1)
          .sub(p.fromBufferAttribute(pos, i === 0 ? k + sides - 1 : k - 1));
        n.crossVectors(tangent, around).normalize();
        normal.setXYZ(k, n.x, n.y, n.z);
      }
  }
  return {
    mesh,
    add,
    reset() {
      count = 0;
    },
    finish() {
      geometry.setDrawRange(0, count * (rows.length - 1) * sides * 6);
      for (const attr of [pos, normal, color]) {
        attr.clearUpdateRanges();
        if (count) {
          attr.addUpdateRange(0, count * size * 3);
          attr.needsUpdate = true;
        }
      }
    },
  };
}
