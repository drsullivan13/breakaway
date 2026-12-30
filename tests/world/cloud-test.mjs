import { cloudCover, cloudField } from "../../src/render/terrain/alpine.js";
import { RepeatWrapping, LinearFilter } from "three";
import assert from "node:assert/strict";

const field = cloudField();
const { data, width, height } = field.image;
assert.deepEqual(data, cloudField().image.data);
assert.equal(data.length, 16384);
assert.equal(field.wrapS, RepeatWrapping);
assert.equal(field.wrapT, RepeatWrapping);
assert.equal(field.minFilter, LinearFilter);
assert.equal(field.magFilter, LinearFilter);
const clear = data.filter((x) => x < 0.43 * 255).length / data.length;
const shadow = data.filter((x) => x > 0.66 * 255).length / data.length;
assert(clear > 0.2 && clear < 0.55 && shadow > 0.1 && shadow < 0.3);
// A wrap must look like one more step in the interior of the field.
for (const stride of [1, width]) {
  let edge = 0,
    inside = 0;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if ((stride === 1 ? x : y) === 0)
        edge += Math.abs(data[i] - data[i + stride * (width - 1)]);
      else inside += Math.abs(data[i] - data[i - stride]);
    }
  assert(edge * (width - 1) < 1.6 * inside);
}
console.log({ clear, shadow, bytes: data.byteLength });

// Reconstruct the map's texel centres, including negative repetitions,
// at two camera heights and times. A half-texel drift breaks the join
// between the local sunlight and the mountain shadow.
for (const [h, t] of [[620, 0], [1820, 91]]) {
  for (let j = -2; j < height; j += 7)
    for (let i = -3; i < width; i += 5) {
      const u = ((i + 0.5) * 3760) / width;
      const v = ((j + 0.5) * 3760) / height;
      const x = 0.8 * u + 0.6 * v + 255.5 * 28.06 + ((3450 - h) * 20) / 15 + 5 * t;
      const z = 1023.5 * 28.06 - (0.8 * v - 0.6 * u) - ((3450 - h) * 14) / 15 - 1.5 * t;
      const raw = data[((j + height) % height) * width + ((i + width) % width)] / 255;
      const a = Math.max(0, Math.min(1, (raw - 0.43) / 0.23));
      assert(Math.abs(cloudCover(field, x, h, z, t) - a * a * (3 - 2 * a)) < 1e-10);
    }
}
