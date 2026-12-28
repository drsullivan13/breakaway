import assert from "node:assert/strict";
import { fetchAsset } from "./assets.mjs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");

// Without pending doses, each resource needs one check to advance uptake
// and at most one more for power. A coasting rider still consumes water.
for (const station of [0, 16600]) {
  const r = race();
  let reads = 0;
  for (const q of r.group) {
    q.s += station;
    const stores = q === r.p ? r : q.stores;
    if (q !== r.p) stores.check = 10;
    for (const key of ["pendingWater", "pendingFood"]) {
      Object.defineProperty(stores, key, {
        get() {
          reads++;
          return 0;
        },
      });
    }
  }
  r.tick(1 / 60);
  console.log({ station, reads });
  assert(reads <= 4 * r.group.length);
}

// At the exact threshold the restriction starts on the following tick.
// Check the same accounting for the player and all computer riders.
for (const water of [1 / 6, 1 / 6 - 2 ** -55]) {
  const r = race();
  for (const q of r.group) (q === r.p ? r : q.stores).water = water;
  r.tick(0.1);
  for (const q of r.group) {
    const stats = q === r.p ? r.stats : q.stores;
    assert.equal(stats.limited, water < 1 / 6 && q.watts > 0 ? 0.1 : 0);
  }
}
