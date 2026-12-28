import { at, direction, shoulder, clamp, angle } from "./race.js";
import { Vector3 } from "three";

// Keep the camera mount on the road tangent. Only the gaze follows
// the rider's lean, leaving out alternating pedal rock and bar motion.
export function chaseHeading(previous, wanted, dt) {
  if (previous === null) return wanted;
  return wanted + clamp(angle(previous - wanted) * Math.exp(-dt * 16), -0.024, 0.024);
}
export function chaseAim(lean, bank, back) {
  const roll = clamp(lean, -0.48, 0.48) + (bank || 0);
  return clamp(Math.atan2(0.54 * Math.sin(roll), back), -0.085, 0.085);
}

const smooth = (x) => {
  const u = clamp(x, 0, 1);
  return u * u * (3 - 2 * u);
};
// Keep the side chosen on entry. Switching sides in the middle of
// an overtake would reverse the apparent direction of travel.
function obstruction(p, group, side) {
  let level = 0;
  for (const q of group) {
    if (q === p || q.finish) continue;
    const gap = q.s - p.s;
    if (gap < -6 || gap > 3) continue;
    const across = (q.x - p.x) * side;
    if (across < -0.65 || across > 4) continue;
    const risk =
      smooth((gap + 4.5) / 2.5) *
      smooth((3 - gap) / 2) *
      smooth((across + 0.18) / 0.7) *
      smooth((4 - across) / 1.35);
    level = Math.max(level, risk);
  }
  return level;
}
export function trackingCamera() {
  const aim = new Vector3();
  let side = 0,
    retreat = 0;
  return function track(cam, race, dt) {
    if (race.camera !== "track") {
      side = 0;
      return 0;
    }
    const { p, group } = race;
    const s = p.s;
    const entry = !side;
    if (entry) {
      const left = obstruction(p, group, -1),
        right = obstruction(p, group, 1);
      side = left - right >= p.x * 0.38 ? 1 : -1;
    }
    const room = Math.max(0, shoulder(s) - 0.68 - side * p.x);
    const bend = Math.abs(angle(direction(s + 5) - direction(s - 5)));
    const blocked = Math.max(
      obstruction(p, group, side),
      smooth((2.6 - room) / 2.2),
      smooth((bend - 0.21) / 0.72),
    );
    const ease = entry ? 1 : 1 - Math.exp(-dt * (blocked > retreat ? 10 : 2.4));
    retreat += (blocked - retreat) * ease;
    if (race.rear) return 0;
    const narrow = smooth((1.05 - cam.aspect) / 0.65);
    const distance = 2.75 + narrow * 1.28 + 0.82 * retreat;
    const offset = side * Math.min(room, 2.68) * (1 - 0.89 * retreat);
    const back = Math.sqrt(distance * distance - offset * offset);
    // The lens follows the road at its own station, so it stays on the
    // inside of the barriers even when the rider takes a different line.
    const tail = Math.max(0, s - back);
    const d = direction(tail);
    const bound = shoulder(tail) - 0.61;
    const x = clamp(p.x + offset, -bound, bound);
    const extra = back - (s - tail);
    cam.position.set(
      at(tail, 0) + x * Math.cos(d) + extra * Math.sin(d),
      at(tail) + 1.23 + 1.64 * retreat,
      at(tail, 1) - x * Math.sin(d) + extra * Math.cos(d),
    );
    const yaw = direction(s),
      lead = 0.32 * (1 - narrow) * (1 - retreat);
    aim.set(
      at(s, 0) + p.x * Math.cos(yaw) - lead * Math.sin(yaw),
      at(s) + 0.91 + 0.31 * retreat,
      at(s, 1) - p.x * Math.sin(yaw) - lead * Math.cos(yaw),
    );
    // A tight inside arc can be much shorter than its road distance.
    // Rise over the bend when there is too little space behind the bike.
    const span = Math.hypot(cam.position.x - aim.x, cam.position.z - aim.z);
    const lift = smooth((2.85 - span) / 1.9);
    cam.position.y += 2.65 * lift;
    aim.y -= 0.36 * lift;
    cam.lookAt(aim);
    return side;
  };
}
