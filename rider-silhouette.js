import * as T from "three";

// Each rider contributes 42 bike and torso segments plus 12 limb segments.
export function segmentBuffer(stride) {
  return new T.InstancedInterleavedBuffer(
    new Float32Array(65 * 54 * stride),
    stride,
  ).setUsage(T.DynamicDrawUsage);
}

export function segmentGeometry(data, attributes) {
  const geometry = new T.InstancedBufferGeometry();
  geometry.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  for (const [key, size, offset] of attributes)
    geometry.setAttribute(
      key,
      new T.InterleavedBufferAttribute(data, size, offset),
    );
  return geometry;
}

export function uploadSegments(geometry, batch) {
  const { data, count } = batch;
  geometry.instanceCount = count;
  if (!count) return;
  data.clearUpdateRanges();
  data.addUpdateRange(0, count * data.stride);
  data.needsUpdate = true;
}

const circle = Array.from({ length: 17 }, (_, i) => [
  Math.sin((i * Math.PI) / 8) * 0.331,
  Math.cos((i * Math.PI) / 8) * 0.331,
]);
const startPoint = new T.Vector3(),
  endPoint = new T.Vector3();

function turnedSegment(front, segment, x, y, z, u, v, w, r) {
  const a = front.point(startPoint.set(x, y, z)),
    b = front.point(endPoint.set(u, v, w));
  segment(a.x, a.y, a.z, b.x, b.y, b.z, r);
}

// Use the same steering transform as the visible front wheel. Each point
// on the rim ends one segment and starts the next.
export function bikeSegments(segment, front, body) {
  const a = front.point(
    startPoint.set(0, 0.344 + circle[0][0], -0.51 + circle[0][1]),
  );
  for (let i = 1; i < circle.length; i++) {
    const [y, z] = circle[i];
    const b = front.point(endPoint.set(0, 0.344 + y, -0.51 + z));
    segment(a.x, a.y, a.z, b.x, b.y, b.z, 0.024);
    a.copy(b);
  }
  for (let i = 1; i < circle.length; i++) {
    const [y, z] = circle[i - 1],
      [v, w] = circle[i];
    segment(0, 0.344 + y, 0.51 + z, 0, 0.344 + v, 0.51 + w, 0.024);
  }
  segment(0, 0.344, 0.51, 0, 0.32, 0.03, 0.021);
  segment(0, 0.344, 0.51, 0, 0.79, 0.13, 0.018);
  segment(0, 0.32, 0.03, 0, 0.98, 0.17, 0.026);
  segment(0, 0.32, 0.03, 0, 0.78, -0.4, 0.034);
  segment(0, 0.79, 0.13, 0, 0.79, -0.4, 0.024);
  segment(0, 0.344, -0.51, 0, 0.94, -0.37, 0.026);
  turnedSegment(front, segment, 0, 0.94, -0.37, 0, 0.95, -0.51, 0.019);
  turnedSegment(front, segment, -0.21, 0.95, -0.51, 0.21, 0.95, -0.51, 0.022);
  segment(
    body.sway,
    body.y - 0.04,
    body.z,
    body.sx,
    body.sy,
    body.sz,
    0.163,
    true,
  );
  segment(
    body.headX,
    body.sy + 0.11,
    body.sz - 0.06,
    body.headX,
    body.sy + 0.11,
    body.sz - 0.19,
    0.114,
    true,
  );
}
