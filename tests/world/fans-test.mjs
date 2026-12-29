import "../../tools/node-stage.mjs";
const { roadEnd } = await import("../../src/stage/finish-road.js");
import assert from "node:assert/strict";
import { Matrix4 } from "three";
import { flags, flagDesign } from "../../src/render/scenery/flags.js";
import { spectatorZone } from "../../src/stage/summit.js";
import { paintCoordinates } from "../../src/render/road/chalk.js";

let signs = 0,
  poles = 0,
  markings = 0;
const designs = new Set(),
  boards = new Set();
const matrix = new Matrix4();
for (let start = 0; start < 65000; start += 160) {
  const end = Math.min(start + 160, roadEnd);
  let draws = 0,
    flagsHere = 0,
    cardsHere = 0;
  flags(
    {
      shape(key, _, x, h) {
        assert.equal(key, "bar");
        assert(Math.abs(x) > 3.7 && h > 1.5);
        flagsHere++;
      },
      add(mesh) {
        draws++;
        const { geometry: g } = mesh;
        const { position, wind, uv } = g.attributes;
        for (const a of Object.values(g.attributes)) {
          assert.equal(a.count, position.count);
          assert(a.array.every(Number.isFinite));
        }
        assert(g.index.array.every((k) => k < position.count));
        for (let i = 0; i < position.count; i++) {
          const kind = wind.getX(i),
            x = position.getX(i);
          if (kind > 1.5) {
            const s = wind.getY(i);
            assert(spectatorZone(s) && s >= start && s < end && s >= 14480);
            assert(Math.abs(x) > 3.7);
            if (kind === 2) {
              cardsHere += 0.25;
              boards.add(
                Math.floor(uv.getX(i) * 2) + 2 * Math.floor(uv.getY(i) * 3),
              );
            }
          } else if (uv.getX(i) === 0) {
            assert.equal(x, wind.getZ(i));
            assert.equal(position.getZ(i), wind.getW(i));
            designs.add(flagDesign(Math.floor(position.getZ(i) / 32)));
          }
        }
        assert.equal(g.index.count / 3, 144 * flagsHere + 4 * cardsHere);
      },
    },
    start,
    end,
    (s) => matrix.makeTranslation(0, 0, s),
    () => 3.7,
  );
  assert(draws <= 1);
  signs += cardsHere;
  poles += flagsHere;
}
for (let s = 0; s <= 65000; s += 2) {
  const left = [],
    right = [];
  paintCoordinates(left, s, -3.7);
  paintCoordinates(right, s, 3.7);
  if (left[2] === 0) continue;
  assert(left[0] < 0 && right[0] > 1 && left[1] === right[1]);
  assert([15000, 37000, 65000].some((g) => s < g - 8 && s > g - 1000));
  assert(left[1] > 0 && left[1] < 1);
  if (Math.abs(((left[1] * 8) % 1) - 0.5) < 1e-6) markings++;
}
assert.equal(markings, 54);
assert.equal(boards.size, 6);
assert.equal(designs.size, 6);
assert(signs > 45 && poles > 80);
console.log({ signs, poles, markings });
