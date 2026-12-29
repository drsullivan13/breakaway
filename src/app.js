import { raceNotice } from "./sim/team-support.js";
import { frameRiders } from "./sim/field-order.js";
import { stageSave, periodicSave } from "./stage/stage-save.js";
import { frameHistory, physicsSteps, raceClock } from "./input/race-clock.js";
import { raceControls, raceInputs } from "./input/race-controls.js";
import { windPractice, windResult } from "./practice/wind-practice.js";
import { raceReadouts } from "./ui/race-readouts.js";
import { sprintPractice } from "./practice/finish-practice.js";
import { practiceMenu } from "./ui/practice-menu.js";
import { descentPractice, descentResult } from "./practice/descent-practice.js";
const params = new URLSearchParams(location.search);
const drill = params.get("practice");
const descending = drill === "descent",
  crosswind = drill === "wind",
  practice = descending || crosswind || drill === "finish";
import { nutritionCue } from "./sim/nutrition.js";
import { results } from "./ui/results.js";
import { touchPad } from "./input/touch-pad.js";
import { lineControl } from "./input/line-control.js";
import { radioPanel } from "./ui/radio.js";
import { pursuitMarker, pursuitTracker } from "./ui/pursuit.js";
import { raceSound } from "./audio/race-sound.js";
import { dashboard, performanceReport, report } from "./ui/telemetry.js";
const telemetry = dashboard(document.querySelector("#raceboard"));
import { navigatorFor } from "./ui/navigation.js";
const updateNavigation = navigatorFor(document.getElementById("navigation"));
import { stageOverview } from "./stage/stage-profile.js";
import { race, clamp } from "./race.js";
const $ = (s) => document.querySelector(s);
if (practice) practiceMenu($, drill);
else $("#profile").innerHTML = stageOverview();
let r,
  draw,
  last,
  playing = false,
  rate = 1;
const keys = raceInputs();
const line = lineControl($("#hud"), $("#line-guide"), () =>
  playing && !keys.has("ArrowLeft") && !keys.has("ArrowRight") ? r : null,
  keys.timing, keys.thumbBrake, keys.thumbEffort, keys.thumbSprint, $("#stick"),
);
const view = import("./engine.js");
// Report a preload failure when Start or Continue is selected.
view.catch(() => {});
let saveError = "",
  leaving = false,
  frameID;
const stage = stageSave();
const autosave = periodicSave(save);
if (!practice) {
  const loaded = stage.load();
  if (loaded) {
    const { saved, player } = loaded;
    const button = document.createElement("button");
    button.textContent = "Continue · " + (player.s / 1000).toFixed(1) + " km";
    button.id = "continue";
    button.onclick = () => begin(saved);
    $("#start").after(button);
  }
}
function save(unchanged = false) {
  if (practice || !r || leaving) return true;
  const failure = stage.write(r, unchanged);
  if (failure !== saveError || (failure && r.p.finish)) {
    saveError = failure;
    const warning = $("#save-warning");
    warning.hidden = !failure;
    warning.textContent = failure;
    $("#discard").hidden = !failure || !!r.p.finish;
    if (!r.p.finish) $("#quit").textContent = exitLabel();
  }
  return !failure;
}
function exitLabel() {
  return saveError ? "Retry save and exit" : "Save and exit";
}
// Pausing already captured the field. Weather and team changes save
// immediately, so a paused exit only needs to retry or check for conflicts.
function saveOnExit() {
  return save(!playing);
}
const dlg = $("dialog"),
  clock = (t) =>
    [t / 3600, (t / 60) % 60, t % 60]
      .map((v) => String(Math.floor(v)).padStart(2, "0"))
      .join(":");
