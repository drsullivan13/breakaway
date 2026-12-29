import assert from "node:assert/strict";
import { fieldHelmet, ventedShell, helmetPaint, shellMask } from "../../src/render/riders/helmet.js";
const mask = shellMask(),
  { width, height, data } = mask.image;
assert(mask.generateMipmaps);
assert.equal(data.byteLength, 256 * 1024);
for (let j = 0; j < height; j++) {
  let dark = false,
    channels = 0;
  for (let i = 0; i < width; i++) {
    const k = (j * width + i) * 4,
      mirror = (j * width + width - i - 1) * 4;
    const level = data[k] + data[k + 1] + data[k + 2];
    assert(level > 0 && level <= 255);
    for (let c = 0; c < 4; c++) assert.equal(data[k + c], data[mirror + c]);
    if (level < 10 && !dark) channels++;
    dark = level < 10;
  }
  if (j >= 64 && j < 224) assert.equal(channels, 6);
}
for (const low of [true, false]) {
  const far = fieldHelmet(low),
    near = ventedShell(low);
  assert(far.index.count / 3 <= (low ? 92 : 140));
  for (const mesh of [far, near]) {
    const paint = helmetPaint(mesh, mask, mesh === near, low);
    assert.equal(paint.map, mask);
    const { trim, position, normal, uv } = mesh.attributes;
    assert(trim.isInstancedBufferAttribute && trim.count >= 64);
    assert.equal(uv.count, position.count);
    assert(uv.array.every((v) => v >= 0 && v <= 1));
    mesh.computeBoundingBox();
    for (let i = 0; i < position.count; i++) {
      // The bevel normals also face into the open vent.
      if (position.getY(i) > 0.16) {
        const crown = mesh.attributes.color.getX(i) === 1;
        assert(normal.getY(i) > (crown ? 0.6 : 0));
      }
    }
  }
  for (const edge of ["min", "max"])
    assert(far.boundingBox[edge].distanceTo(near.boundingBox[edge]) < 0.016);
  console.log({ low, triangles: far.index.count / 3 });
}
