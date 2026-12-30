import { BufferGeometry, Color, Float32BufferAttribute } from "three";
import { wheelRadius } from "../../sim/gearing.js";

// A continuous section from bead to tread, back to the other bead,
// then around the spoke bed. Each row is half-width, radius, normal
// angle from radial in degrees and paint. The tyre rows come first so
// the existing shadow pass can skip the inner rim and hub.
export function roadRim(segments, width, low, carbon) {
  const bed = carbon ? 0.283 : 0.278;
  const rubber = carbon ? 0xbe8851 : 0x856342;
  // Only the two closest bikes resolve a separate tread shoulder.
  // On mobile, the pack uses one shared bead and sidewall vertex.
  const compact = low && !carbon;
  const half = compact
    ? [[width, 0.321, 92, 0x57473f]]
    : [
        [0.012, 0.316, 99, 0x191b21],
        [width, 0.326, 85, rubber],
      ];
  if (!low && carbon) half.push([width * 0.79, 0.337, 51, 0x161820]);
  const mirror = ([x, r, angle, tint]) => [-x, r, -angle, tint];
  const rows = [
    ...half,
    [0, wheelRadius, 0, 0x343439],
    ...half.map(mirror).reverse(),
  ];
  const shadowIndices = (rows.length - 1) * segments * 6;
  const wall = [0.0108, 0.296, 107, 0x434958];
  if (!compact) rows.push(mirror(wall));
  rows.push([0, bed, 180, 0x171921]);
  if (!compact) rows.push(wall);

  const pos = [],
    normals = [],
    index = [];
  const arc = Array.from({ length: segments }, (_, i) => {
    const a = (i * Math.PI * 2) / segments;
    return [-Math.cos(a), -Math.sin(a)];
  });
  for (const [j, [x, radius, angle]] of rows.entries()) {
    const nx = Math.sin((angle * Math.PI) / 180);
    const radial = Math.cos((angle * Math.PI) / 180);
    const next = ((j + 1) % rows.length) * segments;
    for (const [i, [y, z]] of arc.entries()) {
      pos.push(x, radius * y, radius * z);
      normals.push(nx, radial * y, radial * z);
      const k = (i + 1) % segments;
      const a = j * segments + i,
        b = j * segments + k;
      index.push(a, next + i, b, b, next + i, next + k);
    }
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(pos, 3));
  mesh.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  mesh.setIndex(index);
  // Write directly to the final merged colour buffer, before first upload.
  function finish(wheel) {
    wheel.userData.shadowIndices = shadowIndices;
    const color = new Color();
    for (const [j, row] of rows.entries()) {
      color.set(row[3]);
      for (let i = 0; i < segments; i++)
        color.toArray(wheel.attributes.color.array, (j * segments + i) * 3);
    }
  }
  return { mesh, finish };
}
