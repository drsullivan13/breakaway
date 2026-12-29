import { race, recordReplay } from "../helpers/replay.mjs";
const r = race();
for (const rider of r.group) {
  rider.s = 64978 - rider.id * 4;
  rider.v = 5.6;
}
r.time = 9100;
r.power = 550;

const dir = "../scratch/summit-frames";
await recordReplay({
  dir,
  shots: [{ saved: r.checkpoint(), camera: "chase" }],
  fps: 15,
  frames: 56,
  steps: 2,
  audio: [
    "-i",
    "cheers.mp3",
    "-af",
    "volume=1.2,afade=t=out:st=3.4:d=0.3",
    "-t",
    "3.733",
  ],
  output: "../Breakaway-summit.mp4",
});
