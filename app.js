import { windPractice, windResult } from "./wind-practice.js";
import { draftMeter } from "./draft-meter.js";
import { sprintPractice, practiceMenu } from "./finish-practice.js";
import { descentPractice, descentResult } from "./descent-practice.js";
const drill = new URLSearchParams(location.search).get("practice");
const descending = drill === "descent",
  crosswind = drill === "wind",
  practice = descending || crosswind || drill === "finish";
import { nutritionCue, availableWater, availableFood } from "./nutrition.js";
import { results } from "./results.js";
import { lineControl } from "./line-control.js";
import { gears } from "./gearing.js";
import { radioPanel } from "./radio.js";
import { pursuitMarker, pursuitTracker } from "./pursuit.js";
import { audience, crowdLevel } from "./summit.js";
import { bikeSound } from "./bike-sound.js";
let cheer;
import { dashboard, report } from "./telemetry.js";
const telemetry = dashboard(document.querySelector("#raceboard"));
import { navigatorFor } from "./navigation.js";
const updateNavigation = navigatorFor(document.getElementById("navigation"));
import { race, at, grade, clamp, airflow } from "./race.js";
const $ = (s) => document.querySelector(s);
let points = "";
for (let i = 0; i <= 325; i++)
  points += " " + (i * 600) / 325 + "," + (113 - (at(i * 200) - 600) * 0.047);
$("#profile").innerHTML =
  `<svg viewBox="0 0 600 146"><defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#ffdc12" stop-opacity=".58"/><stop offset="1" stop-color="#ffdc12" stop-opacity=".04"/></linearGradient></defs><path d="M0 114H600" stroke="#87909b" opacity=".6"/><polygon points="0,114 ${points} 600,114" fill="url(#fill)"/><polyline points="${points}" stroke="#ffda14" stroke-width="3" fill="none"/>${[
    15, 37, 65,
  ]
    .map((d, i) => {
      let x = (d * 600) / 65,
        y = 113 - (at(d * 1000) - 600) * 0.047;
      return `<path stroke="#fff9" stroke-dasharray="3 4" d="M${x} ${y}V114"/><circle cx="${x}" cy="${y}" r="4" fill="white"/><text x="${x - (i === 2 ? 0 : 0)}" y="${y - 13}" text-anchor="${i === 2 ? "end" : "middle"}" fill="white" font-size="14">${["Peyragudes", "Val Louron-Azet", "Col du Portet"][i]}</text>`;
    })
    .join(
      "",
    )}${[0, 15, 37, 65].map((d) => `<text x="${(d * 600) / 65}" y="138" font-size="13" text-anchor="${d === 0 ? "start" : d === 65 ? "end" : "middle"}" fill="#ccd1d9">${d} km</text>`).join("")}</svg>`;
let r,
  draw,
  last,
  playing = false,
  rate = 1,
  keys = new Set(),
  owners = new Map(),
  tapped = new Set(),
  audio,
  bikeAudio,
  on = false;
const line = lineControl($("#hud"), $("#line-guide"), () =>
  playing && !keys.has("ArrowLeft") && !keys.has("ArrowRight") ? r : null,
);
const view = import("./engine.js");
// Report a preload failure when Start or Continue is selected.
view.catch(() => {});
let saved = null,
  lastCheckpoint = null,
  saveError = "",
  leaving = false,
  lastSave = 0,
  frameID;
