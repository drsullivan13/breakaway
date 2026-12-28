import { at, direction, roadSlope } from "./race.js";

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
