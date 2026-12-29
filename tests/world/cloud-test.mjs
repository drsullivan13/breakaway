import { cloudField } from "../../src/render/terrain/alpine.js";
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
