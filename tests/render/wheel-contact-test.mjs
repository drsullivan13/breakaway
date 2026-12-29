import { pavementVertex, scanOrigin } from "../../src/render/road/road-markings.js";
import { restoreFetch } from "../../tools/node-stage.mjs";
import assert from "node:assert/strict";
import { roadStrip, vergeHeight } from "../../src/stage/verge-height.js";
import { Object3D } from "three";
const { at, courseMetres, roadDistance, roadSlope, direction, shoulder } = await import("../../src/race.js");
restoreFetch();
const { pavementShift, pavementCentre } = await import("../../src/stage/road-layout.js");
const chunks = new Map();
for (let n = 0; n <= 406; n++) {
  const begin = n * 160 || -32,
    origin = scanOrigin(courseMetres(begin) / 5),
    points = [],
    place = [], uv = [];
  for (let s = begin; s <= Math.min(n * 160 + 160, 65068); s += 2) {
    const d = direction(s),
      extra = s - Math.min(65000, Math.max(0, s)),
      slope = roadSlope(s);
    for (const column of roadStrip) {
      const sign = Math.sign(column);
      const shift = pavementShift(s, sign);
      const x = sign * shoulder(s),
        dist = extra / Math.hypot(1, slope);
      pavementVertex(uv, place, x, shoulder(s), courseMetres(s) / 5, s, 0, origin);
      assert(Math.abs(5 * uv.at(-2) - x) < 1e-6);
      assert.equal(place.at(-4), sign ? 0 : shoulder(s));
      points.push(
        at(s, 0) + x * Math.cos(d) - dist * Math.sin(d) + (shift?.x ?? 0),
        at(s) + dist * slope,
        at(s, 1) - x * Math.sin(d) - dist * Math.cos(d) + (shift?.z ?? 0),
      );
    }
  }
  const roadY = vergeHeight(
    Float32Array.from(points), roadStrip.length, begin, Float32Array.from(uv),
  );
  chunks.set(n, { roadY });
}
// At the midpoint between two surveyed centres, the paint and the
// tyre's repair sample must agree even when the two lanes differ in length.
let lateral = 0, longitudinal = 0;
const contact = {};
for (let s = 0; s < 65000; s += 2) {
  const a = pavementCentre(s, {}), b = pavementCentre(s + 2, {});
  const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
  if (pavementShift(s, 0) || pavementShift(s + 2, 0)) {
    const middle = pavementCentre(s + 1, {});
    assert(Math.hypot(middle.x - x, middle.z - z) < 1e-8);
  }
  const metres = (roadDistance(s) + roadDistance(s + 2)) / 2;
  assert(Number.isFinite(chunks.get(Math.floor(s / 160)).roadY(s, x, z, contact)));
  assert(Math.abs(contact.station - (s + 1)) < 0.005);
  lateral = Math.max(lateral, Math.abs(contact.x));
  longitudinal = Math.max(longitudinal, Math.abs(contact.metres - metres));
}
console.log({ lateral, longitudinal });
assert(lateral < 0.004 && longitudinal < 0.005);

const bike = new Object3D();
const before = [],
  after = [];
let worst,
  missing = 0;
function heightAt(n, t, x, v) {
  return (
    chunks.get(n).roadY(t, x, v) ??
    chunks.get(n - 1)?.roadY(t, x, v) ??
    chunks.get(n + 1)?.roadY(t, x, v) ??
    chunks.get(n)?.roadY(t - 8, x, v) ??
    chunks.get(n)?.roadY(t + 8, x, v)
  );
}

function shadowGap(m, n, row, u, v) {
  const x = m[12] + u * m[0] + v * m[8];
  const z = m[14] + u * m[2] + v * m[10];
  const h = heightAt(n, row, x, z);
  assert(Number.isFinite(h));
  return m[13] + u * m[1] + v * m[9] - h;
}

function error(s) {
  const n = Math.max(0, Math.floor(s / 160)),
    t = Math.floor(s / 2) * 2;
  const a = bike.matrix.elements;
  let err = 0;
  for (const z of [0.51, -0.51]) {
    const x = a[12] + a[8] * z,
      y = a[13] + a[9] * z,
      v = a[14] + a[10] * z;
    const h = heightAt(n, t, x, v);
    if (h == null) {
      console.log("missing", s, x, v);
      missing++;
      return;
    }
    err = Math.max(err, Math.abs(h - y));
  }
  return err * 1000;
}
const fit = process.argv.includes("--baseline")
  ? null
  : (await import("../../src/render/bikes/wheel-contact.js")).fitWheels;
