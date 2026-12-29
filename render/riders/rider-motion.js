import { gelAnchor, showGel, gelLength } from "./gel-packet.js";
import { Vector3, Euler, Quaternion } from "three";
const smooth = (v, a, b) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Signed fraction of a full shoulder check. Timing follows simulation
// time so a dropped frame, pause or reload cannot stretch the movement.
export function passGlance(r, time, lean, tuck) {
  const age = time - r.glanceAt;
  if (!r.glanceYaw || age < 0 || age > 1) return 0;
  const duration = 0.69 + ((r.id * 7) % 9) * 0.026;
  const u = age / duration;
  return (
    r.glanceYaw *
    smooth(u, 0, 0.32) *
    (1 - smooth(u, 0.48, 1)) *
    (1 - smooth(Math.abs(lean), 0.08, 0.29)) *
    (1 - 0.58 * tuck) *
    (1 - 0.35 * (r.stand || 0))
  );
}
export function feedPose(player) {
  const motion = player.feed;
  if (!motion) return null;
  const delay = motion.delay || 0;
  const u = Math.max(0, motion.elapsed - delay) / (motion.duration - delay);
  const reach = Math.min(smooth(u, 0, 0.18), 1 - smooth(u, 0.82, 1));
  const sip = Math.min(smooth(u, 0.3, 0.47), 1 - smooth(u, 0.53, 0.7));
  const down =
    Math.min(smooth(u, 0.0, 0.16), 1 - smooth(u, 0.2, 0.37)) +
    Math.min(smooth(u, 0.63, 0.8), 1 - smooth(u, 0.84, 1));
  const lean = motion.drink ? down * cageLean(motion.slot) : 0;
  return {
    u, reach, sip, down, lean, drink: motion.drink, slot: motion.slot,
    queuedBottle: player.nextFeed?.drink === true,
  };
}
export const cageLean = (slot) => slot ? 1.47 : 1.69;
export const cages = [
  [0, 0.61, 0.042, 0.229],
  [0, 0.558, -0.128, -0.85],
];
// Each wrist is solved synchronously. Reuse the control points across
// riders and frames, including the return journey to the cage.
const pickupPoint = new Vector3(), mouthPoint = new Vector3(),
  via = new Vector3(), packet = new Vector3();
const pocket = [0.119, 1.22, 0.17, 0];
export function feedHand(
  hand,
  pose,
  bottles,
  shape,
  sy,
  sz,
  headX = 0,
  headRoll = 0,
  body,
  headPitch = -0.09,
) {
  const bottle = (x, y, z, angle) =>
    shape("bidon", 0xffffff, x, y, z, 1, 1, 1, angle);
  // Inventory reserves both items up front. The queued bottle stays
  // in its own cage until the current action has finished.
  const packed = bottles + Number(!!pose?.queuedBottle);
  for (let k = 0; k < packed; k++) bottle(...cages[k]);
  if (!pose) return;
  const { u, drink, reach, sip, slot } = pose;
  const travel = Math.min(smooth(u, 0.18, 0.44), 1 - smooth(u, 0.56, 0.82));
  const empty = smooth(u, 0.54, 0.72);
  const pull = smooth(travel, 0, 0.32);
  const anchor = !drink && body ? gelAnchor(body, slot, pull) : null;
  const [x, y, z, angle] = drink ? cages[slot] : pocket;
  // Follow the neck of the bottle out of its cage. The grip slides
  // towards the middle as the bottle tips up to the rider's lips.
  const tilt = angle + (1.18 - angle) * travel + 0.71 * sip;
  const neck = 0.065,
    grasp = neck * (1 - travel);
  const start = drink
    ? pickupPoint.set(
        x + 0.036,
        y + neck * Math.cos(angle),
        z + neck * Math.sin(angle),
      )
    : anchor
      ? pickupPoint.set(anchor.x + 0.012, anchor.y - 0.018, anchor.z)
      : pickupPoint.set(x, y, z);
  const head = headPitch + 0.15 * sip;
  // Match the head mesh's XYZ rotation, including its small lateral sway.
  const lipX = headX + 0.075 * Math.sin(headRoll);
  const chin = -0.075 * Math.cos(headRoll);
  const lipY = sy + 0.081 + chin * Math.cos(head) + 0.106 * Math.sin(head);
  const lipZ = sz - 0.122 + chin * Math.sin(head) - 0.106 * Math.cos(head);
  const pinchX = 0.012 + 0.012 * travel,
    pinchY = 0.018 + 0.014 * travel;
  const end = drink
    ? mouthPoint.set(
        lipX + 0.036,
        lipY - 0.105 * Math.cos(tilt),
        lipZ - 0.105 * Math.sin(tilt),
      )
    : mouthPoint.set(
        lipX + pinchX,
        lipY - pinchY - 0.054 * Math.cos(1.42),
        lipZ - 0.054 * Math.sin(1.42),
      );
  // A curved path around the side of the knee and torso avoids
  // passing through the upper arm when taking a gel from the pocket.
  const a = 1 - travel;
  const approach = start
    .multiplyScalar(a * a * a)
    .addScaledVector(
      via.set(
        drink ? 0.33 : 0.39,
        drink ? 0.86 : 1.01,
        drink ? -0.17 : 0.08,
      ),
      3 * a * a * travel,
    )
    .addScaledVector(
      via.set(0.32, 1.04, sz - 0.43),
      3 * a * travel * travel,
    )
    .addScaledVector(end, travel ** 3);
  hand.lerp(approach, reach);
  hand.x +=
    (drink ? 0.095 : 0.14 + (2 - slot) * 0.024) * 4 * reach * (1 - reach);
  if (!drink) hand.y -= (2 - slot) * 0.021 * 4 * reach * (1 - reach);
  if (drink) {
    if (u < 0.18 || u > 0.82) bottle(x, y, z, angle);
    else
      bottle(
        hand.x - 0.036,
        hand.y - grasp * Math.cos(tilt),
        hand.z - grasp * Math.sin(tilt),
        tilt,
      );
  } else if (anchor && u < 0.82) {
    const center =
      u < 0.18 ? anchor : packet.set(hand.x - pinchX, hand.y + pinchY, hand.z);
    const stow = 1 - smooth(u, 0.757, 0.82);
    showGel(shape, center, travel, empty, gelLength(slot, pull) * stow);
  }
}
// The cuff points back up the forearm. Blend from the bar grip as the
// fingers leave the hood so the hand can turn palm-in at the pocket.
const cuffAxis = new Vector3(0, 0, 1),
  forearm = new Vector3();