const saveKey = "breakaway-stage17-v1";
try {
  if (!practice) {
    lastCheckpoint = localStorage.getItem(saveKey);
    saved = JSON.parse(lastCheckpoint);
  }
} catch {}
const savedPlayer = Array.isArray(saved?.riders) && saved.riders.find((q) => q?.id === 0);
if (saved?.riders?.length === 176 && Number.isFinite(savedPlayer?.s)) {
  let b = document.createElement("button");
  b.textContent =
    "Continue · " +
    (savedPlayer.s / 1000).toFixed(1) +
    " km";
  b.id = "continue";
  b.onclick = () => begin(saved);
  $("#start").after(b);
}
function save() {
  if (practice || !r || leaving) return true;
  let failure = "";
  try {
    // A paused tab may outlive a complete ride in another tab. Compare
    // the stored bytes before writing, including on pagehide and finish.
    if (localStorage.getItem(saveKey) !== lastCheckpoint) {
      failure = "The saved stage changed in another tab. This ride is still open here. The other save is protected.";
    } else {
      const next = r.p.finish ? null : r.checkpoint();
      if (next !== lastCheckpoint) {
        if (next === null) localStorage.removeItem(saveKey);
        else localStorage.setItem(saveKey, next);
        lastCheckpoint = next;
      }
    }
  } catch {
    failure = r.p.finish
      ? "The browser could not clear the previous save."
      : "The browser could not save this ride. Keep this tab open, allow site storage or free up space, then try again.";
  }
  saveError = failure;
  const warning = $("#save-warning");
  warning.hidden = !failure;
  warning.textContent = failure;
  $("#discard").hidden = !failure || !!r.p.finish;
  if (!r.p.finish) $("#quit").textContent = exitLabel();
  return !failure;
}
function exitLabel() {
  return saveError ? "Retry save and exit" : "Save and exit";
}
window.addEventListener("pagehide", save);
const dlg = $("dialog"),
  clock = (t) =>
    [t / 3600, (t / 60) % 60, t % 60]
      .map((v) => String(Math.floor(v)).padStart(2, "0"))
      .join(":");
let audioIdle;
function quietSound() {
  if (!audio) return;
  bikeAudio.quiet();
  cheer(0);
  clearTimeout(audioIdle);
  // Finish the short fade before suspending the graph. Resuming a ride
  // before this timeout expires keeps the same loops running.
  audioIdle = setTimeout(() => {
    if (!on || !playing) audio.suspend();
  }, 180);
}
function sound() {
  $("#sound").setAttribute("aria-pressed", String(on));
  $("#mix").value = on ? "on" : "off";
  $("#sound").innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z' +
    (on ? "M16 8q4 4 0 8m3-11q7 7 0 14" : "M16 9l6 6m-6 0 6-6") +
    '"/></svg>';
  quietSound();
}
sound();
$("#sound").onclick = () => {
  on = !on;
  if (!audio) {
    audio = new AudioContext();
    bikeAudio = bikeSound(audio);
    cheer = audience(audio);
  }
  if (on) audio.resume();
  sound();
};
$("#mix").onchange = () => {
  if (($("#mix").value === "on") !== on) $("#sound").click();
};
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.();
if (!document.fullscreenEnabled) $("#full").hidden = true;
const layout = $("#touch-layout");
const touchDevice = navigator.maxTouchPoints > 0;
function applyLayout() {
  $("#drive").hidden = touchDevice && layout.value === "thumb";
}
try {
  if (localStorage.getItem("breakaway-touch") === "thumb") layout.value = "thumb";
} catch {}
applyLayout();
layout.onchange = () => {
  applyLayout();
  try {
    localStorage.setItem("breakaway-touch", layout.value);
  } catch {}
};
const camera = $("#camera");
try {
  const savedCamera = localStorage.getItem("breakaway-camera");
  if (["chase", "shoulder", "pack", "track"].includes(savedCamera))
    camera.value = savedCamera;
} catch {}
const requestedCamera = new URLSearchParams(location.search).get("camera");
if (["chase", "shoulder", "pack", "track"].includes(requestedCamera))
  camera.value = requestedCamera;
