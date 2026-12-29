import { teams, bib } from "./teams.js";

function byFinish(riders) {
  return riders
    .map(({ id, team, finish }) => ({ id, team, finish, bib: bib(id) }))
    .sort((a, b) => a.finish - b.finish || a.bib - b.bib);
}

// A fallback may replay crossings already received from a failed worker.
// Use the batch's offset to skip exactly those rows, even with tied times.
export function appendFinishers(rows, { start, finishers }) {
  for (let i = rows.length - start; i < finishers.length; i++) {
    const q = finishers[i];
    const previous = rows.at(-1);
    q.rank = previous?.finish === q.finish ? previous.rank : rows.length + 1;
    q.gap = q.finish - (rows[0]?.finish ?? q.finish);
    rows.push(q);
  }
}

export function classify(group) {
  const rows = [];
  const finished = group.filter(
    (q) => Number.isFinite(q.finish) && q.finish > 0,
  );
  appendFinishers(rows, { start: 0, finishers: byFinish(finished) });
  return rows;
}

export function finishTime(seconds, gap = false) {
  const ms = Math.round(1000 * seconds);
  const digits = (n) => String(n).padStart(2, "0");
  const h = Math.floor(ms / 3600000);
  const m = digits(Math.floor(ms / 60000) % 60),
    s = digits(Math.floor(ms / 1000) % 60);
  if (gap && seconds > 0 && !ms) return "+<0.001";
  return (
    (gap ? "+" : "") +
    (h || !gap ? digits(h) + ":" : "") +
    m +
    ":" +
    s +
    "." +
    String(ms % 1000).padStart(3, "0")
  );
}

export function classificationCSV(rows) {
  return (
    [
      "Place,Bib,Team,Time,Gap (seconds),Player",
      ...rows.map((q) =>
        [
          q.rank,
          q.bib,
          teams[q.team][0],
          finishTime(q.finish),
          q.gap.toFixed(3),
          q.id === 0 ? "Yes" : "No",
        ].join(","),
      ),
    ].join("\r\n") + "\r\n"
  );
}

// Run the same race in small batches. The last race frame and the player's
// effort summary remain untouched while the field finishes.
export function runOut(r, count, publish, budget = 45) {
  const crossings = [];
  let timer;
  function batch() {
    const end = performance.now() + budget;
    do {
      r.tick(0.1, true, crossings);
    } while (
      count + crossings.length < r.group.length &&
      performance.now() < end
    );
    if (crossings.length) {
      publish({ start: count, finishers: byFinish(crossings) });
      count += crossings.length;
      crossings.length = 0;
    }
    if (count < r.group.length) timer = setTimeout(batch, 0);
  }
  if (count < r.group.length) timer = setTimeout(batch, 0);
  return () => clearTimeout(timer);
}