const sound = raceSound($("#sound"), $("#mix"), () => playing);
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.();
if (!document.fullscreenEnabled) $("#full").hidden = true;
const refreshReadouts = raceReadouts(
  $("#numbers"), $("#progress"), $("#speed"), $("#meters"), clock,
);
const layout = $("#touch-layout");
const touchDevice = navigator.maxTouchPoints > 0;
const pad = touchDevice ? touchPad($("#hud"), crosswind, onTap) : null;
// Old clients saved "both" for the original button grid. Start those
// riders on the stick too, and keep an explicit return to the grid.
if (touchDevice) {
  layout.value = "pad";
  try {
    const saved = localStorage.getItem("breakaway-touch");
    if (saved === "thumb" || saved === "buttons") layout.value = saved;
  } catch {}
  pad.layout(layout.value);
}
layout.onchange = () => {
  line.reset();
  pad?.layout(layout.value);
  if (dlg.open && !r?.p.finish) showPause();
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
const requestedWeather = params.get("weather");
if (requestedWeather === "rain" || requestedWeather === "snow")
  $("#weather").value = requestedWeather === "rain" ? "1" : "2";
const requestedCamera = params.get("camera");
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
  const wind = Number($("#wind").value);
  const fresh = practice ? race() : race(null, departure.value);
  fresh.weather = Number($("#weather").value);
  if (crosswind) windPractice(fresh, wind);
  else if (descending) {
    descentPractice(fresh);
    fresh.countdown = 3;
  } else if (practice) sprintPractice(fresh);
  else fresh.countdown = fresh.grid ? 3 : 0;
  fresh.wind = wind;
  fresh.direct = true;
  return fresh;
}
let lastSignal = -1;
function starting(dt) {
  if (r.countdown > 0) r.countdown = Math.max(0, r.countdown - dt);
  const value = (r.grid || descending) && r.time < 0.8 ? Math.ceil(r.countdown) : -1;
  if (value !== lastSignal) {
    lastSignal = value;
    signal.hidden = value < 0;
    if (value >= 0) {
      signal.classList.toggle("go", value === 0);
      signal.querySelector("strong").textContent = value || "GO";
      signal.querySelector("span").textContent = value
        ? descending ? "DESCENT" : "GRID START"
        : "DÉPART";
      signal.querySelector("small").textContent = descending
        ? value ? "Steer left" : "300 m"
        : value ? "Set effort" : "65 km";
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
const riderBuffer = [];
const simulation = raceClock();
const historyWindow = frameHistory();
let firstFrame;
function suspend() {
  cancelAnimationFrame(frameID);
  riderBuffer.length = 0;
  autosave.stop();
  save();
  playing = false;
  pad?.close();
  line.reset();
  keys.clear();
  if (r) r.sprinting = false;
  sound.pause();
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
  run();
}
onTap($("#radio-open"), openRadio);
onTap($("#pad-talk button"), openRadio);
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
  showPause();
}
function showPause() {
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
  else if (pad?.enabled)
    $("#info").innerHTML = `<div class="pad-help"><p><b>Left stick</b> Steer left or right. Push up to add effort or down to ease off. Push to the top to sprint or the bottom to brake. Release to return to your pace.</p>
    <p><b>Right buttons</b> Tap Wheel to follow or release a rider. Hold Back to look behind you. Tap Fuel for a drink or gel, or Talk for team radio.</p>
    <p>The bar under your speed shows sprint reserve. Tap ••• for tuck, team orders, race details and time controls.</p></div>`;
  else
    $("#info").innerHTML = `
 ${crosswind ? "Keep the yellow dot inside the teal band to get at least 30% draft. Try steering first, then use Wheel to compare." : descending ? "Brake before the hairpin. Steer with A/D or the arrows. Hold W or ↑ to accelerate. Q selects a wheel to follow." : practice ? "Use + and − to adjust effort. Save enough energy to pass before the line." : "On the standing grid, use + and − to set your effort before the countdown ends. The clock starts at GO."} Drag left or right to steer. Drag farther to lean harder. Return to the starting point or lift to release the bars. The white marker shows steering input and the yellow dot shows your road position. On touchscreens, slide up to raise effort. Push farther up and hold to sprint. Lift to return to your previous effort. Slide down to ease off or pull farther down to brake. The brake pull shortens near the bottom of the screen. Slide back to the starting point to release the brake without cutting effort. With a mouse, drag down to brake. A longer pull applies more pressure. Lift to release the brake and hold your effort setting.<p>Steer <kbd>A D · ← →</kbd></p><p>Adjust effort <kbd>W S · ↑ ↓</kbd></p><p>Sprint <kbd>Hold Shift</kbd></p><p>Light brake <kbd>X</kbd></p><p>Full brake <kbd>Space</kbd></p><p>Follow or release a wheel <kbd>Q</kbd></p><p>Bridge or cancel a chase <kbd>E</kbd></p><p>Aero tuck · 220 W cap <kbd>T</kbd></p><p>Drink / Eat gel <kbd>H / F</kbd></p><p>Call or release pacer <kbd>R</kbd></p><p>Request or cancel supplies <kbd>B</kbd></p><p>Team radio <kbd>G</kbd></p><p>Pause <kbd>Esc</kbd></p>
 Gears shift automatically. Tap Radio to check your gear, see group gaps and choose a teammate. Gaps are measured between groups. Press C to change camera. Side tracking follows you from the clearer side and pulls back in traffic. Hold L or the eye button to look back. Steering stays relative to your bike. Wind varies with altitude. The arrow shows where the air blows relative to you. Draft shows the reduction in air resistance. Radio estimates the extra watts you would need to ride solo at the same speed. The yellow dot is your line across the road. The teal band marks at least 30% draft behind the indicated bib at your current gap. In calm conditions the band appears when a drafting line is available. Traffic can narrow it. Sit just behind and to the indicated side of the rider ahead. Wheel follows the shelter and prioritizes your pacer when in reach. Wheel respects your set power. If Losing wheel appears, raise effort to stay with the rider. Tap Gap opening to start a chase. Tap a red Attack or Sprint label or press E to cover the move. Closing means you are gaining on the rider. Bridge spends reserve at up to 580 W for 38 seconds, then returns to your setting. It follows the wheel if you catch it. For supplies, hold a steady line until the handoff finishes. Steer or brake to release. Drink and eat early. ↑ beside Water or Fuel means absorption is in progress. Radio shows the time remaining. Stay below 337 W to recover. On descents, the turn arrow counts down to the apex. The speed below it is the target for your current line and weather. The countdown estimates when to start braking. Brake now is a cue for you to slow down. Braking means the brakes are engaged. The target turns teal when your speed is at or below it. You control corner braking unless you select Wheel or Bridge. The bike still slows for collision risks. A light brush with the verge lets you keep riding. Hard or sustained contact brings you to a stop. Tap 1× to speed up time.`;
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
        performanceReport(historyWindow.summary(), $("canvas")) +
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
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
$("#help").onclick = stop;
// A mobile browser can suppress or retarget clicks after a drag, or
// while the steering thumb is down. Match the release to its own press.
// Native scrolling cancels the pointer and releases capture automatically.
function onTap(button, action, enabled = () => true) {
  button.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" && enabled())
      button.setPointerCapture(event.pointerId);
  });
  button.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "touch" || !button.hasPointerCapture(event.pointerId) || !enabled())
      return;
    if (button.contains(document.elementFromPoint(event.clientX, event.clientY)))
      action(event);
  });
  button.onclick = (event) => {
    const touchClick =
      event.pointerType === "touch" ||
      event.sourceCapabilities?.firesTouchEvents ||
      (!event.pointerType && touchDevice);
    if ((!event.detail || !touchClick) && enabled()) action(event);
  };
}
onTap($("#pause"), stop, () => playing);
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
      setRate(1);
      trackPursuit = pursuitTracker();
      draw.resetRide();
      save();
    }
    run();
  }
};
$("#quit").onclick = () => {
  if (practice) return location.assign("./");
  if (!saveOnExit() && !r.p.finish) {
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
function setRate(value) {
  rate = value;
  $("#rate").textContent = rate + "×";
  pad?.setRate(rate);
}
onTap($("#rate"), () =>
  setRate(rate === 1 ? 4 : rate === 4 ? 12 : rate === 12 ? 30 : 1),
);
function press(source, code, expected, time) {
  if (!playing || !keys.press(source, code, time)) return;
  if (
    code === "ArrowLeft" ||
    code === "ArrowRight" ||
    code === "KeyW" ||
    code === "KeyA"
  )
    line.reset();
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
    if (e.repeat) return;
    if (radio.open) closeRadio();
    else openRadio();
  } else if (e.code === "Escape" && playing) {
    e.preventDefault();
    stop();
  } else if (playing) {
    e.preventDefault();
    if (!e.repeat) press(e.code, desktop[e.code] ?? e.code, undefined, e.timeStamp);
  }
};
window.onkeyup = (e) => keys.release(e.code, e.timeStamp);
const buttons = [...document.querySelectorAll("[data-code]")];
const refreshControls = raceControls(buttons, $("#notice"));
for (let b of buttons) {
  const code = b.dataset.code;
  const target = () => b.id === "bridge" ? Number(b.dataset.target) : undefined;
  const inMenu = () => pad?.enabled && b.closest("#pad-drawer, #fuel-options");
  b.onpointerdown = (e) => {
    // Let the browser distinguish taps from scrolling the race menu.
    if (inMenu()) return;
    b.setPointerCapture(e.pointerId);
    press(e.pointerId, code, target(), e.timeStamp);
  };
  if (pad && (b.closest("#actions, #fuel-options") || b.id === "bridge")) {
    onTap(b, (e) => {
      press(b, code, target(), e.timeStamp);
      keys.release(b, e.timeStamp);
      pad.close();
    }, inMenu);
  }
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      (e) => keys.release(e.pointerId, e.timeStamp);
  b.oncontextmenu = (e) => e.preventDefault();
}
// A tab can lose focus while the renderer is still loading. Remember
// that interruption even when the user returns before the assets arrive.
let loading = false,
  interrupted = false;
function deactivate() {
  if (playing) stop();
  else if (loading && !interrupted) {
    interrupted = true;
    sound.pause();
  }
}
// A phone can lose window focus during a touch without leaving the race.
// Backgrounding is handled by visibilitychange and pagehide below.
window.addEventListener("blur", () => {
  if (!matchMedia("(pointer: coarse)").matches || document.hidden) deactivate();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) deactivate();
});
window.addEventListener("pagehide", (event) => {
  // pagehide can arrive before blur. A departing page needs a checkpoint,
  // but only a cached page can return to the pause menu.
  if (playing && !event.persisted) return suspend();
  if (!playing) saveOnExit();
  deactivate();
});
async function waitForVisibility() {
  while (document.hidden) {
    deactivate();
    await new Promise((resolve) =>
      document.addEventListener("visibilitychange", resolve, { once: true }),
    );
  }
}
const mark = $("#mark");
const displayPursuit = pursuitMarker(mark);
let trackPursuit = pursuitTracker();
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
function frame(now) {
  if (!playing) return;
  const elapsed = Math.max(0, (now - last) / 1000);
  // The first rendered frame can take seconds on a cold GPU. Show each
  // count before advancing and keep preparation time off the race clock.
  const before = r.countdown;
  const shown = firstFrame ? 0 : Math.min(0.9, elapsed);
  const waiting = starting(shown);
  const active = before && !waiting ? shown - before : elapsed;
  // Smooth the view separately from the time covered by the wheels.
  const dt = Math.max(0.001, Math.min(0.25, active));
  const simulated = waiting ? 0 : simulation.advance(active, rate);
  if (firstFrame) simulation.reset();
  else if (!before) historyWindow.record(elapsed, rate, simulated);
  firstFrame = false;
  last = now;
  const pulse = line.sample();
  // Keep held effort on wall time through ordinary slow frames without
  // charging catch-up time twice or replaying an extended interruption.
  const effortTime = active > 0.25 && active <= 1 ? Math.min(active, 0.75) : dt;
  r.power = keys.adjustPower(r.power, now, effortTime, pulse?.effort, simulated);
  const steps = physicsSteps(simulated, rate);
  const step = simulated / steps;
  keys.firstStep(r, step, line.braking, pulse, line.sprinting, now, rate === 1 ? simulated : 0);
  for (let i = 1; i < steps; i++) {
    // Preserve the line through bends even at 30x. Only the final draw
    // uploads the snow mask, regardless of the number of simulation steps.
    if (r.weather === 2) draw.sampleSnow(r);
    keys.tick(r, step);
  }
  r.steerTiming = r.brakeTiming = null;
  const rear = keys.has("KeyL");
  if (!!r.rear !== rear) {
    r.rear = rear;
    $("#rear").setAttribute("aria-pressed", String(rear));
  }
  const riders = frameRiders(r, riderBuffer);
  const target = r.bridgeTarget(riders);
  const team = r.support();
  const cue = trackPursuit(r, target, riders, team);
  const point = draw(r, dt, true, cue?.id ?? null, team, riders);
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
  const p = r.p;
  const refresh = now >= next || p.finish;
  const reading = refresh && refreshReadouts(r, line.effort, riders, pad?.enabled);
  line.update();
  sound.update(r, draw.impact, riders, rate);
  if (refresh) {
    next = now + 80;
    const compact = pad?.compact;
    if (pad?.enabled) pad.update(r);
    updateNavigation(r, now, riders, compact);
    if (!compact) telemetry(r, now, team, reading);
    const nutrition = nutritionCue(r, team, reading.stores);
    const message = raceNotice(r, team, nutrition) || (saveError ? "Unsaved ride · Pause for details" : "");
    refreshControls(r, keys, target, team, nutrition, message);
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
  firstFrame = true;
  next = 0;
  simulation.reset();
  historyWindow.reset();
  last = performance.now();
  sound.resume();
  playing = true;
  if (!practice) autosave.start();
  frameID = requestAnimationFrame(frame);
}
for (const control of document.querySelectorAll("nav button"))
  control.disabled = false;
const start = $("#start");
start.disabled = false;
start.onclick = () => begin(null);
async function begin(snapshot) {
  if (loading) return;
  loading = true;
  interrupted = false;
  // Unlock audio during the start gesture before awaiting the WebGL scene.
  sound.resume();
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
    await waitForVisibility();
    const nextRace = snapshot ? race(snapshot) : freshRace();
    nextRace.camera = camera.value;
    if (snapshot) nextRace.direct = true;
    draw = await engine.create(
      graphics.value,
      nextRace.weather ? 901 : nextRace.p.s,
      progress,
    );
    await waitForVisibility();
    draw(nextRace, 0.016);
    // Commit the race only once the first frame is ready. A failed fresh
    // start must leave the existing checkpoint intact, including on pagehide.
    r = nextRace;
    // Drop the menu handler and its parsed copy of the previous field.
    resume?.remove();
    $("#weather").value = r.weather;
    $("#wind").value = r.wind;
    // Continue has not advanced the simulation. Check for another tab's
    // write during loading without serializing the same field again.
    save(!!snapshot);
    for (let el of document.querySelectorAll("main,header,footer,#cover"))
      el.hidden = true;
    $("#hud").hidden = false;
    if (interrupted) showPause();
    else run();
  } catch (error) {
    console.error(error);
    sound.pause();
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
    loading = false;
    start.removeAttribute("aria-busy");
  }
}
if (history.state?.retryContinue) {
  const { retryContinue, ...rest } = history.state;
  history.replaceState(rest, "");
  $("#continue")?.click();
}