// Earlier descent invitations opened the side view on every restart.
if (descending && requestedCamera === "track") camera.value = "chase";
camera.onchange = () => {
  if (r) r.camera = camera.value;
  try {
    localStorage.setItem("breakaway-camera", camera.value);
  } catch {}
};
const departure = $("#start-mode");
try {
  if (localStorage.getItem("breakaway-start") === "rolling")
    departure.value = "rolling";
} catch {}
departure.onchange = () => {
  try {
    localStorage.setItem("breakaway-start", departure.value);
  } catch {}
};
const signal = $("#start-signal");
function freshRace() {
  if (practice) {
    rate = 1;
    $("#rate").textContent = "1×";
    if (crosswind) return windPractice(race(), Number($("#wind").value));
    return descending ? descentPractice(race()) : sprintPractice(race());
  }
  const fresh = race(null, departure.value);
  fresh.countdown = fresh.grid ? 3 : 0;
  return fresh;
}
let lastSignal = -1;
function starting(dt) {
  if (r.countdown > 0) r.countdown = Math.max(0, r.countdown - dt);
  const value = r.grid && r.time < 0.8 ? Math.ceil(r.countdown) : -1;
  if (value !== lastSignal) {
    lastSignal = value;
    signal.hidden = value < 0;
    if (value >= 0) {
      signal.classList.toggle("go", value === 0);
      signal.querySelector("strong").textContent = value || "GO";
      signal.querySelector("span").textContent = value
        ? "GRID START"
        : "DÉPART";
      signal.querySelector("small").textContent = value
        ? "Set effort"
        : "65 km";
    }
  }
  return r.countdown > 0;
}
const graphics = $("#quality");
try {
  const mode = localStorage.getItem("breakaway-graphics");
  if (["high", "performance", "auto"].includes(mode)) graphics.value = mode;
} catch {}
graphics.onchange = () => {
  try {
    localStorage.setItem("breakaway-graphics", graphics.value);
  } catch {}
};
$("#wind").onchange = () => {
  if (r) {
    r.wind = Number($("#wind").value);
    save();
  }
};
$("#weather").onchange = () => {
  if (r) {
    r.weather = Number($("#weather").value);
    save();
  }
};
// Capture presentation intervals without allocating or querying WebGL in the frame loop.
const intervals = new Float32Array(180);
let frames = 0,
  previousFrame;
