import assert from "node:assert/strict";
import * as T from "three";
import { bunchKit } from "../../src/render/riders/bunch.js";
import { pinnedNumbers } from "../../src/render/riders/race-numbers.js";
import { jerseyShell } from "../../src/render/riders/tailoring.js";

// Sample inside each triangle as well as along its edges. A paper can
// clear the shirt at its pins but cut through a seam between them.
function clearance(numbers, shirt) {
  const mesh = new T.Mesh(
    shirt,
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  const ray = new T.Raycaster();
  const p = numbers.attributes.position,
    idx = numbers.index.array;
  const point = new T.Vector3();
  let min = Infinity,
    max = 0;
  const steps = 8;
  for (let j = 0; j < idx.length; j += 3) {
    const [a, b, c] = Array.from(idx.subarray(j, j + 3), (i) =>
      new T.Vector3().fromBufferAttribute(p, i),
    );
    for (let u = 0; u <= steps; u++)
      for (let v = 0; v <= steps - u; v++) {
        point
          .copy(a)
          .multiplyScalar(1 - (u + v) / steps)
          .addScaledVector(b, u / steps)
          .addScaledVector(c, v / steps);
        ray.ray.origin.set(point.x, point.y, 0.4);
        const d = point.z - ray.intersectObject(mesh)[0].point.z;
        min = Math.min(min, d);
        max = Math.max(max, d);
      }
  }
  return { min, max };
}

for (const low of [true, false]) {
  const jersey = jerseyShell(low),
    numbers = pinnedNumbers(jersey, low);
  const close = clearance(numbers, jersey);
  console.log({ low, close });
  assert(close.min > 0.0005 && close.max < 0.007);
  assert.equal(numbers.index.count, low ? 180 : 576);
  if (low) {
    jersey.setAttribute(
      "tile",
      new T.InstancedBufferAttribute(new Float32Array(160), 1),
    );
    const g = { jersey };
    bunchKit(g, { jersey: { map: null } }, low);
    const bunch = clearance(numbers, g.bunchJersey);
    console.log({ bunch });
    assert(bunch.min > 0.0005);
  }
}