const held = new Quaternion(),
  gripFrame = new Quaternion(),
  angles = new Euler();
export function feedingGlove(hand, elbow, reach, pitch, yaw, roll, drink = false) {
  forearm.subVectors(elbow, hand).normalize();
  if (drink) {
    // Curl the fingers toward the bottle on the inside of the wrist.
    // The local +Z cuff follows the forearm and +Y faces outwards.
    // Blend flexion and inward roll independently. A shortest-arc
    // quaternion blend can reverse the wrist halfway to the rear cage.
    const rest = 1 - reach;
    return angles.set(
      pitch * rest + reach * Math.atan2(-forearm.y, forearm.z),
      yaw * rest + reach * Math.asin(Math.max(-1, Math.min(1, forearm.x))),
      roll * rest - reach * Math.PI / 2,
    );
  }
  held.setFromUnitVectors(cuffAxis, forearm);
  gripFrame.setFromEuler(angles.set(pitch, yaw, roll)).slerp(held, reach);
  return angles.setFromQuaternion(gripFrame);
}
// One left/right pair per rider. Only test neighbours against the
// player during the existing visibility walk, before camera culling.
export function closePass(arms, player, rival, gap) {
  if (gap >= 1.35) return;
  const dx = rival.x - player.x;
  const width = Math.abs(dx);
  if (width >= 1.05 || width < 0.35) return;
  const amount = (1 - smooth(gap, 0.25, 1.35)) *
    (1 - smooth(width, 0.68, 1.05)) * smooth(width, 0.35, 0.58);
  const side = dx > 0 ? 1 : 0;
  const index = 2 * player.id + side;
  arms[index] = Math.max(arms[index], amount);
  arms[2 * rival.id + 1 - side] = amount;
}

// Solve the elbow on the circle shared by fixed upper- and lower-arm lengths.
// Shared scratch for the two-bone solve across all visible riders.
const armAxis = new Vector3(),
  armPole = new Vector3();
