import { bib } from "./teams.js";

function position(m, limit) {
  return Math.round(Math.max(0, Math.min(100, 50 + (50 * m) / limit)));
}

export function draftMeter(parent) {
  const meter = document.createElement("div");
  meter.className = "draft-meter";
  const scale = document.createElement("span");
  scale.className = "draft-scale";
  scale.setAttribute("aria-hidden", "true");
  const band = scale.appendChild(document.createElement("em"));
  const dot = scale.appendChild(document.createElement("i"));
  const caption = document.createTextNode("");
  const gap = document.createTextNode("");
  let low, right, marker;
  return function update(show, zone, x) {
    if (!show) {
      if (meter.parentNode) meter.remove();
      return;
    }
    if (!meter.parentNode) parent.append(meter);
    const name = zone && "#" + bib(zone.id);
    const distance = zone && " " + zone.gap.toFixed(1) + " m";
    if (!zone || zone.status) {
      const text = zone
        ? name + " " + zone.status + distance
        : "No wheel in range";
      if (meter.textContent !== text) meter.textContent = text;
      return;
    }
    if (!scale.parentNode) meter.replaceChildren(caption, scale, gap);
    if (caption.data !== name + " ") caption.data = name + " ";
    if (gap.data !== distance) gap.data = distance;
    const left = position(zone.low, zone.limit);
    const end = 100 - position(zone.high, zone.limit);
    const rider = position(x, zone.limit);
    if (low !== left) band.style.left = (low = left) + "%";
    if (right !== end) band.style.right = (right = end) + "%";
    if (marker !== rider) dot.style.left = (marker = rider) + "%";
  };
}
