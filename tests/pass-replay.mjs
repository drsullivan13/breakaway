import { race, recordReplay } from "./replay.mjs";
import { scenario } from "./pass-scenario.mjs";

const stills = process.env.STILLS === "1";
const dir = stills ? "../scratch/glances" : "../scratch/passing";
await recordReplay({
  dir,
  shots: [{ saved: scenario(race).checkpoint(), camera: "chase" }],
  fps: 20,
  frames: 100,
  stills: stills ? [0, 6, 54, 81] : undefined,
  output: "../Breakaway-pass.mp4",
});
