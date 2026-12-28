import assert from "node:assert/strict";
import { clearExit, helperSide, raceNotice } from "../team-support.js";
import { nutritionCue } from "../nutrition.js";
import { fetchAsset } from "./assets.mjs";

global.fetch = fetchAsset;
const { race } = await import("../race.js");

// Compare both lane costs against a full-field scan, including overtakes,
// roadside limits, finished riders and a tie with no preferred side.
function reference(group, player, helper, previous, bound) {
  function cost(side) {
    const x = player.x + side * 0.91;
    let score = Math.abs(helper.x - x) + (side === previous ? 0 : 0.8);
    if (Math.abs(x) > bound + 0.15) score += 30;
    for (const q of group)
      if (
        q !== player &&
        q !== helper &&
        !q.finish &&
        Math.abs(q.s - player.s) <= 3.2 &&
        Math.abs(q.x - x) < 0.69
      )
        score += 6;
    return score;
  }
  return cost(-1) <= cost(1) ? -1 : 1;
}
let reads = 0;
const group = Array.from({ length: 176 }, (_, id) => ({
  get previous() {
    reads++;
    return 500 - id;
  },
  s: 500 - id + ((id * 17) % 31) / 10,
  finish: id < 3,
  x: (((id * 7) % 23) - 11) * 0.19,
}));
for (const player of group) {
  const helper = group[90] === player ? group[89] : group[90];
  for (const previous of [-1, 0, 1]) {
    reads = 0;
    assert.equal(
      helperSide(group, player, helper, previous, 2, 3),
      reference(group, player, helper, previous, 2),
    );
    assert(reads < 24, "Only search the local field");
  }
}

// Compare the combined search with a separate full scan for each lane.
function blocked(field, q, captain, lane, climb) {
  if (lane === null) return true;
  const lo = Math.min(q.x, lane) - 0.72,
    hi = Math.max(q.x, lane) + 0.72;
  return field.some((other) => {
    if (other === q || other === captain || other.finish) return false;
    const d = other.s - q.s;
    if (climb)
      return (
        other.x >= lo &&
        other.x <= hi &&
        d < 3.1 &&
        d > -3.8 - Math.max(0, other.v - q.v) * 1.5
      );
    const future = d + 1.7 * (other.v - q.v);
    return (
      other.x > lo &&
      other.x < hi &&
      Math.min(d, future) < 2.6 &&
      Math.max(d, future) > -3.2
    );
  });
}
const field = Array.from({ length: 176 }, (_, i) => ({
  s: 1000 - 2 * i,
  previous: 1000 - 2 * i,
  x: (((i * 37) % 29) - 14) * 0.18,
  v: (i * 17) % 23,
  finish: i < 3,
}));
let probes = 0;
const observed = new Proxy(field, {
  get(target, key) {
    if (typeof key === "string" && /^\d+$/.test(key)) probes++;
    return target[key];
  },
});
let worst = 0;
for (const climb of [false, true]) {
  for (let i = 3; i < field.length - 1; i++) {
    const q = field[i],
      captain = field[i + 1];
    for (const [first, second] of [
      [1, -1],
      [-1, 1],
      [null, 0],
      [0, null],
    ]) {
      const expected =
        [first, second].find(
          (lane) => !blocked(field, q, captain, lane, climb),
        ) ?? null;
      probes = 0;
      assert.equal(
        clearExit(observed, q, captain, 22, first, second, climb),
        expected,
      );
      worst = Math.max(worst, probes);
    }
  }
}
assert(worst < 36);
console.log("Maximum field entries read for both exit lanes", worst);

const centre = { s: 10, x: 0 };
assert.equal(helperSide([], centre, centre, 0, 2), -1);
const overtaking = { previous: 5, s: 7, x: -0.91 };
assert.equal(helperSide([overtaking], centre, centre, 0, 2, 2), 1);

const r = race();
const helper = r.teammates[0];
for (const q of r.group) q.s = 1000 - q.id * 3;
Object.assign(r.p, { s: 3420, x: 0, v: 6 });
Object.assign(helper, { s: 3423, x: 0, v: 6 });
r.water = 0.2;
r.action("KeyR", helper.id);
const notice = () => {
  const team = r.support();
  return raceNotice(r, team, nutritionCue(r, team));
};
assert.equal(notice(), "Teammate moving ahead");
for (let i = 0; i < 42; i++) r.tick(0.1);
assert.equal(r.support().job, "pace");
assert.equal(notice(), "Drink now");
r.water = 1;
r.food = 0.22;
assert.equal(notice(), "Eat a gel");
r.gels = 0;
assert.equal(notice(), "Fuel · request supplies");
r.action("KeyB", helper.id);
Object.assign(helper, { s: r.p.s, x: r.p.x + 0.91, v: r.p.v });
r.tick(0.1);
assert.match(notice(), /^Handing over/);
r.brake = 1;
r.tick(0.05);
assert.equal(notice(), "Supply · release brake");
r.brake = 0;
r.lineTarget = 0;
assert.equal(notice(), "Supply · release steering");
console.log(
  "Lane choices, bounded reads, nutrition priority and handoff interruptions passed",
);
