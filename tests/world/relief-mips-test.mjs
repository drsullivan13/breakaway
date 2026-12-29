import assert from "node:assert/strict";
import fs from "node:fs";
import { reliefMips } from "../../tools/relief-mips.js";
for (const name of ["woodlight", "crags", "pasture"]) {
  const pixels = fs.readFileSync("dist/" + name + ".bin");
  const channels = pixels.length / 512 / 512;
  const t = performance.now();
  const levels = reliefMips(pixels, 512, channels, name === "woodlight");
  assert.deepEqual(
    fs.readFileSync("dist/" + name + ".mip"),
    Buffer.concat(levels.map((l) => l.data)),
  );
  console.log(name, "ms", performance.now() - t);
  assert.deepEqual(pixels, fs.readFileSync("dist/" + name + ".bin"));
  for (const [level, { data, width, height }] of levels.entries()) {
    assert.equal(width, 512 >> level);
    assert.equal(height, width);
    assert.equal(data.length, width * height * channels);
    const span = 1 << level;
    for (let c = 0; c < channels; c++) {
      let energy = 0,
        base = 0,
        sum = 0;
      for (let y = 0; y < width; y++)
        for (let x = 0; x < width; x++) {
          const value = data[(y * width + x) * channels + c] - 128;
          let avg = 0;
          for (let j = 0; j < span; j++)
            for (let i = 0; i < span; i++)
              avg +=
                pixels[((y * span + j) * 512 + x * span + i) * channels + c] -
                128;
          avg /= span * span;
          assert(value * avg >= 0);
          sum += value;
          energy += value * value;
          base += avg * avg;
          if (level >= 8) assert(Math.abs(avg - value) <= 0.5);
        }
      assert(Math.abs(sum / width / width) < 7);
      if (level === 4) {
        console.log(c, Math.sqrt(base) / width, Math.sqrt(energy) / width);
        assert(energy > base * 2);
      }
    }
  }
}
const neutral = new Uint8Array([128, 128]);
assert.deepEqual(reliefMips(neutral, 1, 2, false), [
  { data: neutral, width: 1, height: 1 },
]);
