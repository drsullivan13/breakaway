import { inputTiming } from "./input-timing.js";
import { bib } from "../sim/teams.js";

// A physical key and a pointer can own the same action. Only the first
// press fires it, and the last release ends the hold.
export function raceInputs() {
  const timing = inputTiming(), brakeTiming = inputTiming();
  const effortTiming = inputTiming(), sprintTiming = inputTiming();
  let sprintFrame = null, pushingSprint = false;
  let thumb = 0, push = 0;
  const sources = new Map();
  const holds = new Map();
  const has = (code) => holds.has(code);
  let leftTap = false,
    rightTap = false,
    brakeTap = 0,
    sprintTap = false;

  function pressure() {
    return Math.max(thumb, has("Space") ? 1 : has("KeyX") ? 0.25 : 0);
  }

  function thumbBrake(value, time) {
    thumb = value;
    // Cancellation, resize and changing control source discard a drag.
    if (Number.isFinite(time)) brakeTiming.change(pressure(), time);
    else brakeTiming.reset();
  }

  function thumbSprint(value, time) {
    pushingSprint = value;
    if (Number.isFinite(time)) sprintTiming.change(+(value || has("Sprint")), time);
    else sprintTiming.reset();
  }

  function effort() {
    return Math.max(-1, Math.min(1, +has("ArrowUp") - has("ArrowDown") + push));
  }

  function thumbEffort(value, time) {
    push = value;
    if (Number.isFinite(time)) effortTiming.change(effort(), time);
    else effortTiming.reset();
  }

  // Map physics time back to the presentation interval once per frame.
  // A held key or drag adjusts the setting at 360 W per real second.
  let effortFrame, effortScale = 0, effortRate = 0, meanPower = 0;
  function adjustPower(power, now, dt, flick = 0, simulated = 0) {
    const held = effort();
    effortFrame = effortTiming.frame(held, now, dt);
    effortRate = 360 * held;
    if (!effortFrame && flick)
      power = Math.max(0, Math.min(720, power + 10 * flick));
    effortScale = simulated && (held || effortFrame) ? dt / simulated : 0;
    return simulated || !dt ? power : advanceEffort(power, dt);
  }

  // Integrate each ramp up to the power limit, then hold that limit.
  // Reversals share the same timeline across all steps and sprint splits.
  function advanceEffort(power, dt) {
    let work = 0;
    const start = effortFrame?.elapsed ?? 0;
    for (let t = 0; t < dt;) {
      const h = effortFrame ? Math.min(dt - t, effortFrame.sample(start + t)) : dt;
      const rate = effortFrame ? 360 * effortFrame.value : effortRate;
      const wanted = power + rate * h;
      const next = Math.max(0, Math.min(720, wanted));
      const ramp = next === wanted ? h : (next - power) / rate;
      work += h * next - 0.5 * ramp * (next - power);
      power = next;
      t += h;
    }
    if (effortFrame) effortFrame.elapsed += dt;
    meanPower = work / dt;
    return power;
  }

  function ride(r, step) {
    if (!effortScale) return r.tick(step);
    const end = advanceEffort(r.power, step * effortScale);
    r.power = meanPower;
    r.tick(step);
    r.power = end;
  }

  function record(code, time) {
    if (code === "Sprint")
      sprintTiming.change(+(pushingSprint || has("Sprint")), time);
    if (code === "ArrowUp" || code === "ArrowDown")
      effortTiming.change(effort(), time);
    if (code === "ArrowLeft" || code === "ArrowRight")
      timing.change(+has("ArrowRight") - has("ArrowLeft"), time);
    if (code === "Space" || code === "KeyX")
      brakeTiming.change(pressure(), time);
  }

  function press(source, code, time) {
    if (sources.has(source)) return false;
    sources.set(source, code);
    const count = holds.get(code) ?? 0;
    holds.set(code, count + 1);
    if (count) return false;
    record(code, time);
    if (code === "ArrowLeft") leftTap = true;
    if (code === "ArrowRight") rightTap = true;
    if (code === "Space") brakeTap = 1;
    if (code === "KeyX") brakeTap = Math.max(brakeTap, 0.25);
    if (code === "Sprint") sprintTap = true;
    return true;
  }

  function release(source, time) {
    const code = sources.get(source);
    if (!sources.delete(source)) return;
    const count = holds.get(code);
    if (count === 1) {
      holds.delete(code);
      record(code, time);
    } else holds.set(code, count - 1);
  }

  function clearTaps() {
    leftTap = rightTap = sprintTap = false;
    brakeTap = 0;
  }

  // Only split a tick on an actual sprint transition. Keep the stroke
  // ramp, freewheel engagement and work drawn from reserve in sync.
  function tick(r, step) {
    if (!sprintFrame) return ride(r, step);
    const held = r.sprinting;
    const end = sprintFrame.elapsed + step;
    while (sprintFrame.elapsed < end) {
      const next = sprintFrame.elapsed + sprintFrame.sample(sprintFrame.elapsed);
      r.sprinting = !!sprintFrame.value;
      // Snap roundoff at a step boundary to avoid a near-zero field update.
      const until = next < end - 1e-10 ? next : end;
      ride(r, until - sprintFrame.elapsed);
      sprintFrame.elapsed = until;
    }
    r.sprinting = held;
  }

  // Untimed taps and fast-forward get one step. Direct steering and braking at
  // 1× use the event times within the simulated interval.
  // A zero step during countdown consumes taps without moving the field.
  function firstStep(r, step, lever, pulse, dragSprint = false, now, seconds) {
    const left = has("ArrowLeft"),
      right = has("ArrowRight");
    const digital = left || right;
    const steer = digital ? +right - left : (r.pointerSteer ?? 0);
    r.steerTiming = timing.frame(steer, now, r.direct ? seconds : 0);
    thumb = lever;
    const brake = pressure();
    r.brakeTiming = brakeTiming.frame(brake, now, r.direct ? seconds : 0);
    pushingSprint = dragSprint;
    const sprint = pushingSprint || has("Sprint");
    sprintFrame = sprintTiming.frame(+sprint, now, seconds);
    if (step > 0) {
      // Mark a quick drag as analog for this step only. Otherwise the
      // assisted line controller would extend it to a 160 ms digital tap.
      const flick = !digital && r.pointerSteer == null && pulse?.steer;
      if (flick) r.pointerSteer = flick;
      r.steer = digital ? steer : (r.pointerSteer ?? (+rightTap - leftTap));
      r.brake = Math.max(brake, brakeTap, pulse?.brake ?? 0);
      r.sprinting = sprint || sprintTap || !!pulse?.sprint;
      tick(r, step);
      if (flick) r.pointerSteer = null;
    }
    clearTaps();
    r.steer = steer;
    r.brake = brake;
    r.sprinting = sprint;
  }

  function clear() {
    sources.clear();
    holds.clear();
    timing.reset();
    brakeTiming.reset();
    effortTiming.reset();
    effortFrame = null;
    effortScale = 0;
    sprintTiming.reset();
    pushingSprint = false;
    sprintFrame = null;
    thumb = push = 0;
    clearTaps();
  }
  return { has, press, release, clear, firstStep, tick, timing, thumbSprint, thumbBrake, thumbEffort, adjustPower };
}