export function bendElbow(
  shoulder,
  hand,
  side,
  elbow,
  exchange = 0,
  flick = 0,
  feeding = 0,
  footLoad = 0,
  barPull = 0,
  close = 0,
) {
  const axis = armAxis.subVectors(hand, shoulder),
    distance = axis.length();
  axis.divideScalar(distance || 1);
  const clear = smooth(feeding, 0, 0.42) * (1 - smooth(hand.y, 1.13, 1.36));
  // Shift the elbow pole into the turn around the shoulder-to-grip axis.
  // Keep the outside arm relaxed and leave room for a relay signal.
  const inside = -side * footLoad;
  const pull = -side * barPull;
  const open =
    (inside * (inside > 0 ? 0.68 : 0.32) + pull * (pull > 0 ? 0.36 : 0.12)) *
    (1 - flick);
  // Fold the near elbow around the grip axis. Keep the inside arm
  // free on a bend and preserve the reach needed for a relay or bottle.
  const fold = close
    ? 0.30 * close * (1 - Math.abs(footLoad)) * (1 - flick) * (1 - exchange) * (1 - feeding)
    : 0;
  const pole = armPole.set(
    side * (0.52 - 0.42 * exchange + 1.25 * flick + 0.58 * feeding + open - fold),
    -1 + 0.86 * clear,
    0.86 - 1.35 * exchange - 0.8 * clear,
  );
  pole.addScaledVector(axis, -pole.dot(axis)).normalize();
  const a = 0.304,
    b = 0.315;
  const along =
    (distance * distance + a * a - b * b) / (2 * Math.max(0.01, distance));
  elbow
    .copy(shoulder)
    .addScaledVector(axis, along)
    .addScaledVector(pole, Math.sqrt(Math.max(0, a * a - along * along)));
}

// Move inward and up as a rider on the right enters the sightline from
// behind. Anticipate the pass before the rider reaches the near camera.
export function shoulderClearance(player, group) {
  let pressure = 0;
  for (const q of group) {
    if (q === player || q.finish) continue;
    const behind = player.s - q.s,
      right = q.x - player.x;
    if (behind < -0.3 || behind > 4.25 || right < 0 || right > 1.72) continue;
    const near = smooth(behind, -0.3, 0.85) * (1 - smooth(behind, 2.3, 4.25));
    const across = smooth(right, 0, 0.38) * (1 - smooth(right, 0.98, 1.72));
    pressure = Math.max(pressure, near * across);
  }
  return pressure;
}

// Work in the current bike frame. Both hands reference the item's
// centre, so ownership can change mid-pass without moving the item.
const item = new Vector3(), aim = new Vector3(), grasp = new Vector3();
const itemFrame = new Quaternion(), cageFrame = new Quaternion();
const level = new Quaternion(), itemAngles = new Euler();
export function passHand(hand, contact, u, side, giving, bottles, shape, shared = level) {
  const holder = cages[bottles];
  const pocketX = side * 0.135;
  const offer = smooth(u, 0.19, 0.45);
  const pull = smooth(u, 0.55, 0.7);
  const stow = smooth(u, 0.7, 0.87);
  let reach;
  if (giving) {
    reach = smooth(u, 0, 0.19) * (1 - smooth(u, 0.55, 0.86));
    item.set(pocketX, 1.19, 0.185).lerp(contact, offer);
    itemFrame.identity().slerp(shared, offer);
  } else {
    reach = smooth(u, 0.16, 0.45) * (1 - smooth(u, 0.87, 1));
    // Clear the thigh before lowering the bottle along the cage axis.
    item.copy(contact).lerp(aim.set(side * 0.36, 0.96, 0.012), pull);
    itemFrame.copy(shared);
    if (holder) {
      const [x, y, z, tilt] = holder;
      cageFrame.setFromEuler(itemAngles.set(tilt, 0, 0));
      itemFrame.slerp(cageFrame, smooth(u, 0.55, 0.8));
      const lift = 0.14 * (1 - smooth(u, 0.8, 0.87));
      item.lerp(aim.set(x, y + lift * Math.cos(tilt), z + lift * Math.sin(tilt)),
        smooth(u, 0.7, 0.8));
    } else {
      item.lerp(aim.set(pocketX, 1.19, 0.185), stow);
      itemFrame.slerp(level, stow);
    }
  }
  // Roll the wrist around the neck on the way to the cage. The palm
  // travels around the bottle instead of crossing through its centre.
  const radius = holder ? 0.036 : 0.023;
  const grip = holder ? (giving ? -0.046 : 0.052 + 0.013 * pull) : (giving ? -0.033 : 0.033);
  const turn = giving ? 0 : Math.PI * pull;
  grasp.set(-side * radius * Math.cos(turn), grip, radius * Math.sin(turn))
    .applyQuaternion(itemFrame);
  hand.lerp(grasp.add(item), reach);
  if (giving ? u < 0.19 || u >= 0.5 : u < 0.5) return;
  itemAngles.setFromQuaternion(itemFrame);
  if (holder)
    shape("bidon", 0xffffff, item.x, item.y, item.z, 1, 1, 1,
      itemAngles.x, itemAngles.y, itemAngles.z);
  else if (u < 0.87)
    shape("gelPacket", 0xffffff, item.x, item.y, item.z, 1, 1 - smooth(u, 0.81, 0.87), 1,
      itemAngles.x, itemAngles.y, itemAngles.z);
}

export function stowPosture(t) {
  return smooth(t, 0.59, 0.78) * (1 - smooth(t, 0.87, 1));
}
