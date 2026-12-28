import { fetchAsset } from "./assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { radioPanel } from "../radio.js";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const {
  instance: {
    exports: { reserve },
  },
} = await WebAssembly.instantiate(fs.readFileSync("physics.wasm"));
for (const critical of [337, 370])
  for (const watts of [0, 200, 310, 337, 370, 600]) {
    const initial = 0.66;
    for (const seconds of [1, 60, 180, 1800]) {
      const expected =
        watts >= critical
          ? Math.max(0, initial - ((watts - critical) * seconds) / 24500)
          : 1 -
            (1 - initial) *
              Math.exp(-seconds / (120 + 24500 / (critical - watts)));
      assert(
        Math.abs(reserve(initial, watts, critical, seconds) - expected) < 1e-10,
      );
      if (seconds === 60)
        for (const hz of [8, 30, 60, 144]) {
          let energy = initial;
          for (let i = 0; i < hz * seconds; i++)
            energy = reserve(energy, watts, critical, 1 / hz);
          assert(Math.abs(energy - expected) < 1e-10);
        }
    }
  }
for (const recovery of [0, 200, 310]) {
  let level = 1;
  const attempts = [];
  for (let n = 0; n < 3; n++) {
    level = reserve(level, 600, 337, 20);
    attempts.push(level);
    level = reserve(level, recovery, 337, 60);
  }
  assert(attempts[0] > attempts[1] && attempts[1] > attempts[2]);
  console.log(
    recovery,
    attempts.map((x) => Math.round(x * 100)),
  );
}
const r = race();
for (const watts of [0, 200, 337, 420, 600, 720]) {
  Object.assign(r.p, { watts, reserve: 0.45 });
  const before = r.checkpoint();
  const report = r.reserveForecast();
  assert.equal(r.checkpoint(), before);
  assert(
    Math.abs(report.fraction - reserve(0.45, watts, 337, report.seconds)) <
      1e-10,
  );
  if (watts > 500) {
    assert(report.seconds < 60);
    assert.match(radioPanel(r), /Power fades/);
  } else {
    assert.equal(report.seconds, 60);
    assert.match(radioPanel(r), /in 1 min/);
  }
}
Object.assign(r.p, { watts: 720, reserve: 0.03 });
assert.match(radioPanel(r), /Power limited/);
console.log("Recovery, repeated attacks, and radio estimates passed");
