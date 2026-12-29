import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
global.fetch = fetchAsset;
const { race, angle, direction, rollBend } = await import("../race.js");
const { chaseHeading, riderHeading, chaseAim, chaseSteering } =
  await import("../tracking-camera.js");

// Engage Wheel mid-lane change, then take the bars back. Compare with
// the former immediate switch using the same simulation and camera arm.
for (const hz of [30, 60, 120, 144]) {
  let worst = 0, immediate = 0;
  const dt = 1 / hz;
  for (const s of [14400, 16680, 16735]) {
    for (const side of [-1, 1]) {
      const r = race(), q = r.group[8], p = r.p;
      r.direct = true;
      r.group.splice(0, 176, q, p);
      Object.assign(q, { s: s + 4, v: 10, x: 1.1 });
      Object.assign(p, { s, v: 10, x: 0, crossSpeed: side * 1.65 });
      const steering = chaseSteering();
      const follow = chaseHeading(), immediateFollow = chaseHeading();
      let previous, prior, offset;
      for (let i = 0; i <= hz * 0.6; i++) {
        if (i === 1) {
          r.action("KeyW");
          assert.equal(r.followId, q.id);
        }
        if (i === Math.round(0.3 * hz)) r.action("ArrowLeft");
        if (i) r.tick(dt);
        const direct = r.followId === null;
        const road = direction(p.s);
        const turn = steering(p, p.s, direct, dt);
        assert.equal(turn.heading, riderHeading(p));
        assert(Math.abs(turn.offset) <= 0.16);
        if (i) assert(Math.abs(turn.offset - offset) <= 1.1 * dt + 1e-10);
        offset = turn.offset;
        const raw = direct ? Math.max(-0.16, Math.min(0.16, turn.heading)) : 0;
        const bend = direct ? 0 : rollBend(p.s, p.x, p.v, p.id);
        const yaw = follow(road + offset, dt);
        const priorYaw = immediateFollow(road + raw, dt);
        const aim = yaw + chaseAim(turn.lean, p.bank, 2.45);
        const old = priorYaw + chaseAim(Math.atan(bend * p.v * p.v / 9.81), p.bank, 2.45);
        if (i) {
          worst = Math.max(worst, Math.abs(angle(aim - previous)));
          immediate = Math.max(immediate, Math.abs(angle(old - prior)));
        }
        previous = aim;
        prior = old;
      }
      assert.equal(steering(p, p.s, true, 0).lean, 0);
    }
  }
  assert(worst * hz < 2.6);
  assert(worst < immediate * 0.4);
  console.log(hz, "Hz peak degrees per frame", immediate * 180 / Math.PI, worst * 180 / Math.PI);
}

// An abrupt loss of lateral speed should leave the bike pointed
// straight immediately while the view returns behind it gradually.
for (const hz of [8, 24, 60, 144]) {
  const steer = chaseSteering();
  const p = { id: 0, x: 0, v: 8, crossSpeed: 2 };
  const initial = steer(p, 16735, true, 0);
  assert.equal(initial.offset, -0.16);
  p.crossSpeed = 0;
  for (let i = 1; i <= Math.ceil(0.16 * hz); i++) {
    const view = steer(p, 16735, true, 1 / hz);
    assert.equal(view, initial);
    assert(Math.abs(view.heading) === 0);
    assert(Math.abs(view.offset - Math.min(0, -0.16 + 1.1 * i / hz)) < 1e-12);
  }
  assert.equal(initial.offset, 0);
}

// On a constant-radius bend the camera should follow the same arc at
// every refresh rate, even across the +/- pi seam and a dropped frame.
const cadence = [[8], [24], [60], [144], [120, 8, 60, 30, 144]];
for (const sign of [-1, 1]) {
  const start = sign * (Math.PI - 0.12);
  const rate = sign * 0.36;
  const steadyLag = rate / (60 * Math.expm1(16 / 60));
  for (const rates of cadence) {
    const follow = chaseHeading();
    assert.equal(follow(start, 0), start);
    let time = 0;
    for (let i = 0; time < 2; i++) {
      const dt = 1 / rates[i % rates.length];
      time += dt;
      const target = angle(start + time * rate);
      const yaw = follow(target, dt);
      const expected = steadyLag * (1 - Math.exp(-time * rate / steadyLag));
      assert(Math.abs(angle(target - yaw) - expected) < 1e-12);
      assert.equal(follow(target, 0), yaw);
    }
  }
}

// Replay the Peyragudes road heading at 10 station metres per second.
// Sample at matching times to isolate camera lag from bike integration.
function roadTrace(hz) {
  const follow = chaseHeading(), samples = [];
  for (let i = 0; i <= hz * 15; i++) {
    const yaw = follow(direction(16660 + 10 * i / hz), 1 / hz);
    if (i % (hz / 8) === 0) samples.push(yaw);
  }
  return samples;
}
const reference = roadTrace(144);
for (const hz of [8, 16, 24, 48]) {
  const samples = roadTrace(hz);
  const sum = samples.reduce((total, yaw, i) =>
    total + angle(yaw - reference[i]) ** 2, 0);
  const rms = Math.sqrt(sum / samples.length) * 180 / Math.PI;
  console.log(hz, "Hz RMS heading difference in degrees", rms);
  assert(rms < 0.005);
}
