// Inner edges that turn over 45 degrees between adjacent two-metre
// rows, plus three rows of run-in and run-out. Leave the paved ring
// and crowd barriers on their own surveyed boundaries.
const bends = [
  [-1, 19822, 19838],
  [-1, 25660, 25676],
  [-1, 28424, 28436],
  [-1, 31694, 31706],
  [1, 35270, 35286],
  [-1, 41124, 41136],
  [1, 46974, 46986],
  [-1, 50324, 50336],
  [-1, 56924, 56936],
  [1, 57064, 57078],
  [1, 64444, 64466],
];

// Compute once for the whole stage. Pin each end outside the window,
// including when a bend straddles two independently streamed sections.
export function smoothEdges(at, direction, shoulder, urban, length) {
  const offsets = new Map();
  for (const [side, start, end] of bends) {
    const edge = [];
    for (let s = start - 2; s <= end + 2; s += 2) {
      const yaw = direction(s);
      const x = side * shoulder(s);
      edge.push(at(s, 0) + x * Math.cos(yaw), at(s, 1) - x * Math.sin(yaw));
    }
    let current = edge.slice(), next = edge.slice();
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 2; i < edge.length - 2; i++)
        next[i] = (current[i - 2] + 2 * current[i] + current[i + 2]) * 0.25;
      [current, next] = [next, current];
    }
    for (let s = start; s <= end; s += 2) {
      const i = s - start + 2;
      offsets.set(side * s, {
        x: current[i] - edge[i],
        z: current[i + 1] - edge[i + 1],
      });
    }
  }
  // Five-metre survey chords leave alternating kinks in raised kerbs.
  // Add only the Catmull-Rom correction to the two-metre edge rows.
  // Keep the surveyed centre, all survey knots and folded bends pinned.
  let segment = -1, leftX, leftZ, rightX, rightZ;
  for (let s = 6; s < length - 5; s += 2) {
    if (!(s % 5) || !urban(s) || offsets.has(s) || offsets.has(-s)) continue;
    const a = s - s % 5;
    // Reuse each second difference across neighbouring spans.
    if (a !== segment) {
      leftX = a === segment + 5 ? rightX : second(at, a, 0);
      leftZ = a === segment + 5 ? rightZ : second(at, a, 1);
      rightX = second(at, a + 5, 0);
      rightZ = second(at, a + 5, 1);
      segment = a;
    }
    const t = (s - a) / 5;
    const weight = -0.5 * t * (1 - t);
    const x = weight * (leftX + t * (rightX - leftX));
    const z = weight * (leftZ + t * (rightZ - leftZ));
    const distance2 = x * x + z * z;
    if (distance2 < 0.0001) continue; // Ignore shifts under a centimetre.
    // Limit displacement at tight corners where the two lanes narrow.
    const scale = distance2 > 0.04 ? 0.2 / Math.sqrt(distance2) : 1;
    const shift = { x: x * scale, z: z * scale, street: true };
    offsets.set(s, shift);
    offsets.set(-s, shift);
  }
  return offsets;
}

function second(at, s, axis) {
  return at(s - 5, axis) - 2 * at(s, axis) + at(s + 5, axis);
}
