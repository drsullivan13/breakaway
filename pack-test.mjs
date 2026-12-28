import fs from "node:fs";
global.fetch = async (path) => new Response(fs.readFileSync(path));
const { race } = await import("./race.js");
const r = race();
let next = 1000,
  ticks = 0,
  company = 0,
  neighbors = 0,
  sheltered = 0,
  bridges = 0;
for (let i = 0; i < 120000 && !r.p.finish; i++) {
  if (r.water < 0.5) r.action("KeyD");
  if (r.food < 0.5) r.action("KeyF");
  if (!r.bottles && i % 500 === 0 && !r.msg) r.action("KeyB");
  if (process.argv.includes("--wheel") && i % 40 === 0 && r.followId === null)
    r.action("KeyW");
  r.tick(0.125);
  if (i % 8) continue;
  const field = r.group.filter((q) => !q.finish);
  let n = 0,
    groups = 0,
    size = 0,
    largest = 0;
  for (let j = 0; j < field.length; j++) {
    const q = field[j];
    if (j === 0 || field[j - 1].s - q.s > 10) {
      groups++;
      size = 0;
    }
    largest = Math.max(largest, ++size);
    if (q.s > r.p.s && q.s - r.p.s < 30) n++;
    if (q.bridging) bridges++;
  }
  ticks++;
  company += Number(n > 0);
  neighbors += n;
  sheltered += Number(r.p.draft > 0.1);
  if (r.p.s >= next) {
    console.log(
      next / 1000,
      r.rank,
      n,
      groups,
      largest,
      Math.round(field[0].s - field.at(-1).s),
    );
    next += 2000;
  }
}
console.log({
  time: r.time,
  company: company / ticks,
  neighbors: neighbors / ticks,
  sheltered: sheltered / ticks,
  bridges,
});
