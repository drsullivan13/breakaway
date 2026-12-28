import { at, direction, roadSlope } from "./race.js";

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
