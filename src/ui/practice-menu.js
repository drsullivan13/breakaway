import { practiceOverview } from "../stage/stage-profile.js";
import { sprintStart } from "../practice/finish-practice.js";
import { windStart } from "../practice/wind-practice.js";
import { descentStart } from "../practice/descent-practice.js";

const drills = {
  descent: {
    start: descentStart,
    name: "Descent",
    route: "Brake before the hairpin. Steer through the turn.",
    button: "Ride descent",
  },
  wind: {
    start: windStart,
    name: "Crosswind",
    route: "Steer the yellow dot into the teal band.",
    button: "Ride crosswind",
  },
  finish: {
    start: sprintStart,
    name: "Sprint",
    route: "Follow the wheel, then sprint for the line.",
    button: "Ride final 300 m",
  },
};

export function practiceMenu($, drill) {
  const { start, name, route, button } = drills[drill];
  const { gain, svg } = practiceOverview(start, drill !== "finish");
  document.title = "Breakaway · " + name + " practice";
  $(".kicker").innerHTML =
    `<i></i> ${name.toUpperCase()} PRACTICE <em></em> STAGE 17`;
  if (drill !== "finish") $("h1").textContent = "PEYRAGUDES";
  if (drill === "wind") $("#wind").value = "1";
  $(".route").textContent = route;
  $(".stats div").innerHTML = "<small>Distance</small>300 <sub>m</sub>";
  $(".stats div:nth-child(2)").innerHTML =
    `<small>Elevation ${gain < 0 ? "loss" : "gain"}</small>${Math.round(Math.abs(gain))} <sub>m</sub>`;
  $("#start").firstChild.textContent = button + " ";
  $("#profile").innerHTML = svg;
  const link = document.createElement("a");
  link.href = "./";
  link.textContent = "← Full stage";
  link.style.color = "inherit";
  $("footer div").replaceWith(link);
}
