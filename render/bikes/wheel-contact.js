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
    const half = 0.51 * Math.cos(pitch),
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