function performanceReport() {
  if (!frames) return "";
  const sorted = intervals.slice(0, Math.min(frames, intervals.length)).sort();
  const fps = (1000 * sorted.length) / sorted.reduce((a, b) => a + b, 0);
  const canvas = document.querySelector("canvas");
  const label = canvas.dataset.quality;
  return `<h3>Rendering</h3><p>Graphics<b>${label}</b></p><p>Resolution<b>${canvas.width} × ${canvas.height}</b></p><p>Last ${sorted.length} frames<b>${fps.toFixed(1)} FPS</b></p><p>95th percentile<b>${Math.round(sorted[Math.ceil(sorted.length * 0.95) - 1])} ms</b></p>`;
}
function suspend() {
  cancelAnimationFrame(frameID);
  save();
  playing = false;
  line.reset();
  owners.clear();
  keys.clear();
  if (r) r.sprinting = false;
  tapped.clear();
  quietSound();
}
const radio = $("#radio");
function openRadio() {
  if (!playing || !r || r.p.finish) return;
  suspend();
  $("#radio-content").innerHTML = radioPanel(r);
  radio.showModal();
  radio.scrollTop = 0;
}
function closeRadio() {
  radio.close();
  next = 0;
  run();
}
$("#radio-open").onclick = openRadio;
$("#back-to-race").onclick = closeRadio;
radio.oncancel = (event) => {
  event.preventDefault();
  closeRadio();
};
$("#radio-content").onclick = (event) => {
  const button = event.target.closest("button[data-task]");
  if (!button || button.disabled || !radio.open) return;
  if (r.action(button.dataset.task, Number(button.dataset.rider)) === false)
    return;
  save();
  closeRadio();
};
let closeResults;
function stop() {
  suspend();
  $("h2").textContent = r
    ? r.p.finish
      ? practice
        ? "Practice complete"
        : "Stage complete"
      : practice
        ? "Practice paused"
        : "Race paused"
    : "Race controls";
  const finished = !!r?.p.finish;
  dlg.classList.toggle("finished", finished);
  $("#soundmode").hidden = finished;
  $("#touchmode").hidden = finished || !touchDevice;
  if (finished && crosswind) $("#info").innerHTML = windResult(r);
  else if (finished && descending) $("#info").innerHTML = descentResult(r);
  else if (finished) closeResults = results($("#info"), r, report(r, clock));
  else
    $("#info").innerHTML = `
 ${crosswind ? "Keep the yellow dot inside the teal band to get at least 30% draft. Try steering first, then use Wheel to compare." : descending ? "Start tucked behind #14. Steer or brake to release the wheel." : practice ? "Use + and − to adjust effort. Save enough energy to pass before the line." : "On the standing grid, use + and − to set your effort before the countdown ends. The clock starts at GO."} Drag left or right on the road to choose a line. The yellow dot shows your bike and the white ring shows your target. On touchscreens, slide up to raise effort, down to ease off, or pull farther down to brake. With a mouse, drag down to brake. A longer pull applies more pressure. Lift to release the brake and hold your effort setting.<p>Steer <kbd>A D · ← →</kbd></p><p>Adjust effort <kbd>W S · ↑ ↓</kbd></p><p>Sprint <kbd>Hold Shift</kbd></p><p>Light brake <kbd>X</kbd></p><p>Full brake <kbd>Space</kbd></p><p>Follow or release a wheel <kbd>Q</kbd></p><p>Bridge or cancel a chase <kbd>E</kbd></p><p>Aero tuck · 220 W cap <kbd>T</kbd></p><p>Drink / Eat gel <kbd>H / F</kbd></p><p>Call or release pacer <kbd>R</kbd></p><p>Request or cancel supplies <kbd>B</kbd></p><p>Team radio <kbd>G</kbd></p><p>Pause <kbd>Esc</kbd></p>
 Gears shift automatically. Tap Radio to check your gear, see group gaps and choose a teammate. Gaps are measured between groups. Press C to change camera. Side tracking follows you from the clearer side and pulls back in traffic. Hold L or the eye button to look back. Steering stays relative to your bike. Wind varies with altitude. The arrow shows where the air blows relative to you. Draft shows the reduction in air resistance. Radio estimates the extra watts you would need to ride solo at the same speed. The yellow dot is your line across the road. The teal band marks at least 30% draft behind the indicated bib at your current gap. Traffic can narrow it. Sit just behind and to the indicated side of the rider ahead. Wheel follows the shelter and prioritizes your pacer when in reach. Wheel respects your set power. If Losing wheel appears, raise effort to stay with the rider. Tap Gap opening to start a chase. Tap a red Attack or Sprint label or press E to cover the move. Closing means you are gaining on the rider. Bridge spends reserve at up to 580 W for 38 seconds, then returns to your setting. It follows the wheel if you catch it. For supplies, hold a steady line until the handoff finishes. Steer or brake to release. Drink and eat early. ↑ beside Water or Fuel means absorption is in progress. Radio shows the time remaining. Stay below 337 W to recover. On descents, the turn arrow counts down to the apex. The speed below it is the target for your current line and weather. Ease off means the braking zone is close. Braking means the brakes are engaged. The bike follows bends and brakes automatically. Tap 1× to speed up time.`;
  $("#departure").hidden = practice || (!!r && !r.p.finish);
  $("#display").hidden = !!r;
  $("#viewmode").hidden = !!r?.p.finish;
  $("#conditions").hidden = !!r?.p.finish;
  $("#air").hidden = !!r?.p.finish;
  if (r && !r.p.finish)
    $("#info").insertAdjacentHTML(
      "beforeend",
      "<details><summary>Stage times and ride data</summary>" +
        report(r, clock) +
        performanceReport() +
        "</details>",
    );
  $("#resume").textContent = r
    ? r.p.finish
      ? practice
        ? "Try again"
        : "Race again"
      : "Resume"
    : "Got it";
  $("#quit").textContent = practice
    ? "Full stage menu"
    : r?.p.finish
      ? "Stage menu"
      : exitLabel();
  $("#quit").hidden = !r;
  dlg.showModal();
  dlg.scrollTop = 0;
}
$("#pause").onclick = $("#help").onclick = stop;
dlg.oncancel = (e) => {
  e.preventDefault();
  if (r?.p.finish) return;
  $("#resume").click();
};
$("#resume").onclick = () => {
  dlg.close();
  if (r) {
    if (r.p.finish) {
      closeResults?.();
      closeResults = undefined;
      r = freshRace();
      r.weather = Number($("#weather").value);
      r.wind = Number($("#wind").value);
    }
    run();
  }
};
$("#quit").onclick = () => {
  if (practice) return location.assign("./");
  if (!save() && !r.p.finish) {
    $("#save-warning").scrollIntoView({ block: "nearest" });
    return;
  }
  leaving = true;
  location.reload();
};
$("#discard").onclick = () => {
  if (!saveError || !r || r.p.finish || practice) return;
  leaving = true;
  location.reload();
};
$("#rate").onclick = () => {
  rate = rate === 1 ? 4 : rate === 4 ? 12 : rate === 12 ? 30 : 1;
  $("#rate").textContent = rate + "×";
};
// Each pointer and keyboard key releases only its own hold.
function release(source) {
  const code = owners.get(source);
  if (!owners.delete(source)) return;
  for (const held of owners.values()) if (held === code) return;
  keys.delete(code);
}
function press(source, code, expected) {
  if (!playing || owners.has(source)) return;
  owners.set(source, code);
  if (keys.has(code)) return;
  if (
    code === "ArrowLeft" ||
    code === "ArrowRight" ||
    code === "KeyW" ||
    code === "KeyA"
  )
    line.reset();
  keys.add(code);
  if (code === "ArrowLeft" || code === "ArrowRight" || code === "Space" || code === "KeyX")
    tapped.add(code);
  if (code === "KeyC") {
    camera.selectedIndex = (camera.selectedIndex + 1) % camera.options.length;
    camera.onchange();
    return;
  }
  if (code === "KeyL") return;
  r.action(code === "KeyX" ? "Space" : code, expected);
  if (code === "ArrowUp" || code === "ArrowDown")
    r.power = clamp(r.power + (code === "ArrowUp" ? 10 : -10), 0, 720);
}
// Map only physical keyboard events. Touch buttons retain their action IDs.
const desktop = {
  KeyW: "ArrowUp", KeyS: "ArrowDown", KeyA: "ArrowLeft", KeyD: "ArrowRight",
  KeyQ: "KeyW", KeyE: "KeyA", KeyH: "KeyD",
  ShiftLeft: "Sprint", ShiftRight: "Sprint",
};
window.onkeydown = (e) => {
  if (e.code === "KeyG" && (playing || radio.open)) {
    e.preventDefault();
    if (!e.repeat) radio.open ? closeRadio() : openRadio();
  } else if (e.code === "Escape" && playing) {
    e.preventDefault();
    stop();
  } else if (playing) {
    e.preventDefault();
    press(e.code, desktop[e.code] ?? e.code);
  }
};
window.onkeyup = (e) => release(e.code);
const buttons = [...document.querySelectorAll("[data-code]")];
for (let b of buttons) {
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    press(
      e.pointerId,
      b.dataset.code,
      b.id === "bridge" ? Number(b.dataset.target) : undefined,
    );
  };
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      (e) => release(e.pointerId);
  b.oncontextmenu = (e) => e.preventDefault();
}
window.onblur = () => {
  if (playing) stop();
};
document.onvisibilitychange = () => {
  if (document.hidden && playing) stop();
};
const hudText = new Map();
function updateHTML(key, value) {
  if (hudText.get(key) === value) return;
  $(key).innerHTML = value;
  hudText.set(key, value);
}
const mark = $("#mark");
const displayPursuit = pursuitMarker(mark),
  trackPursuit = pursuitTracker();
