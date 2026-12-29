import assert from "node:assert/strict";
import "../../tools/node-stage.mjs";
const { at, direction, shoulder, stationAfter } = await import("../../src/race.js");
const { corners } = await import("../../src/ui/turn-guide.js");
const { bendSigns, chevrons } = await import("../../src/render/road/bend-signs.js");

const boards = [];
for (const [section, signs] of bendSigns) {
  for (const sign of signs) {
    const { x, y, z, s, yaw, arrow } = sign;
    assert(s >= section && s < section + 160);
    const eye = stationAfter(s, -18);
    const dx = at(eye, 0) - x, dz = at(eye, 1) - z;
    assert(dx * Math.sin(yaw) + dz * Math.cos(yaw) > 0.99 * Math.hypot(dx, dz));
    const lateral = (x - at(s, 0)) * Math.cos(direction(s)) -
      (z - at(s, 1)) * Math.sin(direction(s));
    assert.equal(Math.sign(lateral), -arrow);
    // Allow 40 cm for the face and rim on either side of the post.
    // Include the return lane where the road folds back on itself.
    for (let t = s - 400; t <= s + 400; t += 0.5) {
      if (Math.abs(y - at(t)) > 3) continue;
      assert(Math.hypot(x - at(t, 0), z - at(t, 1)) > shoulder(t) + 0.4);
    }
    boards.push(sign);
  }
}
const bends = corners.filter((c) => c.hairpin);
assert.equal(boards.length, bends.length * 3);
for (const bend of bends) {
  const row = boards.filter(({ s }) => s >= bend.start && s < bend.end);
  assert.equal(row.length, 3);
  for (const [i, board] of row.entries()) {
    assert.equal(board.arrow, bend.side === "right" ? 1 : -1);
    if (i) assert(Math.hypot(board.x - row[i-1].x, board.z - row[i-1].z) > 5);
  }
}
for (const arrow of [-1, 1]) {
  const parts = [];
  chevrons((...args) => parts.push(args), arrow);
  assert.equal(parts.length, 5);
  const [lower, upper] = parts.slice(-2);
  assert(lower[3] < upper[3]);
  assert.equal(Math.sign(lower[10]), arrow);
  assert.equal(Math.sign(upper[10]), -arrow);
}
console.log(boards.length, "chevrons checked across", bends.length, "hairpins");
