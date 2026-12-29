import { at, direction, roadSlope, rollBend } from "../race.js";
import { advanceCranks } from "../render/riders/cycling-motion.js";
import { wheelRadius } from "../sim/gearing.js";

// The IGN photograph in valley/34-15.jpg shows a southbound access
// track beyond the timing gate. This scenic continuation is never raced.
export const roadEnd = 65040;
const yaw = direction(65000);
const radius = 24;
const arc = (Math.PI + yaw) * radius;
const pitch = roadSlope(65000);
export function finishRoad(base, distance, lateral = 0, lean = 0, heading = 0) {
  const turn = yaw - Math.min(distance, arc) / radius;
  const tail = Math.max(0, distance - arc);
  const descent = Math.max(0, distance - 22);
  const h =
    pitch * (distance - (distance * distance) / 48) -
    0.0014 * descent * descent;
  const slope = pitch * (1 - distance / 24) - 0.0028 * descent;
  base.position.set(
    at(65000, 0) +
      radius * (Math.cos(yaw) - Math.cos(turn)) +
      lateral * Math.cos(turn),
    at(65000) + h,
    at(65000, 1) +
      radius * (Math.sin(turn) - Math.sin(yaw)) +
      tail -
      lateral * Math.sin(turn),
  );
  base.rotation.set(Math.atan(slope), turn + heading, lean, "YXZ");
  base.updateMatrix();
}

// Bury the last edge across the full road, including both verges.
export function joinTrack(point, s, ground) {
  const t = Math.min(1, Math.max(0, (s - (roadEnd - 8)) / 8));
  point.y += (ground - point.y - 0.18) * t * t * (3 - 2 * t);
}

// Render only. A classified rider stays frozen for timing, saves and results.
// Integrate speed analytically so dropped frames cannot change the line.
const rolling = new WeakMap();
export function coastFinisher(r, time) {
  const age = Math.max(0, time - r.finish);
  if (!r.finishSpeed || age > 10) return null;
  const cruise = Math.min(5, r.finishSpeed);
  const excess = r.finishSpeed - cruise;
  const decay = Math.exp(-0.65 * age);
  const travel = cruise * age + excess * (1 - decay) / 0.65;
  // The front tyre crosses before the frame origin. Then the inside
  // lane covers a shorter arc than the centre of the access road.
  const reach = 0.51 + wheelRadius;
  const beyond = travel - reach;
  const lane = radius - r.x;
  const distance = beyond + Math.min(arc, beyond * radius / lane) * r.x / radius;
  if (distance > 31) return null;

  let bike = rolling.get(r);
  if (!bike || bike.age > age || bike.finishTime !== r.finish) {
    bike = {
      ...r, finish: undefined, finishStation: undefined, finishHeading: undefined,
      finishTime: r.finish, watts: 0, attacking: false, age: 0, travel: 0,
      entryBend: rollBend(r.finishStation, r.x, r.finishSpeed, r.id),
    };
    rolling.set(r, bike);
  }
  if (bike.age === age && bike.coastBend != null) return bike;
  bike.s = beyond < 0
    ? r.finishStation + (65000 - r.finishStation) * travel / reach
    : 65000 + distance;
  bike.v = cruise + excess * decay;
  const settle = Math.exp(-3 * age);
  bike.stand = (r.stand ?? 0) * settle;
  bike.posture = (r.posture ?? 0) * settle;
  bike.coastHeading = r.finishHeading * settle;
  const enter = Math.min(1, travel / 3);
  const turn = Math.max(0, Math.min(1, (arc + 1.5 - distance) / 3));
  bike.coastBend = bike.entryBend * (1 - enter) - enter * turn / lane;
  const dt = age - bike.age;
  if (dt > 0)
    advanceCranks(bike, dt, 0, bike.coastBend, (travel - bike.travel) / dt);
  bike.age = age;
  bike.travel = travel;
  return bike;
}
