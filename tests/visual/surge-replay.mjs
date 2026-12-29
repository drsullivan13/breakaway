import { race, recordReplay } from "../helpers/replay.mjs";
const r = race();
for (const rider of r.group) {
  rider.s = 14820 - rider.id * 4;
  rider.v = 5.6;
}
r.p.x = -0.55;
const rival = r.group.find((q) => q.id === 12);
rival.x = 0.68;
rival.s = 14822.1;
rival.v = 5;
r.time = 2800;
r.power = 320;

const dir = "../scratch/surge-frames";
await recordReplay({
  dir,
  shots: [{ saved: r.checkpoint(), camera: "shoulder", power: { 8: 640 } }],
  fps: 18,
  frames: 54,
  viewport: { width: 832, height: 520 },
  steps: 2,
  audio: [
    "-i",
    "cheers.mp3",
    "-af",
    "volume=1.2,afade=t=out:st=2.7:d=0.3",
    "-t",
    "3",
  ],
  output: "../Breakaway-surge.mp4",
});
