import { wheelRadius } from "../../sim/gearing.js";
import { Quaternion, Vector3 } from "three";

// Wheelbase times curvature gives the tangent of the steering angle.
// Manual force already includes the turn. Other riders follow the road
// with a smaller correction for their lean during lane changes.
export function forkYaw(r, curvature) {
  const load = r.steerLoad ?? r.bank * 9.81;
  const path = (r.steerLoad == null ? curvature : 0) + load / Math.max(12, r.v * r.v);
  return Math.max(-0.36, Math.min(0.36, Math.atan(path * 1.02)));
}

// Pass through the headset and the front hub. This approximates fork
// offset while retaining the axle positions used by road contact fitting.
const hub = new Vector3(0, wheelRadius, -0.51);
const axis = new Vector3(0, 0.868, -0.395).sub(hub).normalize();
export function steeringRig() {
  const rotation = new Quaternion(),
    offset = new Vector3(),
    partial = new Quaternion();
  function turn(yaw, sinRoll = 0, cosRoll = 1) {
    // Project the steered axle onto the road after frame roll. Solve
    // tan(yaw) = -axle.z / axle.x for rotation about the headset.
    const sinYaw = Math.sin(yaw);
    rotation.setFromAxisAngle(
      axis,
      Math.atan2(sinYaw * cosRoll, axis.y * Math.cos(yaw) + axis.z * sinRoll * sinYaw),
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
  const axle = new Vector3();
  const patch = { x: 0, z: 0, yaw: 0, rearX: 0, rearZ: 0, pitch: 0, lift: 0 };
  // Project down into the wheel plane to find the lowest point of the
  // tread. Coordinates are relative to the road plane fitted at both hubs.
  function contact(sin, cos, tube) {
    if (rotation.y === 0) {
      patch.x = patch.rearX = -tube * sin;
      patch.z = hub.z;
      patch.rearZ = -hub.z;
      patch.pitch = patch.yaw = 0;
      patch.lift = tube * (1 - cos);
      return patch;
    }
    axle.set(1, 0, 0).applyQuaternion(rotation);
    const nx = cos * axle.x - sin * axle.y;
    const ny = sin * axle.x + cos * axle.y;
    const nz = axle.z;
    const radius = wheelRadius - tube;
    const hubY = wheelRadius * cos;
    const horizontal = Math.sqrt(nx * nx + nz * nz);
    const rearY = tube * (cos - 1);
    const frontY = hubY - radius * horizontal - tube;
    const frontZ = hub.z + radius * ny * nz / horizontal;
    // Rotate the fitted frame about the rear contact. A pitch change
    // also moves the bottom of each tyre along the road.
    const pitch = (frontY - rearY) / (frontZ + hub.z);
    const c = 1 / Math.sqrt(1 + pitch * pitch);
    const s = pitch * c;
    const y = c * ny - s * nz;
    const z = s * ny + c * nz;
    const reach = radius * y / Math.sqrt(nx * nx + z * z);
    patch.x = reach * nx - wheelRadius * sin;
    patch.z = hub.z * c + hubY * s + reach * z;
    patch.yaw = Math.atan2(-z, nx);
    const rearHorizontal = Math.sqrt(cos * cos + sin * sin * s * s);
    const rearReach = radius * sin * c / rearHorizontal;
    patch.rearX = rearReach * cos - wheelRadius * sin;
    patch.rearZ = -hub.z * c + hubY * s + rearReach * sin * s;
    patch.pitch = Math.atan(pitch);
    patch.lift = tube - hubY * c - hub.z * s + radius * rearHorizontal;
    return patch;
  }
  return { rotation, offset, turn, point, orient, contact };
}