function coverMarked() {
  if (!playing || mark.hidden || mark.disabled || r.rear || r.bridgeId !== null)
    return;
  r.action("KeyA", Number(mark.dataset.target));
}
mark.onpointerdown = (e) => {
  if (e.button === 0) coverMarked();
};
mark.onclick = (e) => {
  if (e.detail === 0) coverMarked();
};
let next = 0,
  lastAction = -1,
  lastOfferGap = null;
function windLine(p) {
  const air = airflow(p.s, p.v, r.wind);
  const { head, side } = air;
  const angle = Math.round((Math.atan2(side, -head) * 180) / Math.PI);
  let hint = r.windHint(air);
  if (p.draft >= 0.30 && hint.startsWith("Sit ")) hint = "Sheltered";
  return `<small class="wind"><svg aria-hidden="true" viewBox="0 0 20 20" style="transform:rotate(${angle}deg)"><path d="M10 1L18 18L10 14L2 18Z"/></svg>Wind ${Math.round(3.6 * Math.hypot(head, side))} km/h · ${hint}</small>`;
}
function brakeDemand(inputs) {
  return inputs.has("Space") ? 1 : inputs.has("KeyX") ? 0.25 : 0;
}
function frame(now) {
  if (!playing) return;
  const elapsed = Math.max(0, (now - last) / 1000);
  // The first rendered frame can take seconds on a cold GPU. Show each
  // count before advancing and keep preparation time off the race clock.
  const before = r.countdown;
  const shown = previousFrame === undefined ? 0 : Math.min(0.9, elapsed);
  const waiting = starting(shown);
  const active = before && !waiting ? shown - before : elapsed;
  let dt = Math.max(0.001, Math.min(0.25, active));
  if (previousFrame !== undefined && now > previousFrame)
    intervals[frames++ % intervals.length] = now - previousFrame;
  previousFrame = now;
  last = now;
  r.steer = +keys.has("ArrowRight") - keys.has("ArrowLeft");
  r.brake = Math.max(brakeDemand(keys), line.braking);
  r.sprinting = keys.has("Sprint");
  r.power = clamp(
    r.power + dt * 130 * clamp(+keys.has("ArrowUp") - keys.has("ArrowDown") + line.effort, -1, 1),
    0,
    720,
  );
  let steps = Math.ceil((dt * rate) / 0.1);
  // Apply an otherwise missed tap for one physics step only, even at 30×.
  const steer = r.steer,
    brake = r.brake;
  if (!steer) r.steer = +tapped.has("ArrowRight") - tapped.has("ArrowLeft");
  r.brake = Math.max(brake, brakeDemand(tapped));
  tapped.clear();
  if (!waiting) r.tick((dt * rate) / steps);
  r.steer = steer;
  r.brake = brake;
  if (!waiting) {
    for (let i = 1; i < steps; i++) {
      // Preserve the line through bends even at 30x. Only the final draw
      // uploads the snow mask, regardless of the number of simulation steps.
      if (r.weather === 2) draw.sampleSnow(r);
      r.tick((dt * rate) / steps);
    }
  }
  const rear = keys.has("KeyL");
  if (!!r.rear !== rear) {
    r.rear = rear;
    $("#rear").setAttribute("aria-pressed", String(rear));
  }
  const target = r.bridgeTarget();
  const cue = trackPursuit(r, target);
  const point = draw(r, dt, true, cue?.id ?? null);
  displayPursuit(cue, point, innerWidth, innerHeight);
  const actionKey = target
    ? target.id * 4 +
      Number(!!target.attacking) +
      2 * Number(r.bridgeId !== null)
    : -1;
  // Keep an actionable rider marker and the Bridge button in sync at 30×.
  if (cue?.state === "bridge" && cue.gap !== lastOfferGap) next = 0;
  lastOfferGap = cue?.state === "bridge" ? cue.gap : null;
  if (actionKey !== lastAction) {
    lastAction = actionKey;
    next = 0;
  }
  let p = r.p;
  if (now >= next || p.finish)
    r.shelterBand = r.wind ? r.draftGuide(airflow(p.s, p.v, r.wind)) : null;
  line.update();
  if (on) {
    bikeAudio.update(r);
    cheer(crowdLevel(p.s));
  }
  if (now - lastSave > 15000) {
    save();
    lastSave = now;
  }
  if (now >= next || p.finish) {
    const { job, supply, mission } = r.support();
    next = now + 80;
    updateNavigation(r, now);
    telemetry(r, now);
    updateHTML(
      "#numbers",
      `<span style="color:#ffda16">${r.rank}/176</span>　${r.practiceEnd || p.s >= 64000 ? Math.max(0, Math.ceil((r.practiceEnd ?? 65000) - p.s)) + " m" : (65 - p.s / 1000).toFixed(1) + " km"} left　${clock(r.time)}`,
    );
    $("#progress").style.width =
      (practice ? (p.s - r.practiceStart) / 3 : p.s / 650) + "%";
    const gear = gears[p.gear];
    const effortCue = r.brake
      ? `<b class="thumb-brake">Brake ${Math.round(r.brake * 100)}%</b>`
      : line.effort
        ? '<b class="thumb-effort">' + (line.effort > 0 ? '↑' : '↓') + '</b>'
        : r.sprinting ? 'Sprint' : 'Set';
    updateHTML(
      "#speed",
      `${(p.v * 3.6).toFixed(1)} km/h　${Math.round(p.watts)} W<span class="cadence">　${Math.round(p.rpm ?? 0)} rpm</span>${gear ? `<span class="ratio" title="Automatic gearing">　${gear.front}×${gear.rear}</span>` : ""}<small>${(grade(p.s) * 100).toFixed(1)}% · ${Math.round(at(p.s))} m · Draft ${Math.round(p.draft * 100)}%</small>${r.wind ? windLine(p) : ""}`,
    );
    updateHTML(
      "#meters",
      `Water ${Math.round(availableWater(r) * 100)}%${r.pendingWater ? "↑" : ""}　Fuel ${Math.round(availableFood(r) * 100)}%${r.pendingFood ? "↑" : ""}<br>Reserve ${Math.round(p.reserve * 100)}%　${effortCue} ${Math.round(r.sprinting && !r.brake ? 720 : r.power)} W${r.wind && !r.rear && r.bridgeId == null ? draftMeter(r.shelterBand, p.x) : ""}`,
    );
    const nutrition = nutritionCue(r);
    $("#notice").textContent = r.msg || nutrition || (saveError ? "Unsaved ride · Pause for details" : "");
    for (let b of buttons) {
      let k = b.dataset.code;
      b.classList.toggle(
        "needed",
        (k === "KeyD" && nutrition === "Drink now") ||
          (k === "KeyF" && nutrition === "Eat a gel") ||
          (k === "KeyB" && nutrition.endsWith("request supplies")),
      );
      b.classList.toggle(
        "active",
        k === "KeyW"
          ? r.followId !== null
          : k === "KeyT"
            ? r.tuck
            : k === "KeyR"
              ? job === "pace"
              : k === "KeyB"
                ? job === "supply"
                : keys.has(k),
      );
      if (k === "KeyA") {
        const active = r.bridgeId !== null;
        b.hidden = !target;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
        if (target) {
          const bib = target.id === 16 ? 1 : target.id + 1;
          const gap = Math.max(0, Math.round(target.s - p.s));
          b.dataset.target = target.id;
          b.textContent =
            (active ? "Cancel" : target.attacking ? "Cover" : "Bridge") +
            " #" +
            bib +
            " · " +
            gap +
            " m";
          b.setAttribute(
            "aria-label",
            active
              ? "Cancel chase"
              : "Chase rider " + bib + " at up to 580 watts",
          );
        }
      }
      if (k === "KeyW") {
        const active = r.followId !== null;
        b.setAttribute("aria-pressed", String(active));
        b.textContent = active
          ? "#" + (r.followId === 16 ? 1 : r.followId + 1)
          : "Wheel";
      }
      if (k === "KeyR" || k === "KeyB") {
        b.setAttribute(
          "aria-pressed",
          String(job === (k === "KeyB" ? "supply" : "pace")),
        );
        if (k === "KeyB") {
          b.textContent = mission ? "Cancel" : "Supply " + supply;
          b.setAttribute(
            "aria-label",
            mission
              ? "Cancel supply request"
              : "Request supplies, " + supply + " deliveries left",
          );
        }
      }
      if (k === "KeyD" || k === "KeyF")
        b.textContent = k === "KeyD" ? "Drink " + r.bottles : "Gel " + r.gels;
    }
  }
  if (p.finish) {
    if (!r.practiceEnd)
      r.rank =
        r.group.filter((q) => q.finish && q.finish < p.finish).length + 1;
    stop();
  } else frameID = requestAnimationFrame(frame);
}
function run() {
  r.camera = camera.value;
  $("#rear").setAttribute("aria-pressed", "false");
  starting(0);
  previousFrame = undefined;
  frames = 0;
  last = performance.now();
  if (on) {
    clearTimeout(audioIdle);
    audio.resume();
  }
  playing = true;
  frameID = requestAnimationFrame(frame);
}
for (const control of document.querySelectorAll("nav button"))
  control.disabled = false;
