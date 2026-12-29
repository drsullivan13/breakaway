import { pavementCentre } from "../../stage/road-layout.js";
import { bikeHeading } from "../../sim/handling.js";
import { riderWindow } from "../../sim/field-order.js";
import { at, courseMetres, direction, shoulder, clamp, angle, rollBend, stationAfter } from "../../race.js";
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
  return function update(p, s, direct, dt, metres) {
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
      const curve = rollBend(s, p.x, p.v, p.id, metres);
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

// Every five-metre survey interval on this route covers more than
// 2.5 m of road. Double the search window in station coordinates, then
// do the camera and close-pass tests in metres along the rendered road.
export function cameraTraffic(gaps = new Float64Array(176)) {
  const range = {};
  const frame = {
    first: 0, end: 0, origin: 0, gaps, measure,
    lift: 0, pressure: 0, left: 0, right: 0,
  };
  // The nearest models, their shadows and reflections all use this
  // buffer, indexed by bib so sorting visible riders cannot reorder it.
  function measure(q, index = -1) {
    if (index >= frame.first && index < frame.end) return gaps[q.id];
    const gap = courseMetres(q.s) - frame.origin;
    gaps[q.id] = gap;
    return gap;
  }
  return function sample(race, riders, chase, close) {
    const p = race.p, track = race.camera === "track";
    const s = p.finishStation ?? p.s;
    frame.origin = courseMetres(s);
    gaps[p.id] = 0;
    // Include 1.35 m on either side for arm clearance in every view.
    const back = track ? -4.5 : close ? -4.25 : chase ? -4 : -1.35;
    const front = chase ? 7 : track ? 3 : 1.35;
    // At the line the front tyre has finished but the bike centre
    // is still behind the station used for sorting.
    const offset = s - p.s;
    riderWindow(race, riders, offset + 2 * back, offset + 2 * front, range);
    frame.first = range.first;
    let i = range.first, lift = 0, pressure = 0, left = 0, right = 0;
    for (; i < riders.length; i++) {
      const q = riders[i];
      if (q.previous < range.back) break;
      if (q === p || q.finish) continue;
      const gap = measure(q);
      if (gap <= back || gap >= front) continue;
      const dx = q.x - p.x;
      if (chase && lift < 1 && Math.abs(dx) < 1.45) {
        const near = gap < 0
          ? rearApproach(gap, q.v - p.v)
          : smooth((7 - gap) / 3.5);
        if (near) lift = Math.max(lift, near * smooth((1.45 - Math.abs(dx)) / 0.76));
      }
      if (close && dx > 0 && dx < 1.72) {
        // Pull the shoulder camera in before a pass on the right.
        const near = smooth((0.3 - gap) / 1.15) * smooth((4.25 + gap) / 1.95);
        const across = smooth(dx / 0.38) * smooth((1.72 - dx) / 0.74);
        pressure = Math.max(pressure, near * across);
      }
      if (track) {
        left = Math.max(left, obstruction(gap, -dx));
        right = Math.max(right, obstruction(gap, dx));
      }
    }
    frame.end = i;
    frame.lift = lift;
    frame.pressure = pressure;
    frame.left = left;
    frame.right = right;
    return frame;
  };
}

// Keep the lens centred when both sides are busy.
export function chaseClearance() {
  let amount, rate = 0;
  return function clearance(target, dt, chase) {
    if (chase < 0.001) {
      // Reacquire the current gap when returning from another view.
      amount = undefined;
      rate = 0;
      return 0;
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
  return function track(cam, race, dt, traffic) {
    if (race.camera !== "track") {
      side = 0;
      return 0;
    }
    const { p } = race;
    const { left, right } = traffic;
    const s = p.finishStation ?? p.s;
    const entry = !side;
    // Keep the chosen side through overtakes.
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
    const tail = stationAfter(s, -back);
    const d = direction(tail);
    const bound = shoulder(tail) - 0.61;
    const x = clamp(p.x + offset, -bound, bound);
    const extra = tail ? 0 : Math.max(0, back - courseMetres(s));
    pavementCentre(tail, cam.position);
    cam.position.set(
      cam.position.x + x * Math.cos(d) + extra * Math.sin(d),
      at(tail) + 1.23 + 1.64 * retreat,
      cam.position.z - x * Math.sin(d) + extra * Math.cos(d),
    );
    const yaw = direction(s),
      lead = 0.32 * (1 - narrow) * (1 - retreat);
    pavementCentre(s, aim);
    aim.set(
      aim.x + p.x * Math.cos(yaw) - lead * Math.sin(yaw),
      at(s) + 0.91 + 0.31 * retreat,
      aim.z - p.x * Math.sin(yaw) - lead * Math.cos(yaw),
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
