import assert from "node:assert/strict";
import { Matrix4, Vector3 } from "three";
import { balance } from "../cycling-motion.js";
import { legBuffer, legSurface, pedalStroke } from "../render/riders/rider-leg.js";
const frame = new Matrix4(),
  tmp = legBuffer();
const a = new Vector3(),
  b = new Vector3(),
  c = new Vector3(),
  normal = new Vector3();
for (const low of [true, false]) {
  const legs = legSurface(low),
    g = legs.mesh.geometry;
  const { position: p, normal: n } = g.attributes;
  let worst = 0,
    peak = 0,
    triangles = 0,
    quadAt = 0,
    calfAt = 0,
    quadPeak = 0,
    calfPeak = 0;
  for (const stand of [0, 0.5, 1]) {
    for (let i = 0; i < 360; i++) {
      const phase = (i * Math.PI) / 180;
      const rider = {
        id: 0,
        v: 5,
        phase,
        stand,
        drive: 1,
        watts: 640,
        rpm: 84,
      };
      const body = balance(rider, 0, 0, 1, 0);
      for (const side of [-1, 1]) {
        const args = [
          phase,
          side,
          body.lift,
          body.shift,
          body.sway,
          body.kneeOpen,
          body,
        ];
        const leg = pedalStroke(...args, tmp);
        assert.equal(leg, tmp);
        assert.deepEqual(leg, pedalStroke(...args));
        if (side === -1) {
          if (leg.quad > quadPeak) {
            quadPeak = leg.quad;
            quadAt = i;
          }
          if (leg.calf > calfPeak) {
            calfPeak = leg.calf;
            calfAt = i;
          }
        }
        legs.reset();
        legs.add(frame, leg, side, 0xab7650, 0xffde10);
        legs.add(frame, { ...leg, quad: 0, calf: 0 }, side, 0xab7650, 0xffde10);
        legs.finish();
        const len = p.updateRanges[0].count / 6;
        for (let k = 0; k < len; k++) {
          const distance = a
            .fromBufferAttribute(p, k)
            .distanceTo(b.fromBufferAttribute(p, k + len));
          assert(Number.isFinite(distance));
          peak = Math.max(peak, distance);
          worst = Math.max(
            worst,
            Math.abs(normal.fromBufferAttribute(n, k).length() - 1),
          );
        }
        for (let k = 0; k < g.drawRange.count / 2; k += 3) {
          const index = g.index.array;
          a.fromBufferAttribute(p, index[k]);
          b.fromBufferAttribute(p, index[k + 1]).sub(a);
          c.fromBufferAttribute(p, index[k + 2]).sub(a);
          normal.fromBufferAttribute(n, index[k]);
          assert(
            b.cross(c).dot(normal) > 0,
            "inversion at " + [i, side, stand, k],
          );
          triangles++;
        }
      }
    }
  }
  console.log({ low, quadAt, calfAt, peak, worst, triangles });
  assert(quadAt === 60 && calfAt === 130);
  assert(peak > 0.003 && peak < 0.008);
  assert(worst < 0.005);
}
for (let i = 0; i < 360; i++) {
  const phase = (i * Math.PI) / 180;
  const body = balance(
    { phase, stand: 0, drive: 0, id: 0, v: 15, watts: 0 },
    0,
    0,
    1,
    0,
  );
  for (const side of [-1, 1]) {
    const leg = pedalStroke(
      phase,
      side,
      body.lift,
      body.shift,
      body.sway,
      0,
      body,
      tmp,
    );
    assert.equal(leg.quad + leg.calf, 0);
  }
}
