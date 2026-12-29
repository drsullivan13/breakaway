import { at, direction, roadSlope } from "../race.js";

// Four doubles per slot keep culling and model placement on the same
// unrounded road coordinates. The last component is the road heading.
export function sampleRoadPose(out, slot, s, x, cx = at(s, 0), cz = at(s, 1)) {
  const yaw = direction(s);
  out[slot] = cx + x * Math.cos(yaw);
  out[slot + 1] = at(s);
  out[slot + 2] = cz - x * Math.sin(yaw);
  out[slot + 3] = yaw;
}

// The grid extends behind the first surveyed point. Apply this offset in
// the bike's local frame, after steering, just as for the start markings.
export function alignRoadPose(
  base,
  poses,
  slot,
  s,
  heading = 0,
  slope = roadSlope(s),
  lean = 0,
) {
  base.position.fromArray(poses, slot);
  base.rotation.set(Math.atan(slope), poses[slot + 3] + heading, lean, "YXZ");
  if (s < 0) base.translateZ(-s);
}

// Each generator owns its samples until the 160 m section is complete.
// The renderer can reuse the scratch matrix between any two builder steps.
export function sectionFrames(start, matrix, sample, shoulder) {
  const begin = start || -32;
  const count = (start + 160 - begin) / 2 + 1;
  // Each affine matrix ends in 1 and each shoulder width is positive.
  // Zero therefore marks an empty entry for either value independently.
  const rows = new Float64Array(count * 17);
  function index(s) {
    const row = (s - begin) / 2;
    return Number.isInteger(row) && row >= 0 && row < count ? row * 17 : -1;
  }
  function frame(s) {
    const offset = index(s);
    // Spectators and cutting details can fall between two-metre rows.
    if (offset < 0) return sample(s);
    if (rows[offset + 15]) return matrix.fromArray(rows, offset);
    const result = sample(s);
    result.toArray(rows, offset);
    return result;
  }
  function edge(s) {
    const offset = index(s);
    if (offset < 0) return shoulder(s);
    return (rows[offset + 16] ||= shoulder(s));
  }
  return { frame, edge };
}
