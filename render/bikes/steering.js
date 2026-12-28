import { Quaternion, Vector3 } from "three";

// Pass through the headset and the front hub. This approximates fork
// offset while retaining the axle positions used by road contact fitting.
const hub = new Vector3(0, 0.344, -0.51);
const axis = new Vector3(0, 0.868, -0.395).sub(hub).normalize();
export function steeringRig() {
  const rotation = new Quaternion(),
    offset = new Vector3(),
    partial = new Quaternion();
  function turn(yaw) {
    // Correct for the inclination so the horizontal heading follows yaw.
    rotation.setFromAxisAngle(
      axis,
      Math.atan2(Math.sin(yaw), axis.y * Math.cos(yaw)),
    );
    offset.copy(hub).applyQuaternion(rotation).negate().add(hub);
  }
  function point(p) {
    return p.applyQuaternion(rotation).add(offset);
  }
  function orient(q, release = 0) {
    if (release >= 1) return q;
    return q.premultiply(
      release > 0 ? partial.identity().slerp(rotation, 1 - release) : rotation,
    );
  }
  return { rotation, offset, turn, point, orient };
}
