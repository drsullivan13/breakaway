import { race, recordReplay } from "../helpers/replay.mjs";
import assert from "node:assert/strict";
const sim = race(),
  shots = [];
const dir = "../scratch/replay";

for (let i = 0; i < 120000 && shots.length < 2; i++) {
  if (sim.water < 0.5) sim.action("KeyD");
  if (sim.food < 0.5) sim.action("KeyF");
  if (!sim.bottles && i % 500 === 0 && !sim.msg) sim.action("KeyB");
  if (i % 40 === 0 && sim.followId === null) sim.action("KeyW");
  sim.tick(0.125);
  if (sim.p.s >= [7000, 61000][shots.length]) {
    console.log("Snapshot", sim.p.s, sim.rank);
    shots.push(sim.checkpoint());
  }
}
assert.equal(shots.length, 2);
await recordReplay({
  dir,
  shots: [
    { saved: shots[0], camera: "shoulder" },
    { saved: shots[1], camera: "chase", releaseWheel: 27, power: { 27: 520 } },
  ],
  fps: 25,
  frames: 100,
  warmup: false,
  viewport: { width: 1024, height: 640 },
  output: "../Breakaway-riders.mp4",
});