const start = $("#start");
if (practice) practiceMenu($, at, descending, crosswind);
start.disabled = false;
start.onclick = () => begin(null);
async function begin(snapshot) {
  // Unlock audio during the start gesture before awaiting the WebGL scene.
  if (on) {
    clearTimeout(audioIdle);
    audio.resume();
  }
  const resume = $("#continue");
  if (resume) resume.hidden = true;
  $("#help").disabled = true;
  start.disabled = true;
  start.setAttribute("aria-busy", "true");
  start.textContent = "Preparing stage…";
  start.style.setProperty("--progress", "0%");
  function progress(done, total) {
    if (!start.disabled) return;
    start.style.setProperty(
      "--progress",
      (100 * (done + 1)) / (total + 2) + "%",
    );
    start.textContent =
      done === total
        ? "Building peloton…"
        : "Loading course · " + done + " / " + total;
  }
  try {
    const engine = await view;
    const nextRace = snapshot ? race(snapshot) : freshRace();
    if (!snapshot) {
      nextRace.weather = Number($("#weather").value);
      nextRace.wind = Number($("#wind").value);
    }
    nextRace.camera = camera.value;
    draw = await engine.create(
      graphics.value,
      nextRace.weather ? 901 : nextRace.p.s,
      progress,
    );
    draw(nextRace, 0.016);
    // Commit the race only once the first frame is ready. A failed fresh
    // start must leave the existing checkpoint intact, including on pagehide.
    r = nextRace;
    $("#weather").value = r.weather;
    $("#wind").value = r.wind;
    save();
    for (let el of document.querySelectorAll("main,header,footer,#cover"))
      el.hidden = true;
    $("#hud").hidden = false;
    run();
  } catch (error) {
    console.error(error);
    quietSound();
    // Reload clears failed module requests, partial GPU state and workers.
    // Retry a requested Continue only if the checkpoint is still present.
    const reason =
      error.message === "WebGL 2 required" ? error.message : "Load failed";
    start.textContent = reason + (snapshot ? " · Retry" : " · Reload");
    start.disabled = false;
    start.onclick = () => {
      if (snapshot)
        history.replaceState({ ...history.state, retryContinue: true }, "");
      location.reload();
    };
  } finally {
    start.removeAttribute("aria-busy");
  }
}
if (history.state?.retryContinue) {
  const { retryContinue, ...rest } = history.state;
  history.replaceState(rest, "");
  $("#continue")?.click();
}
