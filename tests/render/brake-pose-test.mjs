import "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { dragArea } from "../../src/sim/handling.js";
import { Vector3 } from "three";
import { balance, brakePosture, grip } from "../../src/render/riders/cycling-motion.js";
import { pedalStroke, legBuffer } from "../../src/render/riders/rider-leg.js";
const wrist = new Vector3(),
  arm = new Vector3(),
  leg = legBuffer();
let max = 0,
  worst,
  count = 0;
for (let id = 0; id < 176; id++) {
  const size = id ? 0.955 + ((id * 11) % 10) * 0.01 : 1;
  const breadth = id ? 0.925 + ((id * 37) % 15) * 0.01 : 1;
  for (const lean of [-0.48, 0, 0.48])
    for (let i = 0; i <= 40; i++)
      for (let j = 0; j < 24; j++) {
        const phase = (j * Math.PI) / 12,
          tuck = i / 40;
        const r = {
          id,
          phase,
          drive: j % 2,
          watts: 0,
          v: 14,
          brakeLoad: 1,
          posture: tuck,
        };
        const b = balance(r, tuck, 0, size, 2, 0, lean);
        for (const side of [-1, 1]) {
          const w = 0.175 * breadth * side;
          arm.set(
            b.sx + w * b.rightX,
            b.sy + w * b.rightY,
            b.sz + w * b.rightZ,
          );
          const d = arm.distanceTo(grip(wrist, side, tuck));
          if (d > max) {
            max = d;
            worst = { id, lean, tuck, side, j };
          }
          pedalStroke(phase, side, b.lift, b.shift, b.sway, b.kneeOpen, b, leg);
          assert(Math.abs(leg.knee.distanceTo(leg.ankle) - 0.439) < 1e-7);
          assert(Math.abs(leg.knee.distanceTo(leg.hip) - 0.449) < 1e-7);
          count++;
        }
      }
}
console.log({ max, worst, count });
assert(max < 0.619);

import { descent } from "../helpers/descent-scenario.mjs";
const { race } = await import("../../src/race.js");

const probe = { id: 0, v: 14, phase: 1, drive: 0, watts: 0 };
const neutral = balance(probe, 1, 0, 1, 0);
brakePosture(probe, 0.4, 0.5);
assert.deepEqual(balance(probe, 1, 0, 1, 0), neutral);
brakePosture(probe, 4, 1);
const loaded = balance(probe, 1, 0, 1, 0);
assert(loaded.sy - neutral.sy > 0.075);
assert(loaded.shift < -0.012);
assert.equal(balance(probe, 1, 1, 1, 0).rise, 0);
assert.equal(balance({ ...probe, stand: 1 }, 1, 0, 1, 0).rise, 0);
brakePosture(probe, 0, 3);
assert.deepEqual(balance(probe, 1, 0, 1, 0), neutral);
console.log("Shoulder lift, mm", 1000 * (loaded.sy - neutral.sy));

for (const hz of [8, 20, 60, 120]) {
  const starts = [];
  for (const weather of [0, 1, 2]) {
    const r = descent(race, weather),
      line = r.group.slice();
    const peaks = line.map(() => 0);
    let cue = null,
      saved;
    while (r.p.s < 16765 && r.time < 40) {
      r.tick(1 / hz);
      line.forEach((q, i) => {
        peaks[i] = Math.max(peaks[i], q.brakeLoad);
      });
      if (line[0].brakeLoad > 0.15) cue ??= r.time;
      if (r.p.brakeLoad > 0.18 && !saved) saved = JSON.parse(r.checkpoint());
    }
    assert.equal(r.followId, 13);
    assert(peaks.every((x) => x > 0.15 && x <= 1));
    assert(line.every((q) => q.brakeLoad < 0.03));
    assert(saved && cue);
    starts.push(cue);
    const resume = () => {
      const copy = race(structuredClone(saved));
      const ids = new Set(line.map((q) => q.id));
      const members = copy.group.filter((q) => ids.has(q.id));
      copy.group.splice(0, copy.group.length, ...members);
      return copy;
    };
    const copy = resume();
    for (const q of copy.group)
      assert.equal(
        q.brakeLoad,
        saved.riders.find((o) => o.id === q.id).brakeLoad,
      );
    // Old checkpoints lack the brace. They should resume exactly like
    // a rider with relaxed shoulders, then rebuild load from braking.
    for (const q of saved.riders) q.brakeLoad = 0;
    const relaxed = resume();
    const raised = dragArea(copy.p) > dragArea(relaxed.p);
    for (const q of saved.riders) delete q.brakeLoad;
    const legacy = resume();
    assert(legacy.group.every((q) => q.brakeLoad === 0));
    for (let i = 0; i < hz; i++) {
      copy.tick(1 / hz);
      relaxed.tick(1 / hz);
      legacy.tick(1 / hz);
      if (!i) assert.equal(copy.p.v < relaxed.p.v, raised);
      for (let j = 0; j < relaxed.group.length; j++) {
        const a = relaxed.group[j],
          b = legacy.group[j];
        assert.equal(a.s, b.s);
        assert.equal(a.v, b.v);
        assert.equal(a.phase, b.phase);
      }
    }
  }
  assert(starts[0] > starts[1] && starts[1] > starts[2]);
  console.log(hz, starts);
}
const manual = descent(race);
manual.brake = true;
manual.tick(0.1);
assert(manual.p.brakeLoad > 0.4);
assert.equal(manual.followId, null);

// Match the aerodynamic change to the chest movement across the grip
// transition. The lever remains released while the rider settles back.
for (const bank of [-0.48, 0, 0.48]) {
  for (const posture of [0, 0.2, 0.4, 0.65, 1]) {
    const rider = { ...probe, posture, bank, steerLoad: 0, brakeLoad: 0 };
    const base = dragArea(rider);
    brakePosture(rider, 4, 0.4);
    const { rise } = balance(rider, posture, 0, 1, 0);
    assert(Math.abs(dragArea(rider) - base - rise * 0.107 / 0.33) < 1e-12);
    if (posture === 1) assert(dragArea(rider) > base + 0.035);
    let prior = dragArea(rider);
    for (let j = 0; j < 180; j++) {
      brakePosture(rider, 0, 1 / 60);
      const next = dragArea(rider);
      assert(next <= prior && next >= base);
      prior = next;
    }
    assert.equal(prior, base);
  }
}

// One second of braking, then one second of coasting on the descent.
// Air resistance should settle independently of the hydraulic pressure.
const speeds = [];
for (const hz of [8, 30, 60, 144]) {
  const r = race();
  r.group.splice(1);
  Object.assign(r.p, { s: 16615, x: 0, v: 17, posture: 1 });
  r.tuck = r.direct = true;
  r.power = 0;
  r.brake = 1;
  for (let i = 0; i < hz; i++) r.tick(1 / hz);
  assert(Math.abs(dragArea(r.p) - 0.268) < 0.001);
  const speed = r.p.v;
  r.brake = 0;
  for (let i = 0; i < hz; i++) r.tick(1 / hz);
  assert.equal(r.vergeSide, 0);
  assert.equal(r.braking, 0);
  assert(r.p.v > speed);
  assert(dragArea(r.p) > 0.212 && dragArea(r.p) < 0.215);
  speeds.push(r.p.v);
}
assert(Math.max(...speeds) - Math.min(...speeds) < 0.005);
