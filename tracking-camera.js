import { bikeHeading } from "./handling.js";
import { riderWindow } from "./field-order.js";
import { at, direction, shoulder, clamp, angle, rollBend } from "./race.js";
import { Vector3 } from "three";

// Wheel speed is the magnitude of travel, so the lateral fraction is
// the sine of the heading. Fade toward the road tangent at walking pace.
export function riderHeading(r) {
  return bikeHeading(r.crossSpeed, r.v, !!r.id);
}

// Integrate the moving heading over the frame. Treating the new heading
// as fixed for the whole interval makes a long frame catch up too early.
// Preserve the previous steady-turn lag at 60 Hz.
const yawResponse = 60 * Math.expm1(16 / 60);
export function chaseHeading() {
  let target, lag = 0;
  return function follow(wanted, dt) {
    if (target !== undefined) {
      const delta = wanted - target;
      const sweep = Math.abs(delta) > Math.PI ? angle(delta) : delta;
      const span = dt * yawResponse;
      const gain = -Math.expm1(-span);
      const trail = span ? gain / span : 1;
      lag = clamp(lag * (1 - gain) - sweep * trail, -0.024, 0.024);
    }
    target = wanted;
    return wanted + lag;
  };
}
export function chaseAim(lean, bank, back) {
  const roll = clamp(lean, -0.48, 0.48) + (bank || 0);
  return clamp(Math.atan2(0.54 * Math.sin(roll), back), -0.085, 0.085);
}

const smooth = (x) => {
  const u = clamp(x, 0, 1);
  return u * u * (3 - 2 * u);
};
// A wheel assist, a line target or shoulder contact can remove lateral
// speed in a single tick. Limit only the camera's steering offset, so the
// road heading remains free to follow a tight hairpin at any speed.
export function chaseSteering() {
  const view = { offset: 0, heading: 0, curve: 0, lean: 0 };
  let blend;
  return function update(p, s, direct, dt) {
    view.heading = p.finishHeading ?? riderHeading(p);
    const target = direct ? clamp(view.heading, -0.16, 0.16) : 0;
    const assisted = direct ? 0 : 1;
    if (blend === undefined) {
      view.offset = target;
      blend = assisted;
    } else {
      const step = 1.1 * dt;
      view.offset += clamp(target - view.offset, -step, step);
      // Fade the road-derived bank as manual roll takes over, including
      // when the player changes their mind partway through a transition.
      blend += clamp(assisted - blend, -4 * dt, 4 * dt);
    }
    // Share the rendered frame angle with the lens. Limit the lean
    // before blending so a fast bend cannot saturate it on the first frame.
    if (blend > 0) {
      const weight = smooth(blend);
      const curve = rollBend(s, p.x, p.v, p.id);
      view.curve = weight * curve;
      view.lean = weight * clamp(Math.atan(curve * p.v * p.v / 9.81), -0.48, 0.48);
    } else view.curve = view.lean = 0;
    return view;
  };
}

// Shared with the forward view's rear clipping boundary.
export const chaseRearLimit = 1.35;

function rearApproach(gap, closing) {
  // Allow the spring to rise before a faster rider enters the frame.
  // A wheel holding station outside the frame needs no clearance.
  const lead = closing > 0 ? Math.min(4 - chaseRearLimit, closing * 0.4) : 0;
  return smooth((gap + chaseRearLimit + lead) / (chaseRearLimit - 1 + 0.35 * lead));
}

// Look over the nearest wheel or the shoulders of an approaching rider.
// Work from the same bounded slice as the HUD, including overtakes during
// the last simulation step. Keep the lens centred when both sides are busy.
export function chaseClearance() {
  const range = {};
  let amount, rate = 0;
  return function clearance(race, riders, dt, chase) {
    if (chase < 0.001) {
      // Rear and tracking views can be held through an entire overtake.
      // Reacquire the current gap on return instead of a stale height.
      amount = undefined;
      rate = 0;
      return 0;
    }
    const p = race.p;
    riderWindow(race, riders, -4, 7, range);
    let target = 0;
    for (let i = range.first; i < riders.length; i++) {
      const q = riders[i];
      if (q.previous < range.back) break;
      if (q === p || q.finish) continue;
      const gap = q.s - p.s;
      if (gap <= -4 || gap >= 7) continue;
      const side = Math.abs(q.x - p.x);
      if (side >= 1.45) continue;
      const near = gap < 0
        ? rearApproach(gap, q.v - p.v)
        : smooth((7 - gap) / 3.5);
      if (!near) continue;
      const across = smooth((1.45 - side) / 0.76);
      target = Math.max(target, near * across);
      if (target === 1) break;
    }
    if (amount === undefined ||
        (Math.abs(amount - target) < 0.0001 && Math.abs(rate) < 0.001)) {
      rate = 0;
      amount = target;
      return amount * chase;
    }
    // Critically damp the rise and settle more slowly through brief gaps.
    const frequency = target > amount ? 8 : 3;
    const decay = Math.exp(-frequency * dt);
    const delta = amount - target;
    const impulse = rate + frequency * delta;
    amount = clamp(target + (delta + dt * impulse) * decay, 0, 1);
    rate = (rate - frequency * dt * impulse) * decay;
    return amount * chase;
  };
}

function obstruction(gap, across) {
  if (across < -0.65 || across > 4) return 0;
  return (
    smooth((gap + 4.5) / 2.5) *
    smooth((3 - gap) / 2) *
    smooth((across + 0.18) / 0.7) *
    smooth((4 - across) / 1.35)
  );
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
    // Compare both sides in one pass on entry. Keep the chosen side
    // through overtakes so the apparent direction of travel stays stable.
    let left = 0, right = 0;
    for (const q of group) {
      if (q === p || q.finish) continue;
      const gap = q.s - s;
      if (gap < -6 || gap > 3) continue;
      const across = q.x - p.x;
      if (side <= 0) left = Math.max(left, obstruction(gap, -across));
      if (side >= 0) right = Math.max(right, obstruction(gap, across));
    }
    if (entry) side = left - right >= p.x * 0.38 ? 1 : -1;
    const room = Math.max(0, shoulder(s) - 0.68 - side * p.x);
    const bend = Math.abs(angle(direction(s + 5) - direction(s - 5)));
    const blocked = Math.max(
      side === 1 ? right : left,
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