// Only these controls have variable labels. Keep their last inputs so an
// unchanged HUD refresh needs no string formatting or DOM writes.
export function raceControls(buttons, noticeElement) {
  const byCode = Object.create(null);
  const held = [];
  const toggles = new Set(["KeyW", "KeyA", "KeyB", "KeyR", "KeyT"]);
  for (const button of buttons) {
    const code = button.dataset.code;
    const toggle = toggles.has(code);
    const entry = { button, code, active: toggle ? undefined : false };
    byCode[code] = entry;
    if (!toggle) held.push(entry);
  }
  function activate(entry, active, toggle = true) {
    if (entry.active === active) return;
    entry.active = active;
    entry.button.classList.toggle("active", active);
    if (toggle) entry.button.setAttribute("aria-pressed", String(active));
  }

  const bridge = byCode.KeyA.button;
  let previousId, previousAction, previousGap, previousFollow;
  let bottles, gels, supply, delivering, warning, notice;
  return function refresh(r, keys, target, team, nutrition, message) {
    if (notice !== message) {
      noticeElement.textContent = notice = message;
    }
    for (const entry of held) activate(entry, keys.has(entry.code), false);
    activate(byCode.KeyR, team.job === "pace");
    activate(byCode.KeyB, team.job === "supply");
    activate(byCode.KeyT, r.tuck);
    activate(byCode.KeyW, r.followId !== null);
    activate(byCode.KeyA, r.bridgeId !== null);

    if (warning !== nutrition) {
      warning = nutrition;
      byCode.KeyD.button.classList.toggle("needed", nutrition === "Drink now");
      byCode.KeyF.button.classList.toggle("needed", nutrition === "Eat a gel");
      byCode.KeyB.button.classList.toggle(
        "needed",
        nutrition.endsWith("request supplies"),
      );
    }
    if (bottles !== r.bottles)
      byCode.KeyD.button.textContent = "Drink " + (bottles = r.bottles);
    if (gels !== r.gels)
      byCode.KeyF.button.textContent = "Gel " + (gels = r.gels);
    if (previousFollow !== r.followId) {
      previousFollow = r.followId;
      byCode.KeyW.button.textContent =
        previousFollow === null ? "Wheel" : "#" + bib(previousFollow);
    }
    if (supply !== team.supply || delivering !== !!team.mission) {
      supply = team.supply;
      delivering = !!team.mission;
      const button = byCode.KeyB.button;
      button.textContent = delivering ? "Cancel" : "Supply " + supply;
      button.setAttribute(
        "aria-label",
        delivering
          ? "Cancel supply request"
          : "Request supplies, " + supply + " deliveries left",
      );
    }

    const id = target?.id ?? null;
    const changed = id !== previousId;
    if (changed) {
      if (bridge.hidden !== !target) bridge.hidden = !target;
      previousId = id;
      if (target) bridge.dataset.target = id;
    }
    if (!target) return;
    const chasing = r.bridgeId !== null;
    const action = chasing ? "Cancel" : target.attacking ? "Cover" : "Bridge";
    const gap = Math.max(0, Math.round(r.gapMetres(target)));
    if (changed || action !== previousAction) {
      bridge.setAttribute(
        "aria-label",
        chasing
          ? "Cancel chase"
          : "Chase rider " + bib(id) + " at up to 580 watts",
      );
    }
    if (changed || action !== previousAction || gap !== previousGap) {
      bridge.textContent = action + " #" + bib(id) + " · " + gap + " m";
      previousAction = action;
      previousGap = gap;
    }
  };
}