for (let i = 0; i <= 65000; i++) {
  const s = i === 65000 ? i : i + [0, 0.27, 0.54, 0.89][i % 4],
    d = direction(s);
  const centre = pavementCentre(s, {});
  for (const side of [-1, 0, 1]) {
    const x = side * Math.min(2.68, shoulder(s) - 0.61);
    bike.position.set(
      centre.x + x * Math.cos(d),
      at(s),
      centre.z - x * Math.sin(d),
    );
    bike.rotation.set(
      Math.atan(roadSlope(s)),
      d + 0.11 * Math.sin(0.45 * s + side),
      0,
      "YXZ",
    );
    bike.updateMatrix();
    const old = error(s);
    if (old == null) continue;
    if (!worst || old > worst.mm) worst = { s, x, mm: old };
    before.push(old);
    if (fit) {
      fit(bike, s, chunks);
      bike.updateMatrix();
      after.push(error(s) ?? old);
    }
  }
}
for (const a of [before, after])
  if (a.length) {
    a.sort((x, y) => x - y);
    console.log({
      count: a.length,
      median: a[Math.floor(a.length * 0.5)],
      p95: a[Math.floor(a.length * 0.95)],
      max: a.at(-1),
      over5mm: a.filter((d) => d > 5).length,
    });
  }
console.log({ missing, worst });

