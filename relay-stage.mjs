import fs from "node:fs";
import assert from "node:assert/strict";
global.fetch = async (f) => new Response(fs.readFileSync(f));
const { race } = await import("./race.js");
const r = race();
let prev = null,
  turns = 0,
  complete = 0,
  active = 0;
for (let i = 0; i < 160000; i++) {
  if (!r.p.finish) {
    if (r.water < 0.5) r.action("KeyD");
    if (r.food < 0.5) r.action("KeyF");
    if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
  }
  r.tick(0.125, true);
  const row = r.relay;
  if (row) {
    active += 0.125;
    if (row.off >= 0 && prev !== row.off) {
      turns++;
      console.log(
        "turn",
        r.time,
        r.group.find((q) => q.id === row.off).s | 0,
        row.line.join(","),
      );
    }
    if (row.off < 0 && prev >= 0 && prev !== null) complete++;
  }
  prev = row?.off ?? null;
  if (i % 5000 === 0)
    console.log("km", r.group[0].s / 1000, active, turns, complete);
  if (r.group.every((q) => q.finish)) break;
}
console.log({ active, turns, complete, finish: r.time, player: r.p.finish });
assert(r.group.every((q) => q.finish));
