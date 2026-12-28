// Count calls at the Wasm boundary without adding instrumentation to the game.
import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
import { windLine } from "./wind-scenario.mjs";

global.fetch = fetchAsset;
const instantiate = WebAssembly.instantiate;
let scores = 0,
  calls = 0;
WebAssembly.instantiate = async (bytes) => {
  const { instance } = await instantiate(bytes);
  const physics = instance.exports;
  return {
    instance: {
      exports: {
        ...physics,
        wake(gap, slope) {
          calls++;
          // The fixture spaces actual wheels 2.85 m apart. Only the
          // following-distance calculation samples exactly 2.7 m.
          if (gap === 2.7) scores++;
          return physics.wake(gap, slope);
        },
      },
    },
  };
};
const { race, airflow } = await import("../race.js").finally(() => {
  WebAssembly.instantiate = instantiate;
});
for (const wind of [-1, 0, 1]) {
  const r = windLine(race, wind, 14400, 8);
  scores = 0;
  assert(r.draftGuide(airflow(r.p.s, r.p.v, wind)));
  assert.equal(scores, wind ? 1 : 0);
  scores = 0;
  r.tick(0.05);
  assert.equal(scores, wind ? 8 : 0);
}
console.log(
  "One following-distance offset per scan in crosswinds, zero in calm air.",
);

if (process.argv.includes("--bench")) {
  calls = 0;
  for (const metres of [0, 16600, 52100]) {
    const r = race();
    r.wind = 1;
    for (const q of r.group) q.s += metres;
    const start = calls;
    for (let i = 0; i < 500; i++) r.tick(0.1);
    console.log({ metres, wakeCalls: calls - start });
  }
  console.log({ totalWakeCalls: calls });
}
