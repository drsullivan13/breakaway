import { race, recordReplay } from "../helpers/replay.mjs";
const r = race();
for (const rider of r.group) rider.s += 3420;
r.bottles = 0;
r.action("KeyB");
for (let i = 0; i < 130; i++) r.tick(0.05);

const dir = "../scratch/transfer-frames";
await recordReplay({
  dir,
  shots: [{ saved: r.checkpoint(), camera: "chase", deliveries: 1 }],
  fps: 20,
  frames: 80,
  output: "../Breakaway-handoff.mp4",
});
