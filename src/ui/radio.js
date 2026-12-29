import { draftPercent } from "../sim/drafting.js";
import { bib } from "../sim/teams.js";
import { nutritionPanel } from "../sim/nutrition.js";
import { gears } from "../sim/gearing.js";
// Use the same 13 m limit as the shelter model. A string of close wheels
// belongs together even if its front and tail are far apart.
export function raceGroups(r) {
  const active = r.group.filter((q) => !q.finish).sort((a, b) => b.s - a.s);
  const groups = [];
  let own = -1;
  for (const q of active) {
    let row = groups.at(-1);
    if (!row || r.gapMetres(row.tail, q) >= 13) {
      row = { front: q, tail: q, count: 0, allies: 0 };
      groups.push(row);
    }
    row.tail = q;
    row.count++;
    if (q === r.p) own = groups.length - 1;
    else if (!q.team) row.allies++;
  }
  return { groups, own, finished: r.group.length - active.length };
}
const distance = (n) =>
  n < 1000 ? Math.round(n) + " m" : (n / 1000).toFixed(1) + " km";
function groupRows(r) {
  const { groups, own, finished } = raceGroups(r);
  if (own < 0) return "";
  const current = groups[own];
  let rows = "";
  for (
    let i = Math.max(0, own - 1);
    i <= Math.min(own + 1, groups.length - 1);
    i++
  ) {
    const g = groups[i],
      us = i === own,
      ahead = i < own;
    const title = us
      ? g.count === 1
        ? "You · solo"
        : "Your group"
      : g.count === 1
        ? "Solo #" + bib(g.front.id)
        : i === 0 && !finished
          ? "Lead group"
          : ahead
            ? "Next group"
            : "Behind";
    const gap = us
      ? g.allies
        ? g.allies + (g.allies === 1 ? " teammate" : " teammates")
        : "No teammates"
      : distance(
          ahead ? r.gapMetres(g.tail, current.front) : r.gapMetres(current.tail, g.front),
        ) + (ahead ? " ahead" : " back");
    rows +=
      '<div class="split' +
      (us ? " ours" : "") +
      '"><b>' +
      title +
      "</b><span>" +
      g.count +
      (g.count === 1 ? " rider" : " riders") +
      "</span><strong>" +
      gap +
      "</strong></div>";
  }
  const first = groups[0];
  const summary = finished
    ? finished + " finished"
    : own === 0
      ? first.count === 1
        ? "In the lead"
        : "Lead group"
      : distance(r.gapMetres(first.front)) + " to leader";
  return (
    '<section class="splits"><h3>On the road <span>' +
    summary +
    "</span></h3>" +
    rows +
    "</section>"
  );
}
function reserveLine(r) {
  const { watts, seconds, fraction } = r.reserveForecast();
  const estimate =
    fraction === 1 && r.p.reserve === 1
      ? "Full"
      : seconds === 60
        ? `≈${Math.round(100 * fraction)}% in 1 min`
        : seconds > 0
          ? `Power fades in ≈${seconds} s`
          : "Power limited";
  return `<p class="reserve-estimate">Reserve ${Math.round(100 * r.p.reserve)}% · ${watts} W · ${estimate}</p>`;
}
function surfaceLine(r) {
  if (!r.weather) return "";
  const { rolling, watts } = r.surfaceCost();
  const label =
    r.weather === 1
      ? "Wet road"
      : rolling < 0.00825
        ? "Packed snow"
        : "Loose snow";
  return `<p class="road-cost">${label} · ≈${Math.round(watts)} W extra vs dry</p>`;
}
export function radioPanel(r) {
  const { helper, job, supply, mission } = r.support();
  const team = r.teammates
    .slice()
    .sort(
      (a, b) =>
        Number(!!a.finish) - Number(!!b.finish) ||
        Math.abs(a.s - r.p.s) - Math.abs(b.s - r.p.s) ||
        a.id - b.id,
    );
  const full = r.bottles === 2 && r.gels === 3;
  const orders = team
    .map((q) => {
      const n = bib(q.id),
        active = q === helper;
      const d = r.gapMetres(q);
      const location = q.finish
        ? "Finished"
        : Math.abs(d) < 0.5
          ? "Alongside"
          : distance(Math.abs(d)) + (d > 0 ? " ahead" : " back");
      const effort = Math.round(q.reserve * 100);
      const reason = q.finish
        ? "Finished"
        : q.reserve <= 0.08
          ? "Recovering"
          : null;
      function button(task, code, label) {
        const cancel = active && job === task;
        const disabled =
          !cancel && (reason || (task === "supply" && (!supply || full)));
        const text = cancel ? (task === "pace" ? "Release" : "Cancel") : label;
        const name = cancel ? text + " " + task : label;
        return (
          '<button data-task="' +
          code +
          '" data-rider="' +
          q.id +
          '" aria-label="' +
          name +
          " #" +
          n +
          '"' +
          (disabled ? " disabled" : "") +
          (cancel ? ' class="assigned"' : "") +
          ">" +
          text +
          "</button>"
        );
      }
      const status = active
        ? mission
          ? "Delivering"
          : "Pacing"
        : reason || "Reserve";
      return (
        '<div class="order"><div><b>#' +
        n +
        "</b> " +
        location +
        "<small>" +
        status +
        (q.finish ? "" : " · " + effort + "%") +
        "</small></div>" +
        button("pace", "KeyR", "Pace") +
        button("supply", "KeyB", "Supply") +
        "</div>"
      );
    })
    .join("");
  const note = !supply
    ? "No deliveries left"
    : full
      ? "Bottles and gels full"
      : supply + (supply === 1 ? " delivery left" : " deliveries left");
  const gear = gears[r.p.gear];
  const hint =
    r.bridgeId != null
      ? "An order ends your chase."
      : helper
        ? "A new order replaces your current call."
        : "Select a teammate.";
  return (
    groupRows(r) +
    (gear
      ? `<p class="ratio-readout">Auto · ${gear.front}×${gear.rear} · ${r.p.spinningOut ? "Coasting" : Math.round(r.p.rpm || 0) + " rpm"}</p>`
      : "") +
    `<p class="draft-power">Draft · ${draftPercent(r.p.draft)}% less drag · ≈${Math.round(r.p.draftWatts || 0)} W at this speed</p>` +
    surfaceLine(r) +
    reserveLine(r) +
    nutritionPanel(r) +
    "<h3>Véloce <span>" +
    note +
    "</span></h3>" +
    orders +
    "<p>" +
    hint +
    " Orders resume the race.</p>"
  );
}
