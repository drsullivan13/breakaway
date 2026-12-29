import { at, clamp, length, roadDistance, stationAfter } from "../race.js";

export const landmarks = [
  [15000, "Peyragudes", true],
  [28000, "Loudenvielle"],
  [37000, "Val Louron-Azet", true],
  [48500, "Saint-Lary-Soulan"],
  [length, "Col du Portet", true],
];

const summits = new Map(landmarks.filter(([, , summit]) => summit));
export const summitName = (metres) => summits.get(metres);

// The distance and raceboard switch to the same metre count on the
// final kilometre and throughout short practice runs.
export function finalDistance(r) {
  if (r.practiceEnd == null && r.p.s < length - 1000) return "";
  const remaining = r.practiceEnd == null ? length - r.p.s
    : roadDistance(r.practiceEnd) - roadDistance(r.p.s);
  return Math.max(0, Math.ceil(remaining - 1e-8)) + " m";
}

export function stageOverview() {
  let points = "";
  let labels =
    '<text x="0" y="138" font-size="13" text-anchor="start" fill="#ccd1d9">0 km</text>';
  for (let s = 0; s <= length; s += 200) {
    const x = (600 * s) / length;
    const y = 113 - (at(s) - 600) * 0.047;
    points += " " + x + "," + y;
    const name = summitName(s);
    if (name) labels += marker(x, y, s / 1000 + " km", name);
  }
  return overview(points, labels);
}

export function practiceOverview(start, measured = false) {
  const sample = (d) => at(measured ? stationAfter(start, d) : start + d);
  const first = at(start);
  const gain = sample(300) - first;
  const origin = gain < 0 ? 12 : 108;
  let points = "",
    labels = "";
  for (let d = 0; d <= 300; d += 5) {
    const rise = d === 0 ? 0 : d === 300 ? gain : sample(d) - first;
    const x = d * 2,
      y = origin - (96 * rise) / (Math.abs(gain) || 1);
    points += " " + x + "," + y;
    if (d % 100 === 0)
      labels += marker(x, y, d === 300 ? "Finish" : 300 - d + " m");
  }
  return { gain, svg: overview(points, labels) };
}

function marker(x, y, label, name) {
  const anchor = x === 0 ? "start" : x === 600 ? "end" : "middle";
  const summit = name
    ? `<text x="${x}" y="${y - 13}" text-anchor="${anchor}" fill="white" font-size="14">${name}</text>`
    : "";
  return `<path stroke="#fff9" stroke-dasharray="3 4" d="M${x} ${y}V114"/>
      <circle cx="${x}" cy="${y}" r="4" fill="white"/>${summit}
      <text x="${x}" y="138" font-size="${name ? 13 : 16}" text-anchor="${anchor}" fill="white">${label}</text>`;
}

function overview(points, labels) {
  return `<svg viewBox="0 0 600 146">
    <defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#ffdc12" stop-opacity=".58"/><stop offset="1" stop-color="#ffdc12" stop-opacity=".04"/></linearGradient></defs>
    <path d="M0 114H600" stroke="#87909b" opacity=".6"/>
    <polygon points="0,114 ${points} 600,114" fill="url(#fill)"/>
    <polyline points="${points}" stroke="#ffda14" stroke-width="3" fill="none"/>
    ${labels}</svg>`;
}

const horizon = 250;
const tint = (grade) =>
  grade >= 8
    ? "#ff9079"
    : grade >= 4
      ? "#ffd35a"
      : grade <= -3
        ? "#70e7df"
        : "#e4edf7";

// The speed panel already sampled the current altitude. Only the far
// endpoint needs a survey read, even when the next landmark is a crest.
export function gradeAhead(s, altitude, finish = length) {
  const distance = Math.min(horizon, finish - s);
  if (distance <= 0) return null;
  return Math.round((1000 * (at(s + distance) - altitude)) / distance) / 10;
}

export function legProfile(host) {
  host.innerHTML = `<svg viewBox="0 0 160 50" preserveAspectRatio="none" aria-label="Elevation to next landmark">
    <defs><linearGradient id="slopes"></linearGradient></defs>
    <path fill="url(#slopes)" opacity=".35"/>
    <path fill="none" stroke="#e4edf7" stroke-width="2"/>
    <clipPath id="ridden"><rect width="0" height="50"/></clipPath>
    <path clip-path="url(#ridden)" fill="none" stroke="#ffda16" stroke-width="2.5"/>
    <circle fill="#ffda16" stroke="#0d1725" stroke-width="2" r="4.5"/>
    </svg><aside><small></small><strong></strong></aside>`;
  const [fill, line, progress] = host.querySelectorAll("path");
  const gradient = host.querySelector("linearGradient");
  const clip = host.querySelector("rect"),
    dot = host.querySelector("circle");
  const label = host.querySelector("small"),
    value = host.querySelector("strong");
  let from, to, y, lastGrade;
  return (start, end, s, altitude, finish = length) => {
    if (from !== start || to !== end) {
      from = start;
      to = end;
      const spacing = (end - start) / 116;
      const h = Array.from({ length: 117 }, (_, k) => at(start + k * spacing));
      const min = Math.min(...h),
        range = Math.max(...h) - min || 1;
      y = (a) => 45 - (40 * (a - min)) / range;
      const path = h
        .map(
          (a, k) =>
            (k ? "L" : "M") +
            (4 + (152 * k) / 116).toFixed(1) +
            " " +
            y(a).toFixed(1),
        )
        .join("");
      // Reuse profile samples for 29 shaded zones, once per leg.
      let stops = "";
      for (let k = 4; k < h.length; k += 4) {
        const slope = (100 * (h[k] - h[k - 4])) / (4 * spacing);
        stops += `<stop offset="${(k - 2) / 116}" stop-color="${tint(slope)}"/>`;
      }
      gradient.innerHTML = stops;
      fill.setAttribute("d", path + "V49H4Z");
      line.setAttribute("d", path);
      progress.setAttribute("d", path);
    }
    const x = 4 + 152 * clamp((s - start) / (end - start), 0, 1);
    clip.setAttribute("width", x);
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", clamp(y(altitude), 5, 45));
    const grade = gradeAhead(s, altitude, finish);
    const title =
      grade === null
        ? "Finished"
        : finish - s <= horizon
          ? "To finish"
          : "Next 250 m";
    if (label.textContent !== title) label.textContent = title;
    if (grade !== lastGrade) {
      lastGrade = grade;
      value.textContent =
        grade === null ? "—" : (grade > 0 ? "+" : "") + grade.toFixed(1) + "%";
      value.style.color = tint(grade);
    }
  };
}
