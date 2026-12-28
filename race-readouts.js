import { airflow, at, grade } from "./race.js";
import { gears } from "./gearing.js";
import { availableWater, availableFood } from "./nutrition.js";
import { draftMeter } from "./draft-meter.js";

// Keep the same text nodes, including when a neighbouring field changes.
function field(parent) {
  const node = parent.appendChild(document.createTextNode(""));
  return (value) => {
    if (node.data !== value) node.data = value;
  };
}

export function raceReadouts(numbers, progress, speed, meters, clock) {
  const rank = numbers.appendChild(document.createElement("span"));
  rank.style.color = "#ffda16";
  const distance = field(numbers);
  const elapsed = field(numbers);

  const velocity = field(speed);
  const cadence = speed.appendChild(document.createElement("span"));
  cadence.className = "cadence";
  const ratio = document.createElement("span");
  ratio.className = "ratio";
  ratio.title = "Automatic gearing";
  const road = speed.appendChild(document.createElement("small"));
  const terrain = field(road);
  const wind = document.createElement("small");
  wind.className = "wind";
  wind.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 1L18 18L10 14L2 18Z"/></svg>';
  const arrow = wind.firstChild;
  const windText = field(wind);
  const air = {};

  const supplies = field(meters);
  meters.appendChild(document.createElement("br"));
  const reserve = field(meters);
  const cue = document.createElement("b");
  const power = field(meters);
  const powerNode = meters.lastChild;
  const draft = draftMeter(meters);
  let lastSecond, lastRank, lastGear, lastRpm, lastAngle, lastProgress;

  return function refresh(r, effort, riders = r.group) {
    const p = r.p;
    if (lastRank !== r.rank) {
      lastRank = r.rank;
      rank.textContent = r.rank + "/176";
    }
    const remaining =
      r.practiceEnd || p.s >= 64000
        ? Math.max(0, Math.ceil((r.practiceEnd ?? 65000) - p.s)) + " m"
        : (65 - p.s / 1000).toFixed(1) + " km";
    distance("　" + remaining + " left　");
    const second = Math.floor(r.time);
    if (lastSecond !== second) {
      lastSecond = second;
      elapsed(clock(second));
    }
    const percent =
      r.practiceStart == null ? p.s / 650 : (p.s - r.practiceStart) / 3;
    if (lastProgress !== percent) {
      lastProgress = percent;
      progress.style.width = percent + "%";
    }

    velocity((p.v * 3.6).toFixed(1) + " km/h　" + Math.round(p.watts) + " W");
    const rpm = Math.round(p.rpm ?? 0);
    if (lastRpm !== rpm) {
      lastRpm = rpm;
      cadence.textContent = "　" + rpm + " rpm";
    }
    const gear = gears[p.gear];
    if (lastGear !== gear) {
      lastGear = gear;
      if (gear) {
        ratio.textContent = "　" + gear.front + "×" + gear.rear;
        if (!ratio.parentNode) road.before(ratio);
      } else ratio.remove();
    }
    const altitude = at(p.s);
    terrain(
      `${(grade(p.s) * 100).toFixed(1)}% · ${Math.round(altitude)} m · Draft ${Math.round(p.draft * 100)}%`,
    );
    if (r.wind) {
      airflow(p.s, p.v, r.wind, air);
      r.shelterBand = r.draftGuide(air, riders);
      const angle = Math.round(
        (Math.atan2(air.side, -air.head) * 180) / Math.PI,
      );
      if (lastAngle !== angle) {
        lastAngle = angle;
        arrow.style.transform = "rotate(" + angle + "deg)";
      }
      let hint = r.windHint(air, r.shelterBand);
      if (p.draft >= 0.3 && hint.startsWith("Sit ")) hint = "Sheltered";
      windText(
        `Wind ${Math.round(3.6 * Math.hypot(air.head, air.side))} km/h · ${hint}`,
      );
      if (!wind.parentNode) speed.append(wind);
    } else {
      r.shelterBand = null;
      if (wind.parentNode) wind.remove();
    }
    supplies(
      `Water ${Math.round(availableWater(r) * 100)}%${r.pendingWater ? "↑" : ""}　Fuel ${Math.round(availableFood(r) * 100)}%${r.pendingFood ? "↑" : ""}`,
    );
    reserve("Reserve " + Math.round(p.reserve * 100) + "%　");
    let label = r.sprinting ? "Sprint" : "Set";
    if (r.brake || effort) {
      const name = r.brake ? "thumb-brake" : "thumb-effort";
      const value = r.brake
        ? "Brake " + Math.round(r.brake * 100) + "%"
        : effort > 0
          ? "↑"
          : "↓";
      if (cue.className !== name) cue.className = name;
      if (cue.textContent !== value) cue.textContent = value;
      if (!cue.parentNode) meters.insertBefore(cue, powerNode);
      label = "";
    } else if (cue.parentNode) cue.remove();
    power(
      label + " " + Math.round(r.sprinting && !r.brake ? 720 : r.power) + " W",
    );
    draft(r.wind && !r.rear && r.bridgeId == null, r.shelterBand, p.x);
    return altitude;
  };
}
