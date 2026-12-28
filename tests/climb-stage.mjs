import { fetchAsset } from "./assets.mjs";
import fs from "node:fs";
global.fetch = fetchAsset;
const { race } = await import("../race.js");
const r = race(
    process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2])) : undefined,
  ),
  ids = r.group.slice().sort((a, b) => a.id - b.id);
let last = null,
  starts = 0,
  completed = 0;
const leaders = new Map(
  ids.filter((q) => q.id % 8 === 0).map((q) => [q.team, q]),
);
let next = 48000,
  pulls = new Set(),
  attacks = new Set(),
  led = 0;
for (let i = 0; i < 120000 && !r.group[0].finish; i++) {
  if (r.water < 0.5) r.action("KeyD");
  if (r.food < 0.5) r.action("KeyF");
  if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
  r.tick(0.125);
  if (last !== r.climbTurn) {
    if (r.climbTurn) {
      starts++;
      console.log(
        "start",
        r.climbTurn.captain,
        Math.round(ids[r.climbTurn.captain].s),
      );
    }
    if (last) {
      console.log(
        "end",
        last.captain,
        Math.round(ids[last.captain].s),
        last.exit,
        last.launched,
      );
      if (last.launched) completed++;
    }
    last = r.climbTurn;
  }
  if (r.group[0].s < next && r.group[0].s < 48000) continue;
  if (r.group[0].s >= next) {
    let allies = 0;
    for (const q of ids)
      if (
        q.team &&
        q.id % 8 &&
        leaders.get(q.team).s > r.group[0].s - 150 &&
        Math.abs(q.s - leaders.get(q.team).s) < 16
      )
        allies++;
    console.log(
      next,
      "near",
      allies,
      "top",
      r.group
        .slice(0, 8)
        .map(
          (q) =>
            q.id +
            (q.pulling ? "p" : "") +
            (q.attacking ? "a" : "") +
            "-" +
            Math.round(r.group[0].s - q.s),
        )
        .join(" "),
    );
    next += 1000;
  }
  if (r.group[0].pulling) led += 0.125;
  for (const q of ids) {
    if (q.pulling) pulls.add(q.id);
    if (q.attacking) attacks.add(q.id);
  }
}
console.log({
  starts,
  completed,
  led,
  pulls: pulls.size,
  attacks: [...attacks],
});
