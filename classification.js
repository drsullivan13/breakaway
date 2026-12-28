import { teams, bib } from "./teams.js";

// Use the unrounded crossing time for place. An exact tie shares rank.
export function classify(group) {
  const riders = group
    .filter((q) => Number.isFinite(q.finish) && q.finish > 0)
    .map(({ id, team, finish }) => ({ id, team, finish, bib: bib(id) }))
    .sort((a, b) => a.finish - b.finish || a.bib - b.bib);
  let rank = 0;
  for (const [i, q] of riders.entries()) {
    if (!i || q.finish !== riders[i - 1].finish) rank = i + 1;
    q.rank = rank;
    q.gap = q.finish - riders[0].finish;
  }
  return riders;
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
export function runOut(r, update, budget = 45) {
  let cancelled = false,
    previous = 0;
  function batch() {
    if (cancelled) return;
    const end = performance.now() + budget;
    let complete;
    do {
      r.tick(0.1, true);
      complete = r.group.every((q) => q.finish);
    } while (!complete && performance.now() < end);
    const count = r.group.reduce((n, q) => n + Number(!!q.finish), 0);
    if (count !== previous) {
      previous = count;
      update(classify(r.group));
    }
    if (!complete) setTimeout(batch, 0);
  }
  setTimeout(batch, 0);
  return () => {
    cancelled = true;
  };
}
