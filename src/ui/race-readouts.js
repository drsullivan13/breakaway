import { draftPercent, shelterTarget } from "../sim/drafting.js";
import { airflow, at, grade, length } from "../race.js";
import { gears } from "../sim/gearing.js";
import { finalDistance } from "../stage/stage-profile.js";
import { forecast } from "../sim/nutrition.js";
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
  const remainingLabel = numbers.appendChild(document.createElement("span"));
  remainingLabel.className = "remaining";
  const distance = field(remainingLabel);
  const timer = numbers.appendChild(document.createElement("span"));
  timer.className = "elapsed";
  const elapsed = field(timer);

  const velocity = field(speed);
  const watts = speed.appendChild(document.createElement("span"));
  watts.className = "watts";
  const output = field(watts);
  const cadence = speed.appendChild(document.createElement("span"));
  cadence.className = "cadence";
  const ratio = document.createElement("span");
  ratio.className = "ratio";
  ratio.title = "Automatic gearing";
  const course = speed.appendChild(document.createElement("div"));
  course.id = "course-info";
  const road = course.appendChild(document.createElement("small"));
  const terrain = field(road);
  const draftLabel = road.appendChild(document.createElement("span"));
  const reduction = field(draftLabel);
  let lastDraft;
  const wind = document.createElement("small");
  wind.className = "wind";
  wind.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 1L18 18L10 14L2 18Z"/></svg>';
  const arrow = wind.firstChild;
  const windText = field(wind);
  const air = {};
  // All consumers read this frame synchronously before the next refresh.
  const reading = { altitude: 0, finalDistance: "", stores: {} };

  const supplyLabel = meters.appendChild(document.createElement("span"));
  supplyLabel.id = "supply-levels";
  const supplies = field(supplyLabel);
  meters.appendChild(document.createElement("br"));
  const reserve = field(meters);
  const cue = document.createElement("b");
  const power = field(meters);
  const powerNode = meters.lastChild;
  const draftHost = meters.appendChild(document.createElement("div"));
  draftHost.id = "draft-host";
  const draft = draftMeter(draftHost);
  let lastSecond, lastRank, lastGear, lastRpm, lastAngle, lastProgress;

  return function refresh(r, effort, riders = r.group, pad = false) {
    const p = r.p;
    if (lastRank !== r.rank) {
      lastRank = r.rank;
      rank.textContent = r.rank + "/176";
    }
    reading.finalDistance = finalDistance(r);
    const remaining = reading.finalDistance || ((length - p.s) / 1000).toFixed(1) + " km";
    distance(" " + remaining + " left ");
    const second = Math.floor(r.time);
    if (lastSecond !== second) {
      lastSecond = second;
      elapsed(clock(second));
    }
    const start = r.practiceStart ?? 0;
    const percent = (100 * (p.s - start)) / ((r.practiceEnd ?? length) - start);
    if (lastProgress !== percent) {
      lastProgress = percent;
      progress.style.width = percent + "%";
    }

    velocity((p.v * 3.6).toFixed(1) + " km/h ");
    // Confirm the requested effort immediately, even before the grid starts.
    const setting = pad && (r.countdown > 0 || (effort && !r.brake && !r.sprinting));
    output(Math.round(setting ? r.power : p.watts) + " W");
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
        if (!ratio.parentNode) cadence.after(ratio);
      } else ratio.remove();
    }
    const altitude = at(p.s);
    terrain(`${(grade(p.s) * 100).toFixed(1)}% · ${Math.round(altitude)} m · `);
    const percentDraft = draftPercent(p.draft);
    if (percentDraft !== lastDraft) {
      lastDraft = percentDraft;
      reduction(`Draft ${percentDraft}%`);
      draftLabel.classList.toggle("sheltered", p.draft >= shelterTarget);
    }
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
      const hint = r.windHint(air, r.shelterBand);
      windText(
        `Wind ${Math.round(3.6 * Math.hypot(air.head, air.side))} km/h · ${hint}`,
      );
      if (!wind.parentNode) course.append(wind);
    } else {
      // In calm air the wake is straight behind the wheel. Share one
      // guide with the thumb indicator and leave solo riding uncluttered.
      air.along = p.v;
      air.slope = 0;
      const zone = r.direct ? r.draftGuide(air, riders) : null;
      r.shelterBand = zone && !zone.status ? zone : null;
      if (wind.parentNode) wind.remove();
    }
    const stores = forecast(r, reading.stores);
    supplies(
      `Water ${Math.round(stores.waterLevel * 100)}%${stores.pendingWater ? "↑" : ""}　Fuel ${Math.round(stores.foodLevel * 100)}%${stores.pendingFood ? "↑" : ""}`,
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
    const lane = !r.rear && !p.finish && r.followId == null && r.bridgeId == null
      ? r.trafficLane : null;
    const showDraft = !!lane || !!r.shelterBand || (r.wind && !r.rear && r.bridgeId == null);
    draft(showDraft, r.shelterBand, p.x, lane);
    reading.altitude = altitude;
    return reading;
  };
}
