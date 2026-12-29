// CPU time for pose solving and filling the detailed leg and arm buffers.
// No scene, road, GPU submission or simulation ticks are timed here.
import { Matrix4, Vector3 } from "three";
import { balance, grip } from "../../src/render/riders/cycling-motion.js";
import { bendElbow } from "../../src/render/riders/rider-motion.js";
import { armSurface } from "../../src/render/riders/rider-arm.js";
import * as current from "../../src/render/riders/rider-leg.js";
import assert from "node:assert/strict";
const version = process.argv[2] ? await import(process.argv[2]) : current;
const joint = new Vector3(),
  elbow = new Vector3(),
  hand = new Vector3(),
  frame = new Matrix4();
const buffer = version.legBuffer?.();
const riders = Array.from({ length: 64 }, (_, id) => ({
  id,
  phase: 2 * id,
  drive: 1,
  v: 6,
  stand: id % 3 === 0 ? 1 : 0,
  watts: id % 3 === 0 ? 520 : 310,
  rpm: 70 + ((id * 7) % 26),
}));
const cpu = process.threadCpuUsage ?? process.cpuUsage;
for (const low of [true, false]) {
  const legs = version.legSurface(low),
    arms = armSurface(low, 2 * (1 + legs.rivals));
  function sample(i) {
    arms.reset();
    legs.reset();
    let sum = 0;
    for (const r of riders) {
      r.phase += (Math.PI * r.rpm) / 1800;
      const b = balance(r, 0, 0, 1, i / 60);
      for (let side = -1; side <= 1; side += 2) {
        const leg = version.pedalStroke(
          r.phase,
          side,
          b.lift,
          b.shift,
          b.sway,
          b.kneeOpen,
          b,
          buffer,
        );
        joint.set(
          b.sx + side * 0.175 * b.rightX,
          b.sy + side * 0.175 * b.rightY,
          b.sz + side * 0.175 * b.rightZ,
        );
        grip(hand, side, 0);
        bendElbow(joint, hand, side, elbow);
        sum += elbow.x + leg.knee.y;
        if (r.id <= legs.rivals) {
          arms.add(frame, joint, elbow, hand, 0xc38359, 1);
          legs.add(frame, leg, side, 0xc38359, 0xffcc00);
        }
      }
    }
    arms.finish();
    legs.finish();
    return sum;
  }
  let checksum = 0;
  for (let i = 0; i < 150; i++) checksum += sample(i);
  const times = [];
  for (let k = 0; k < 15; k++) {
    const start = cpu();
    for (let i = 0; i < 100; i++) checksum += sample(150 + 100 * k + i);
    const { user, system } = cpu(start);
    times.push((user + system) / 100000);
  }
  times.sort((a, b) => a - b);
  assert(Number.isFinite(checksum));
  console.log({
    low,
    riders: riders.length,
    detailed: legs.rivals + 1,
    medianMs: times[7],
    minMs: times[0],
    maxMs: times.at(-1),
    checksum,
  });
}
