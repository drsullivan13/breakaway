import {
  BufferAttribute,
  Color,
  CylinderGeometry,
  Quaternion,
  Vector3,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Parts that steer with the handlebar need a separate transform from
// the fixed frame. Both builders use the same two queues.
export function bikeParts(radial) {
  const up = new Vector3(0, 1, 0);
  const direction = new Vector3();
  const middle = new Vector3();
  const rotation = new Quaternion();
  const batch = { parts: [], frontParts: [], rotating: false, paint, tube };
  function paint(mesh, tint) {
    mesh.userData.tint = tint;
    (batch.rotating ? batch.frontParts : batch.parts).push(mesh);
  }
  function tube(
    a,
    b,
    radius,
    tint,
    end = radius,
    segments = radial,
    closed = false,
  ) {
    direction.fromArray(b).sub(middle.fromArray(a));
    middle.addScaledVector(direction, 0.5);
    const part = new CylinderGeometry(
      end,
      radius,
      direction.length(),
      segments,
      1,
      !closed,
    );
    part.applyQuaternion(
      rotation.setFromUnitVectors(up, direction.normalize()),
    );
    paint(part.translate(middle.x, middle.y, middle.z), tint);
  }
  return batch;
}

// Merge first. Each piece occupies a contiguous run in the final vertex
// buffer, so it only needs a paint swatch until the assembly is complete.
export function assembleBikeParts(parts, team) {
  const mesh = mergeGeometries(parts);
  const count = mesh.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const mask = team == null ? null : new Uint8Array(count);
  const color = new Color();
  let offset = 0;
  for (const part of parts) {
    const end = offset + part.attributes.position.count;
    const tint = part.userData.tint;
    if (mask && tint === team) mask.fill(1, offset, end);
    color.set(tint);
    for (let i = offset; i < end; i++) color.toArray(colors, i * 3);
    offset = end;
    part.dispose();
  }
  parts.length = 0;
  mesh.setAttribute("color", new BufferAttribute(colors, 3));
  if (mask) mesh.setAttribute("teamPaint", new BufferAttribute(mask, 1));
  return mesh;
}
