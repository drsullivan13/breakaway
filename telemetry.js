import { at } from "./race.js";
import { landmarks, legProfile, summitName } from "./stage-profile.js";
const fmt = (t) =>
  Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
const dist = (m) =>
  m >= 1000 ? (m / 1000).toFixed(1) + " km" : Math.round(m) + " m";
function gapLabel(r) {
  const t = r.gap();
  if (r.rank === 1) return "Leading";
  if (t === null) return dist(Math.max(0, r.group[0].s - r.p.s)) + " behind";
  return "+" + fmt(t) + " to lead";
}
export function dashboard(host) {
  host.innerHTML =
    '<div><b></b><span></span></div><section class="leg-profile"></section><div><span></span><button id="radio-open" aria-label="Open team radio" aria-haspopup="dialog" title="Team radio (G)">Radio <em></em>›</button></div>';
  const [label, left, gap] = host.querySelectorAll("b,span"),
    info = host.querySelector("em");
  const profile = legProfile(host.querySelector(".leg-profile"));
  const compact = matchMedia("(max-height: 540px)");
  let last = -Infinity,
    lastStation,
    chartStation,
    start,
    end;
  return (r, now, team = r.support(), altitude) => {
    // The leader can move several metres between profile redraws at 30×.
    const leaderGap = r.practiceEnd && r.p.finish ? "Complete" : gapLabel(r);
    if (gap.textContent !== leaderGap) gap.textContent = leaderGap;
    const finalMetres = r.practiceEnd || r.p.s >= 64000;
    if (finalMetres) {
      const text = Math.ceil((r.practiceEnd ?? 65000) - r.p.s) + " m";
      if (left.textContent !== text) left.textContent = text;
    }
    if (now - last < 240 && !r.p.finish) return;
    last = now;
    const s = r.p.s;
    // Only look up the next landmark on entry, a crossing or a rewind.
    if (end === undefined || s > end || s < lastStation) {
      const i = landmarks.findIndex(([m]) => m >= s);
      start = r.practiceStart ?? (i ? landmarks[i - 1][0] : 0);
      end = r.practiceEnd ?? landmarks[i][0];
      label.textContent =
        r.coverTime != null
          ? "Crosswind"
          : r.practiceEnd
            ? "Descent"
            : landmarks[i][1];
    }
    if (!compact.matches && chartStation !== s) {
      chartStation = s;
      profile(start, end, s, altitude ?? at(s), r.practiceEnd);
    }
    if (!finalMetres && lastStation !== s) {
      const text = dist(end - s);
      if (left.textContent !== text) left.textContent = text;
    }
    lastStation = s;
    const { helper, mission } = team;
    let count = 0;
    if (!helper) {
      for (const q of r.teammates)
        if (!q.finish && Math.abs(q.s - s) <= 50) count++;
    }
    const support = helper
      ? "#" +
        (helper.id + 1) +
        " " +
        (mission?.elapsed ? "passing" : helper.s >= s ? "ahead" : "back")
      : count + " near";
    if (info.textContent !== support) info.textContent = support;
  };
}
const row = (label, value) => "<p>" + label + "<b>" + value + "</b></p>";

export function performanceReport(stats, canvas) {
  if (!stats || !canvas) return "";
  return (
    "<h3>Rendering</h3>" +
    row("Graphics", canvas.dataset.quality) +
    row("Resolution", canvas.width + " × " + canvas.height) +
    row(stats.count === 1 ? "Last frame" : "Last " + stats.count + " frames", stats.fps.toFixed(1) + " FPS") +
    row("95th percentile", Math.round(stats.p95Ms) + " ms") +
    row("Frames over 50 ms", stats.slow + " / " + stats.count) +
    row("Race clock", (stats.clockRatio * 100).toFixed(1) + "% of target")
  );
}

export function report(r, clock) {
  const a = r.stats,
    elapsed = r.p.finish || r.time,
    duration = Math.max(0.01, elapsed - a.first);
  let html =
    row(r.p.finish ? "Finish position" : "Position", r.rank + " / 176") +
    row(r.practiceStart ? "Practice time" : "Stage time", clock(elapsed)) +
    row("Race leader", gapLabel(r));
  if (a.splits.length) {
    html += "<h3>Summit times</h3>";
    for (const split of a.splits) {
      const leader = r.timing[split.km * 20];
      html += row(
        summitName(split.km * 1000) ?? split.km + " km",
        clock(split.time) + "  ·  +" + fmt(Math.max(0, split.time - leader)),
      );
    }
  }
  html +=
    "<h3>Ride data" +
    (a.first ? " since resume" : "") +
    "</h3>" +
    row("Average power", Math.round(a.work / duration) + " W") +
    row(
      "Pedalling cadence",
      a.pedalling
        ? Math.round((60 * a.revolutions) / a.pedalling) + " rpm"
        : "—",
    ) +
    row("Gear changes", r.p.shifts ?? 0) +
    row("Out of saddle", clock(a.standing || 0)) +
    row("Coasting", clock(a.coasting || 0)) +
    row("Top speed", (a.topSpeed * 3.6).toFixed(1) + " km/h") +
    row("Time drafting", Math.round((100 * a.sheltered) / duration) + "%") +
    row(
      a.draftStart
        ? "Avg. draft benefit since resume"
        : "Average draft benefit",
      "≈" +
        Math.round(
          (a.draftWork || 0) / Math.max(0.01, elapsed - (a.draftStart || 0)),
        ) +
        " W",
    ) +
    row("Elevation gained", Math.round(a.climbing) + " m") +
    row("Bottles used", a.bottlesUsed ?? 0) +
    row("Gels used", a.gelsUsed ?? 0) +
    row("Low fuel or water", clock(a.limited ?? 0)) +
    row("Team deliveries", a.deliveries) +
    row(
      "Wheels caught on a chase",
      (a.catches ?? 0) + " / " + (a.efforts ?? 0),
    );
  return html;
}
