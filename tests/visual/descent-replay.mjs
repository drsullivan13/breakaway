import { race, recordReplay } from "../helpers/replay.mjs";
import { windLine } from "../helpers/wind-scenario.mjs";
import { descent, doubleFile } from "../helpers/descent-scenario.mjs";

const corner = process.argv.includes("--corner");
const braking = process.argv.includes("--brake");
const fps = braking ? 20 : corner ? 18 : 24;
const windy = process.argv.includes("--wind");
const hairpin = process.argv.includes("--hairpin");
const pack = hairpin || process.argv.includes("--pack");
const train = windy
  ? windLine(race, -1, 14400, 4)
  : pack
    ? doubleFile(race, 0, hairpin ? 25525 : 16617)
    : descent(race);
if (windy) train.action("KeyW");
else
  while (train.p.s < (braking ? 16640 : hairpin ? 25655 : 16705))
    train.tick(0.05);

const dir = braking
  ? "../scratch/braking"
  : corner
    ? "../scratch/corner"
    : windy
      ? "../scratch/echelon"
      : pack
        ? hairpin
          ? "../scratch/apex"
          : "../scratch/pack"
        : "../scratch/descent";
await recordReplay({
  dir,
  shots: [{ saved: train.checkpoint(), camera: braking ? "track" : "pack" }],
  fps: fps,
  frames: 6 * fps,
  mode: "performance",
  preload: true,
  steps: 2,
  viewport: braking
    ? { width: 768, height: 480 }
    : corner
      ? { width: 864, height: 540 }
      : { width: 1280, height: 722 },
  filter: "crop=trunc(iw/2)*2:trunc(ih/2)*2",
  output: braking
    ? "../Breakaway-braking.mp4"
    : corner
      ? "../Breakaway-corner.mp4"
      : windy
        ? "../Breakaway-crosswind.mp4"
        : pack
          ? hairpin
            ? "../Breakaway-apex.mp4"
            : "../Breakaway-pack.mp4"
          : "../Breakaway-descent.mp4",
});
