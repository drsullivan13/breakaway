import { race, recordReplay } from "../helpers/replay.mjs";
import { descentPractice } from "../../src/practice/descent-practice.js";
import { hairpinBrake, hairpinKeys } from "../helpers/descent-scenario.mjs";

const r = descentPractice(race());
const start = 108;
for (let i = 0; i < start; i++) {
  r.brake = hairpinBrake[i] ?? r.brake;
  r.steer = hairpinKeys[i] ?? r.steer;
  for (let j = 0; j < 2; j++) r.tick(1 / 48);
}
function remaining(inputs, initial) {
  const changes = { 0: initial };
  for (const [frame, value] of Object.entries(inputs))
    if (frame >= start) changes[frame - start] = value;
  return changes;
}
const steering = remaining(hairpinKeys, r.steer);
const braking = remaining(hairpinBrake, r.brake);

await recordReplay({
  shots: [{ saved: r.checkpoint(), camera: "chase", steering, braking }],
  dir: "../scratch/verified-steer",
  viewport: { width: 1024, height: 576 },
  mode: "performance",
  fps: 24,
  frames: 216,
  steps: 2,
  preload: true,
  filter: "pad=ceil(iw/2)*2:ceil(ih/2)*2",
  output: "../Breakaway-Steer-Peyragudes.mp4",
});