assert.equal(missing, 0);
assert.equal(before.length, 195003);
if (fit) {
  assert.equal(after.length, before.length);
  assert(after.at(-1) < 0.1);
  // Compare the visible interior of the decals with the rendered road.
  // Probe the inside and outside lines of every downhill hairpin.
  const { corners } = await import("../../src/ui/turn-guide.js");
  const { tyreShadow } = await import("../../src/render/bikes/wheel-contact.js");
  const { steeringRig } = await import("../../src/render/bikes/steering.js");
  const { carbonTyre } = await import("../../src/sim/bike-fit.js");
  const bars = steeringRig(), shadow = bike.matrix.clone(), previousShadow = bike.matrix.clone();
  const hits = { front: {}, rear: {} };
  let samplesTaken = 0, oldClips = 0, clips = 0, worstGap = 0, oldGap = 0;
  for (const bend of corners) {
    if (!bend.hairpin) continue;
    const turn = bend.side === "left" ? 1 : -1;
    bars.turn(turn * 0.15, Math.sin(turn * 0.45), Math.cos(0.45));
    const patch = bars.contact(Math.sin(turn * 0.45), Math.cos(0.45), carbonTyre);
    for (let s = bend.start; s < bend.end; s += 0.5) {
      const d = direction(s), row = 2 * Math.floor(s / 2), n = Math.floor(s / 160);
      for (const side of [-1, 1]) {
        const lane = side * (shoulder(s) - 0.82);
        const centre = pavementCentre(s, {});
        bike.position.set(centre.x + lane * Math.cos(d), at(s), centre.z - lane * Math.sin(d));
        bike.rotation.set(Math.atan(roadSlope(s)), d + 0.09 * turn, 0, "YXZ");
        fit(bike, s, chunks, hits);
        bike.updateMatrix();
        for (const front of [true, false]) {
          const hit = front ? hits.front : hits.rear;
          const x = front ? patch.x : patch.rearX, z = front ? patch.z : patch.rearZ;
          const yaw = front ? patch.yaw : 0, hub = front ? -0.51 : 0.51;
          const m = tyreShadow(shadow, bike.matrix, x, z, yaw, hub, hit).elements;
          const prev = tyreShadow(previousShadow, bike.matrix, x, z, yaw, hub).elements;
          for (const [u, v] of [[0,0], [-0.6,0], [0.6,0], [0,-0.6], [0,0.6]]) {
            const y = shadowGap(m, n, row, u, v);
            const old = shadowGap(prev, n, row, u, v);
            worstGap = Math.max(worstGap, Math.abs(y - 0.005));
            oldGap = Math.max(oldGap, Math.abs(old - 0.005));
            if (y <= 0) clips++;
            if (old <= 0) oldClips++;
            samplesTaken++;
          }
        }
      }
    }
  }
  console.log({ samplesTaken, oldClips, clips, oldGap, worstGap });
  assert(samplesTaken > 35000 && clips < oldClips / 4);
  assert(worstGap < 0.018 && worstGap < oldGap);
  // When the rider is outside streamed geometry the centreline transform
  // remains usable, including for a helper arriving from behind.
  const previous = bike.matrix.clone();
  fit(bike, 64000, new Map());
  bike.updateMatrix();
  assert(bike.matrix.equals(previous));

  // Both tyres and every pitch iteration use the same streamed section.
  // A steep plane takes two iterations but should update Three only once.
  let reads = 0, samples = 0, writes = 0;
  const probe = new Object3D();
  probe.rotation._onChange(() => writes++);
  const plane = {
    roadY(row, x, z) {
      samples++;
      return 10 - 0.16 * z;
    },
  };
  fit(probe, 320, {
    get(section) {
      assert.equal(section, 2);
      reads++;
      return plane;
    },
  });
  assert.equal(reads, 1);
  assert.equal(samples, 4);
  assert.equal(writes, 1);
  assert(Math.abs(probe.rotation.x - Math.atan(0.16)) < 1e-12);

  const { spray } = await import("../../src/render/effects.js");
  let points;
  const mist = spray({
    add: (m) => {
      points = m;
    },
  });
  // Rear patch is 51 cm behind the fitted origin on a pitched bike.
  const dy = -0.15, dz = Math.sqrt(1 - dy * dy);
  const frame = bike.matrix.makeRotationX(Math.asin(-dy));
  frame.setPosition(35, 1.75 - 0.51 * dy, 10 - 0.51 * dz);
  const player = { id: 0, v: 9, s: 57070 };
  const state = { weather: 1, p: player, time: 0, rear: false };
  const pos = points.geometry.attributes.position;
  function draw(...riders) {
    pos.clearUpdateRanges();
    mist.reset(state);
    for (const q of riders) mist.add(q, frame);
    mist.finish();
    const count = points.geometry.drawRange.count;
    assert.equal(points.visible, count > 0);
    assert.deepEqual(pos.updateRanges, count ? [{ start: 0, count: count * 3 }] : []);
    return count;
  }
  assert.equal(draw(player), 90);
  assert(Math.abs(pos.getX(0) - 35) < 1e-5);
  assert(Math.abs(pos.getY(0) - (1.75 + 0.04 * dy)) < 1e-5);
  assert(Math.abs(pos.getZ(0) - (10 + 0.04 * dz)) < 1e-5);
  const ahead = { id: 1, s: player.s + 8, v: 12 };
  const behind = { id: 2, s: player.s - 8, v: 5 };
  assert.equal(draw(player, ahead, behind), 90 + 25);
  state.weather = 2;
  state.rear = true;
  assert.equal(draw(player, ahead, behind), 90 + 13);
  assert.equal(points.material.size, 0.038);
  assert.equal(draw({ ...behind, finish: 4 }, { ...player, v: 1 }, ahead), 0);
  assert.equal(draw({ ...behind, s: player.s - 18.01 }), 0);
  const pack = Array.from({ length: 60 }, (_, i) => ({ ...behind, id: i + 1 }));
  assert.equal(draw(player, ...pack), pos.count);
  assert.equal(draw(player), 90);
  state.weather = 0;
  const version = pos.version;
  assert.equal(draw(), 0);
  assert.equal(pos.version, version);
  // A droplet launched at time zero must travel independently of the
  // wheel, even after a change in heading, speed and render order.
  const strength = points.geometry.attributes.sprayStrength;
  assert.equal(strength.array.byteLength, pos.count);
  const patch = { rearX: -0.012, rearZ: 0.512 };
  state.weather = 1;
  state.rear = false;
  const drop = (time, reorder = false) => {
    state.time = time;
    strength.clearUpdateRanges();
    mist.reset(state);
    if (reorder) mist.add(ahead, frame);
    mist.add(player, frame, patch);
    mist.finish();
    const i = reorder ? 25 : 0;
    assert.deepEqual(strength.updateRanges, [
      { start: 0, count: points.geometry.drawRange.count },
    ]);
    return [pos.getX(i), pos.getY(i), pos.getZ(i), strength.array[i]];
  };
  frame.identity().setPosition(10, 2, 5);
  const first = drop(0);
  assert(Math.abs(first[0] - 9.988) < 1e-5);
  assert(Math.abs(first[2] - 5.552) < 1e-5);
  const mid = drop(0.1);
  frame.makeRotationY(0.6).setPosition(10.3, 2, 3);
  player.v = 12;
  const last = drop(0.2, true);
  for (const axis of [0, 1, 2]) {
    const second = last[axis] - 2 * mid[axis] + first[axis];
    assert(Math.abs(second + (axis === 1 ? 0.0981 : 0)) < 1e-5);
  }
  assert(first[3] > mid[3] && mid[3] > last[3]);
  assert.deepEqual(drop(0.2), last);
  frame.identity().setPosition(20, 2, 5);
  assert(Math.abs(drop(0)[0] - 19.988) < 1e-5);
  frame.setPosition(22, 2, 5);
  assert(Math.abs(drop(2)[0] - 21.988) < 1e-5);
  state.weather = 2;
  frame.setPosition(24, 2, 5);
  assert(Math.abs(drop(2)[0] - 23.988) < 1e-5);
  console.log(
    "Off-course fallback, rear tyre spray and weather changes passed",
  );
}

const { clearRock } = await import("../../src/render/terrain/hillside.js");
let clear = 0,
  rejected = 0;
for (let s = 0; s <= 65000; s += 2) {
  const d = direction(s),
    c = Math.cos(d),
    sn = Math.sin(d);
  for (const side of [-1, 1]) {
    bike.rotation.set(0.17, d, 0.11, "XYZ");
    bike.scale.set(0.55, 0.5, 0.71);
    function accepted(offset) {
      const x = side * (shoulder(s) + offset);
      bike.position.set(at(s, 0) + x * c, at(s), at(s, 1) - x * sn);
      bike.updateMatrix();
      return clearRock(bike.matrix);
    }
    assert(!accepted(0.24));
    if (accepted(1.6)) clear++;
    else rejected++;
  }
}
assert(clear > 60000 && rejected > 0);
console.log({ clear, rejected });
