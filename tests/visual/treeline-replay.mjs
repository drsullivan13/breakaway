import { race, recordReplay } from "../helpers/replay.mjs";
const r = race();
const climb = process.argv.includes("--climb");
for (const rider of r.group) {
  rider.s =
    (climb ? 61000 : 3427) + (rider.id < 4 ? rider.id * 4 : -rider.id * 3);
  rider.v = climb ? 5.1 : 8.5;
}
r.time = climb ? 8450 : 425;
r.power = 550;

const dir = climb ? "../scratch/climb-frames" : "../scratch/trees-frames";
await recordReplay({
  dir,
  shots: [
    {
      saved: r.checkpoint(),
      camera: climb ? "shoulder" : "chase",
      power: climb ? { 0: 295, 9: 530, 46: 295 } : undefined,
    },
  ],
  fps: 15,
  frames: 60,
  mode: "performance",
  steps: 2,
  filter: "scale=896:560:flags=lanczos",
  output: climb ? "../Breakaway-climbing.mp4" : "../Breakaway-trees.mp4",
});
