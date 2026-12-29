// Keep the steering origin under the initial contact. A centred drag
// releases the bars even while the same thumb is working the brake.
import { inputCapacity } from "./input-timing.js";
import { trafficEdges } from "../ui/draft-meter.js";
import { clamp, shoulder } from "../race.js";

// Reserve 12 CSS pixels at the edge for thumb travel. Preserve the
// centre response through the vertical gesture's 14 px drift allowance,
// then add just enough quadratic gain to reach full lock at the margin.
function edgeGain(room, travel) {
  const reach = Math.max(28, room - 12);
  return Math.max(0, travel + 7 - reach) / ((reach - 14) ** 2);
}

export function lineControl(hud, guide, current, timing, thumbBrake, thumbEffort, thumbSprint, stick) {
  let id = null,
    touch,
    onStick = false,
    radius,
    effort = 0,
    braking = 0,
    releasingBrake = false,
    sprinting = false,
    releasingSprint = false,
    pace,
    startX,
    startY,
    travel,
    leftGain,
    rightGain,
    brakeStart,
    brakeTravel,
    race;
  // Only a completed gesture can leave a pulse. Keep one slot, so a
  // stalled frame never replays a queue of outdated steering commands.
  const pulse = { steer: 0, brake: 0, effort: 0, sprint: false };
  let pending = false, lastSteer = 0, lastBrake = 0, lastEffort = 0, lastSprint = false;
  function sample() {
    if (race) {
      lastSteer = race.pointerSteer ?? 0;
      lastBrake = braking;
      lastEffort = effort;
      lastSprint = sprinting;
    }
    if (!pending) return null;
    pending = false;
    return pulse;
  }
  const knob = stick?.querySelector("i");
  const dot = guide.querySelector("i"),
    marker = guide.querySelector("b"),
    band = guide.querySelector("em");
  function reset(time) {
    if (sprinting) thumbSprint?.(false, time);
    if (braking) thumbBrake?.(0, time);
    if (effort) thumbEffort?.(0, time);
    pending = false;
    lastSteer = lastBrake = lastEffort = 0;
    const pointer = id;
    id = null;
    effort = 0;
    braking = 0;
    releasingBrake = releasingSprint = sprinting = lastSprint = false;
    if (race) race.pointerSteer = null;
    race = null;
    guide.hidden = true;
    if (onStick) {
      onStick = false;
      knob.style.transform = "";
      stick.classList.remove("held", "sprinting", "braking");
    }
    if (pointer !== null && hud.hasPointerCapture(pointer))
      hud.releasePointerCapture(pointer);
  }
  // Read bounds once at gesture start. Short landscape displays put
  // speed at the top left, where the thumb indicator would otherwise go.
  function positionGuide() {
    const boxes = [
      ...hud.querySelectorAll(
        "#top, #raceboard, #navigation, #notice, #mark, .panel, #actions, #drive, #turn-guide, #stick, #pad-keys",
      ),
    ]
      .map((el) => el.getBoundingClientRect())
      .filter((b) => b.width && b.height);
    const width = innerWidth,
      height = innerHeight;
    const prefer = clamp(startX, 84, width - 84);
    const ideal = startY - 66, bottom = height - 27;
    let best = Infinity, bestX, bestY;
    for (const x of [
      prefer,
      84,
      width - 84,
      width * 0.25,
      width * 0.75,
      width * 0.5,
      ...boxes.flatMap((b) => [b.left - 82, b.right + 82]),
    ]) {
      if (x < 84 || x > width - 84) continue;
      const centre = Math.abs(x - width * 0.5) < width * 0.16;
      const horizontal = Math.abs(x - prefer) + (centre ? width : 0);
      if (horizontal >= best) continue;
      const underThumb = Math.abs(startX - x) < 180;
      // Only test rows close enough to improve the current placement.
      // Stay on the same eight-pixel grid even when skipping rows.
      const skip = Math.max(0, Math.ceil((bottom - ideal - (best - horizontal)) / 8));
      for (let y = bottom - 8 * skip; y >= 60; y -= 8) {
        const distance = horizontal + Math.abs(y - ideal);
        if (y <= ideal && distance >= best) break;
        const nearThumb = underThumb && Math.abs(y - startY) < 46;
        const score = distance + (nearThumb ? 450 : 0);
        if (score >= best) continue;
        if (boxes.some((b) =>
          x + 81 > b.left && x - 81 < b.right &&
          y + 21 > b.top && y - 21 < b.bottom
        )) continue;
        best = score;
        bestX = x;
        bestY = y;
      }
    }
    if (Number.isFinite(best)) {
      guide.style.left = bestX + "px";
      guide.style.top = bestY + "px";
    }
    guide.hidden = !Number.isFinite(best);
  }
  // Pointer events and the render loop can present the same line. Compare
  // screen coordinates before formatting CSS or touching the indicator.
  const edges = trafficEdges(guide);
  let left, width, target, position;
  function update() {
    if (!race || onStick || race.pointerSteer === null) return;
    const limit = Math.min(2.68, shoulder(race.p.s) - 0.61);
    const zone = race.shelterBand;
    const lane = race.rear ? null : race.trafficLane;
    edges(lane);
    const low = lane && zone ? Math.max(lane.low, zone.low) : zone?.low;
    const high = lane && zone ? Math.min(lane.high, zone.high) : zone?.high;
    const hidden = !zone || !!zone.status || !!race.rear || low >= high;
    if (band.hidden !== hidden) band.hidden = hidden;
    if (!hidden) {
      const offset = (60 * low) / limit;
      const span = (60 * (high - low)) / limit;
      if (left !== offset) band.style.left = "calc(50% + " + (left = offset) + "px)";
      if (width !== span) band.style.width = (width = span) + "px";
    }
    const aim = Math.round(60 * race.pointerSteer);
    const bike = Math.round(60 * clamp(race.p.x / limit, -1, 1));
    if (target !== aim) marker.style.transform = "translateX(" + (target = aim) + "px)";
    if (position !== bike) dot.style.transform = "translateX(" + (position = bike) + "px)";
  }
  hud.addEventListener("pointerdown", (event) => {
    // Ignore controls, labels and the gaps between buttons. Only open
    // space in the race view can acquire the steering pointer.
    if (id !== null || event.button !== 0) return;
    if (event.target !== hud && event.target !== stick) return;
    race = current();
    if (!race) return;
    pending = false;
    id = event.pointerId;
    touch = event.pointerType === "touch";
    if (touch) event.preventDefault();
    hud.setPointerCapture(id);
    onStick = event.target === stick;
    if (onStick) {
      // Keep the origin fixed across both axes. Read geometry before
      // changing styles and never query layout during a drag.
      const bounds = stick.getBoundingClientRect();
      startX = bounds.left + bounds.width / 2;
      startY = bounds.top + bounds.height / 2;
      radius = bounds.width * .31;
      // Inner travel adjusts effort. The outer ring is a proportional
      // brake below centre and a momentary sprint above it.
      brakeStart = radius;
      brakeTravel = radius * 0.45;
      stick.classList.add("held");
      move(event);
      return;
    }
    startX = event.clientX;
    startY = event.clientY;
    const width = innerWidth;
    travel = clamp(width * 0.125, 40, 64);
    leftGain = touch ? edgeGain(startX, travel) : 0;
    rightGain = touch ? edgeGain(width - startX, travel) : 0;
    // Fix the lever range at touch-down. Leave space for the phone's
    // home indicator when possible, and keep even the shortest pull
    // beyond the 32 px steering drift band with 16 px of modulation.
    const full = touch ? clamp(Math.floor(innerHeight - startY) - 24, 52, 132) : 120;
    brakeStart = touch ? Math.round(full * 0.7) : 24;
    brakeTravel = full - brakeStart;
  });
  function setEffort(next, time) {
    if (next > 0 && effort <= 0) pace = race.power;
    if (next && Math.sign(next) !== Math.sign(effort))
      race.action(next > 0 ? "ArrowUp" : "ArrowDown");
    if (next !== effort) thumbEffort?.(next, time);
    effort = next;
  }
  function dragEffort(event, dy, sideways, vertical) {
    // Leave room to ease off with a thumb before engaging the lever.
    // A mouse or pen has no vertical effort control.
    const pressure = clamp((dy - brakeStart) / brakeTravel, 0, 1);
    if (!braking && pressure) race.action("Space");
    if (pressure !== braking) thumbBrake?.(pressure, event.timeStamp);
    braking = pressure;
    if (touch || onStick) {
      // A thumb sweeps in an arc. Widen the neutral band during turns
      // while keeping full effort at the same vertical reach.
      const neutral = onStick ? Math.min(16, 8 + sideways * .15) : clamp(sideways * 0.5, 16, 32);
      // Sliding back from the lever crosses the entire effort zone.
      // Hold watts until the thumb returns to centre or pushes forward.
      releasingBrake = !!pressure || (releasingBrake && dy > 16);
      // A long push acts like Shift. Restore the pace from the start
      // of the push, including any frames spent crossing the effort zone.
      // A shorter release threshold avoids toggling on a turn.
      const sprint = onStick
        ? dy <= -radius * (sprinting ? 1 : 1.25)
        : dy <= (sprinting ? -104 : -128);
      if (sprint && !sprinting) {
        if (effort > 0) race.power = pace;
        race.action("Sprint");
      }
      if (sprint !== sprinting) thumbSprint?.(sprint, event.timeStamp);
      sprinting = sprint;
      releasingSprint = sprint || (releasingSprint && dy < -16);
      const limit = onStick ? radius : 84;
      const next = releasingBrake || releasingSprint
        ? 0
        : -Math.sign(dy) * clamp((vertical - neutral) / (limit - neutral), 0, 1);
      // A sprint restores the pre-push pace. Discard any pending
      // effort from crossing that zone since the last display frame.
      setEffort(next, sprint && effort > 0 ? undefined : event.timeStamp);
    }
  }
  function move(event, paint = true) {
    const dx = event.clientX - startX,
      dy = event.clientY - startY;
    const sideways = Math.abs(dx), vertical = Math.abs(dy);
    dragEffort(event, dy, sideways, vertical);
    if (onStick && paint) {
      const scale = radius / Math.max(radius, Math.hypot(dx, dy));
      knob.style.transform = "translate3d(" + Math.round(dx * scale) + "px," +
        Math.round(dy * scale) + "px,0)";
      stick.classList.toggle("braking", braking > 0);
      stick.classList.toggle("sprinting", sprinting);
    }
    if (race.pointerSteer === null) {
      // Ignore incidental drift on a vertical drag. The fixed stick
      // always uses the same seven-pixel centre on the steering axis.
      if (sideways <= 7) return;
      if (!onStick && (touch ? sideways <= Math.min(14, vertical / 6) : sideways < vertical)) return;
      race.action(dx > 0 ? "ArrowRight" : "ArrowLeft");
      if (!onStick) positionGuide();
    }
    // A progressive response leaves room for small corrections and
    // reaches the same maximum steering force as a held key.
    const gain = onStick ? 0 : dx < 0 ? leftGain : rightGain;
    const extra = gain && sideways > 14 ? gain * (sideways - 14) ** 2 : 0;
    const amount = clamp((sideways + extra - 7) / (onStick ? radius - 7 : travel), 0, 1);
    race.pointerSteer = Math.sign(dx) * amount * (0.45 + 0.55 * amount);
    timing?.change(race.pointerSteer, event.timeStamp);
  }
  hud.addEventListener("pointermove", (event) => {
    if (event.pointerId !== id) return;
    // A single dispatch can hide a reversal or an entire lever squeeze.
    // The parent event represents the last sample. Draw the guide once.
    const samples = race.direct && event.getCoalescedEvents?.();
    if (samples?.length > 1) {
      const first = Math.max(0, samples.length - inputCapacity);
      for (let i = first; i < samples.length - 1; i++) move(samples[i], false);
    }
    move(event);
    update();
  });
  hud.addEventListener("pointerup", (event) => {
    if (event.pointerId !== id) return;
    // A steady hold has already been applied. Preserve only new axes
    // and reversals that began after the last simulation sample.
    const steer = race.pointerSteer ?? 0;
    if (steer) timing?.change(0, event.timeStamp);
    pulse.steer = steer * lastSteer > 0 ? 0 : steer;
    pulse.brake = lastBrake ? 0 : braking;
    pulse.sprint = sprinting && !lastSprint;
    pulse.effort = effort * lastEffort > 0 ? 0 : effort;
    reset(event.timeStamp);
    pending = !!(pulse.steer || pulse.brake || pulse.effort || pulse.sprint);
  });
  for (const name of ["pointercancel", "lostpointercapture"])
    hud.addEventListener(name, (e) => {
      if (e.pointerId === id) {
        timing?.reset();
        reset();
      }
    });
  window.addEventListener("resize", reset);
  return {
    reset,
    sample,
    update,
    get effort() {
      return effort;
    },
    get sprinting() {
      return sprinting;
    },
    get braking() {
      return braking;
    },
  };
}
