import { halfWheelbase } from "../../sim/bike-fit.js";

// Fit the wheelbase to the actual road triangles. An inside line on a
// climbing hairpin can be substantially steeper than the centreline.
function roadHeight(chunks, section, current, row, x, z, contact) {
  return (
    current?.roadY(row, x, z, contact) ??
    chunks.get(section - 1)?.roadY(row, x, z, contact) ??
    chunks.get(section + 1)?.roadY(row, x, z, contact) ??
    current?.roadY(row - 8, x, z, contact) ??
    current?.roadY(row + 8, x, z, contact)
  );
}

export function fitWheels(base, s, chunks, surface) {
  if (surface) surface.front.metres = surface.rear.metres = NaN;
  const section = Math.max(0, Math.floor(s / 160)),
    current = chunks.get(section),
    row = 2 * Math.floor(s / 2);
  const { x, z } = base.position;
  const sin = Math.sin(base.rotation.y),
    cos = Math.cos(base.rotation.y);
  let pitch = base.rotation.x;
  for (let i = 0; i < 5; i++) {
    const half = halfWheelbase * Math.cos(pitch),
      dx = half * sin,
      dz = half * cos;
    const f = roadHeight(chunks, section, current, row, x - dx, z - dz, surface?.front);
    const b = roadHeight(chunks, section, current, row, x + dx, z + dz, surface?.rear);
    if (f == null || b == null) break;
    const next = Math.atan2(f - b, 2 * half);
    base.position.y = 0.5 * (f + b);
    const change = Math.abs(next - pitch);
    pitch = next;
    if (change < 0.0005) break;
  }
  // Three updates its quaternion on each Euler write. Publish only the
  // final pitch, retaining the last valid fit at a streamed road edge.
  if (pitch !== base.rotation.x) base.rotation.x = pitch;
}

// The shadow quad lies in XZ. Keep its steering direction and
// project both axes onto the triangle under this wheel. Rivals and
// missing road tiles use the common wheelbase plane.
export function tyreShadow(out, frame, x, z, yaw, hubZ, hit) {
  const m = frame.elements;
  const c = yaw ? Math.cos(yaw) : 1, s = yaw ? Math.sin(yaw) : 0;
  out.set(
    0.084 * c, 0, 0.235 * s, x,
    0, 1, 0, 0.005,
    -0.084 * s, 0, 0.235 * c, z,
    0, 0, 0, 1,
  );
  out.premultiply(frame);
  if (hit && Number.isFinite(hit.metres)) {
    const a = out.elements, { slopeX, slopeZ } = hit;
    const dx = a[12] - m[12] - hubZ * m[8];
    const dz = a[14] - m[14] - hubZ * m[10];
    const along = a[8] * slopeX + a[10] * slopeZ;
    const delta = Math.abs(along - a[9]);
    a[13] = m[13] + hubZ * m[9] + 0.005 + dx * slopeX + dz * slopeZ;
    a[1] = a[0] * slopeX + a[2] * slopeZ;
    a[9] = along;
    // Where the local pitch diverges from the wheelbase, shorten
    // the soft ends before they can cut across the next triangle.
    if (delta > 0.005) {
      const length = Math.max(0.35, 0.005 / delta);
      a[8] *= length;
      a[9] *= length;
      a[10] *= length;
    }
  }
  return out;
}
