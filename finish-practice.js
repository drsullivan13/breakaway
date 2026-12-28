import { practiceOrder } from "./field-order.js";
import { windStart } from "./wind-practice.js";
import { descentStart } from "./descent-practice.js";
const sprintStart = 64700;
export function sprintPractice(r) {
  const start = sprintStart;
  r.practiceStart = start;
  r.power = 410;
  r.rank = 3;
  const front = [16, 8, 0, 24, 1, 32, 2, 40, 48];
  practiceOrder(r.group, front);
  for (let i = 0; i < r.group.length; i++) {
    const q = r.group[i];
    q.v = 5.2;
    q.reserve = 0.24 + ((q.id * 17) % 25) / 100;
    if (i < front.length) {
      q.s = start + [6, 3, 0, -1, -4, -5, -7, -8, -11][i];
      q.x = [-0.35, 0.1, 0, 1.45, 0, -1.5, 0.4, 1.7, -0.9][i];
    } else {
      const row = i - front.length;
      q.s = start - 16 - Math.floor(row / 2) * 5 - (row % 2);
      q.x = (row % 2 ? 1 : -1) * (0.9 + 0.55 * Math.sin(q.id));
    }
  }
  r.p.reserve = 0.45;
  r.p.watts = r.power;
  return r;
}

export function practiceMenu($, at, descending = false, crosswind = false) {
  const start = crosswind ? windStart : descending ? descentStart : sprintStart;
  document.title = "Breakaway · Sprint practice";
  $(".kicker").innerHTML = "<i></i> SPRINT PRACTICE <em></em> STAGE 17";
  $(".route").textContent = "Follow the wheel, then sprint for the line.";
  const gain = at(start + 300) - at(start);
  $(".stats div").innerHTML = "<small>Distance</small>300 <sub>m</sub>";
  $(".stats div:nth-child(2)").innerHTML =
    "<small>Elevation " +
    (descending ? "loss" : "gain") +
    "</small>" +
    Math.round(Math.abs(gain)) +
    " <sub>m</sub>";
  $("#start").firstChild.textContent = "Ride final 300 m ";
  if (descending) {
    document.title = "Breakaway · Descent practice";
    $(".kicker").innerHTML = "<i></i> DESCENT PRACTICE <em></em> STAGE 17";
    $("h1").textContent = "PEYRAGUDES";
    $(".route").textContent = "Hold the wheel through the bends.";
    $("#start").firstChild.textContent = "Ride descent ";
  }
  if (crosswind) {
    document.title = "Breakaway · Crosswind practice";
    $(".kicker").innerHTML = "<i></i> CROSSWIND PRACTICE <em></em> STAGE 17";
    $("h1").textContent = "PEYRAGUDES";
    $(".route").textContent = "Steer the yellow dot into the teal band.";
    $("#wind").value = "1";
    $("#start").firstChild.textContent = "Ride crosswind ";
  }
  const link = document.createElement("a");
  link.href = "./";
  link.textContent = "← Full stage";
  link.style.color = "inherit";
  $("footer").firstChild.replaceWith(link);
  const svg = $("#profile svg");
  const y = (d) =>
    (descending ? 12 : 108) -
    (96 * (at(start + d) - at(start))) / Math.abs(gain);
  const pts = Array.from(
    { length: 61 },
    (_, i) => i * 10 + "," + y(i * 5),
  ).join(" ");
  svg.innerHTML =
    svg.querySelector("defs").outerHTML +
    `<polygon points="0,114 ${pts} 600,114" fill="url(#fill)"/><polyline points="${pts}" stroke="#ffda14" stroke-width="3" fill="none"/>` +
    [0, 100, 200, 300]
      .map(
        (d) =>
          `<path stroke="#fff9" stroke-dasharray="3 4" d="M${d * 2} ${y(d)}V114"/><circle cx="${d * 2}" cy="${y(d)}" r="4" fill="white"/><text x="${d * 2}" y="138" text-anchor="${!d ? "start" : d === 300 ? "end" : "middle"}" fill="white" font-size="16">${d === 300 ? "Finish" : 300 - d + " m"}</text>`,
      )
      .join("");
}
