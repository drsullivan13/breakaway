import { bib } from "../sim/teams.js";

function position(m, limit) {
  return Math.round(Math.max(0, Math.min(100, 50 + (50 * m) / limit)));
}

// Shade only the road outside the interval the rider can reach.
// Quantise before touching CSS so steady steering costs no DOM writes.
export function trafficEdges(element) {
  let left = 0, right = 100;
  return (lane) => {
    const a = lane ? position(lane.low, lane.limit) : 0;
    const b = lane ? position(lane.high, lane.limit) : 100;
    if (left !== a) element.style.setProperty("--lane-left", (left = a) + "%");
    if (right !== b) element.style.setProperty("--lane-right", (right = b) + "%");
  };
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
  const edges = trafficEdges(scale);
  let low, right, marker;
  return function update(show, zone, x, lane) {
    if (!show) {
      if (meter.parentNode) meter.remove();
      return;
    }
    if (!meter.parentNode) parent.append(meter);
    const name = zone && "#" + bib(zone.id);
    const distance = zone && " " + zone.gap.toFixed(1) + " m";
    const shelter = !!zone && !zone.status;
    if (!shelter && !lane) {
      const text = zone
        ? name + " " + zone.status + distance
        : "No wheel in range";
      if (meter.textContent !== text) meter.textContent = text;
      return;
    }
    if (!scale.parentNode) meter.replaceChildren(caption, scale, gap);
    const title = shelter ? name + " " : "Traffic ";
    const detail = shelter ? distance
      : lane.low <= -lane.limit ? " Right"
      : lane.high >= lane.limit ? " Left" : " Both sides";
    if (caption.data !== title) caption.data = title;
    if (gap.data !== detail) gap.data = detail;
    edges(lane);
    if (band.hidden === shelter) band.hidden = !shelter;
    if (shelter) {
      const left = position(zone.low, zone.limit);
      const end = 100 - position(zone.high, zone.limit);
      if (low !== left) band.style.left = (low = left) + "%";
      if (right !== end) band.style.right = (right = end) + "%";
    }
    const rider = position(x, lane?.limit ?? zone.limit);
    if (marker !== rider) dot.style.left = (marker = rider) + "%";
  };
}
