import { race, recordReplay } from "../helpers/replay.mjs";
function scenario(race) {
  const r = race();
  const group = [0, 10, 27, 40, 37, 59, 64, 102, 135, 153];
  for (const q of r.group) {
    const slot = group.indexOf(q.id);
    q.s =
      slot < 0
        ? 62000 - q.id * 2
        : 62718 + 3.55 * Math.floor(slot / 2) + 0.6 * (slot % 2);
    q.x = slot % 2 ? -1.14 : 0.26;
    q.v = 5.3;
  }
  r.power = 470;
  return r;
}

const dir = "../scratch/rider-shadows";
await recordReplay({
  dir,
  shots: [{ saved: scenario(race).checkpoint(), camera: "shoulder" }],
  fps: 24,
  frames: 96,
  mode: "performance",
  preload: true,
  steps: 2,
  viewport: { width: 1280, height: 722 },
  output: "../Breakaway-shadows.mp4",
});
