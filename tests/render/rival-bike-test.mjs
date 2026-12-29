import assert from "node:assert/strict";
import { wheels } from "../../src/render/bikes/drivetrain.js";
import { equipment } from "../../src/render/bikes/equipment.js";
import { buildBike } from "../../src/render/bikes/player-bike.js";
import { bikeSelection } from "../../src/render/bikes/rival-bike.js";
import { pedalStroke } from "../../src/render/riders/rider-leg.js";
import { advanceCranks } from "../../src/render/riders/cycling-motion.js";
import { raceTyre } from "../../src/sim/bike-fit.js";
import { gears, wheelRadius } from "../../src/sim/gearing.js";
import { BufferGeometry, Vector3 } from "three";

for (const low of [false, true]) {
  const g = {},
    m = {};
  // No temporary color buffers for individual tubes or gear variants.
  const colored = [];
  const set = BufferGeometry.prototype.setAttribute;
  BufferGeometry.prototype.setAttribute = function (name, attr) {
    if (name === "color") colored.push(this);
    return set.call(this, name, attr);
  };
  try {
    buildBike(g, m, low);
    equipment(g, m, low);
  } finally {
    BufferGeometry.prototype.setAttribute = set;
  }
  const painted = Object.values(g).filter((mesh) => mesh.attributes.color);
  assert.equal(colored.length, painted.length);
  for (const mesh of painted) {
    assert(colored.includes(mesh));
    assert.equal(mesh.attributes.color.count, mesh.attributes.position.count);
  }
  const frame = g.rivalFrame,
    player = g.carbonFrame;
  const count = player.attributes.position.count;
  // The contoured saddle, rails and clamp share the original frame budget.
  assert(player.index.count / 3 <= (low ? 852 : 1812));
  assert(count <= (low ? 1098 : 2037));
  for (const piece of [
    frame,
    player,
    g.carbonWheel,
    g.raceFork,
    g.frameset,
    g.bunchFrame,
  ]) {
    const { teamPaint, position } = piece.attributes;
    assert.equal(teamPaint.count, position.count);
    assert(teamPaint.array.includes(1) && teamPaint.array.includes(0));
    assert(teamPaint.array.every((v) => v === 0 || v === 1));
  }
  // Distant tyres share a single instance with the frame and both
  // axle ends. Check the rolling envelope, ground contact and paint.
  assert(!g.distantWheel);
  // The instanced pack frame includes both chain runs in either mode.
  // Keep them out of the shadow pass and within the old mesh budgets.
  const pack = g.frameset;
  const bytes = Object.values(pack.attributes).reduce(
    (total, attr) => total + attr.array.byteLength, pack.index.array.byteLength,
  );
  assert(bytes <= (low ? 135 * 45 + 720 : 285 * 45 + 1560));
  assert(pack.index.count / 3 <= (low ? 120 : 260));
  const [ring, cog, , pulley] = wheels;
  const point = new Vector3();
  for (const [gear, sign] of [[ring, 1], [ring, -1], [cog, 1], [pulley, -1]]) {
    const anchor = new Vector3(gear.x, gear.y + sign * gear.r, gear.z);
    let closest = Infinity;
    for (let i = pack.userData.shadowIndices; i < pack.index.count; i++) {
      point.fromBufferAttribute(pack.attributes.position, pack.index.getX(i));
      closest = Math.min(closest, point.distanceTo(anchor));
    }
    assert(closest < 0.006, "missing chain at ring, cassette or pulley");
  }
  const bunch = g.bunchFrame;
  assert(bunch.index.count / 3 <= (low ? 204 : 228));
  const { position, teamPaint } = bunch.attributes;
  for (const z of [-0.51, 0.51]) {
    let tread = 0, bottom = Infinity, left = Infinity, right = -Infinity;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i);
      const radius = Math.hypot(y - wheelRadius, position.getZ(i) - z);
      if (Math.abs(radius - wheelRadius) < 1e-6) {
        assert.equal(teamPaint.getX(i), 0);
        assert.equal(x, 0);
        bottom = Math.min(bottom, y);
        tread++;
      }
      if (Math.abs(radius - (wheelRadius - 0.042)) < 1e-6) {
        assert.equal(teamPaint.getX(i), 0);
        left = Math.min(left, x);
        right = Math.max(right, x);
      }
    }
    assert.equal(tread, low ? 10 : 12);
    assert(Math.abs(bottom) < 1e-6);
    assert(Math.abs(left + raceTyre) < 1e-6 && Math.abs(right - raceTyre) < 1e-6);
  }
  const wheel = g.carbonWheel;
  assert(
    wheel.userData.shadowIndices > 0 &&
      wheel.userData.shadowIndices < wheel.index.count,
  );
  for (const id of wheel.index.array.slice(0, wheel.userData.shadowIndices)) {
    const p = wheel.attributes.position;
    assert(Math.hypot(p.getY(id), p.getZ(id)) > 0.31);
    assert.equal(wheel.attributes.teamPaint.getX(id), 0);
  }
  assert.notEqual(
    player.attributes.position.array,
    frame.attributes.position.array,
  );
  for (const i of [...gears.keys(), undefined]) {
    const rival = frame.attributes.position.array.slice();
    player.userData.setGear(i);
    assert.deepEqual(frame.attributes.position.array, rival);
    const current = player.attributes.position.array.slice();
    const chain = g.driveChain.userData.select(i);
    frame.userData.setGear(i);
    assert.deepEqual(player.attributes.position.array, current);
    for (const key of ["position", "normal"]) {
      const data = frame.attributes[key].array;
      assert.deepEqual(
        data.subarray(0, count * 3),
        player.attributes[key].array,
      );
      assert.deepEqual(
        data.subarray(count * 3, (count + chain.attributes[key].count) * 3),
        chain.attributes[key].array,
      );
    }
    assert.equal(frame.drawRange.count, player.index.count + chain.index.count);
    assert.equal(frame.userData.shadowIndices, player.index.count);
    assert(
      Math.max(...frame.index.array.slice(0, frame.drawRange.count)) <
        count + chain.attributes.position.count,
    );
    const version = frame.index.version;
    frame.userData.setGear(i);
    assert.equal(frame.index.version, version);
  }
}
const q = { id: 8, s: 102, x: 0, phase: 1, v: 8, watts: 280 };
for (let i = 0; i < 600; i++) {
  q.v = 5 + 3 * Math.sin(i / 45);
  const angle = q.cassetteAngle,
    phase = q.phase;
  advanceCranks(q, 1 / 60, 0, 0);
  if (i)
    assert(
      Math.abs(
        Math.sin(
          (q.cassetteAngle - angle - (q.phase - phase) * gears[q.gear].ratio) /
            2,
        ),
      ) < 1e-8,
    );
  for (const side of [-1, 1]) {
    const pin = new Vector3(side * 0.095, side * 0.169, 0)
      .applyAxisAngle(new Vector3(1, 0, 0), Math.PI - q.phase)
      .add(new Vector3(0, 0.32, 0.03));
    assert(pin.distanceTo(pedalStroke(q.phase, side, 0, 0).pedal) < 1e-8);
  }
}
q.watts = 0;
for (let i = 0; i < 90; i++) advanceCranks(q, 1 / 60, 0, 0);
const settled = q.cassetteAngle;
advanceCranks(q, 1 / 60, 0, 0);
assert.equal(q.cassetteAngle, settled);
const p = { id: 0, s: 100, x: 0 },
  other = { id: 9, s: 102.25, x: 0 };
const choose = bikeSelection(),
  selected = new Uint8Array(176).fill(1);
const pick = () => choose([p, q, other], p, 1, 0, selected);
assert.equal(pick(), 8);
q.s = 102.4;
assert.equal(pick(), 8);
q.s = 103;
assert.equal(pick(), 9);
other.s = q.s = 105;
assert.equal(pick(), -1);
q.s = 97;
assert.equal(choose([p, q], p, -1, 0, selected), 8);
console.log(
  "Independent shifting, crank alignment, freewheeling and detail selection passed",
);
