import { riderWindow } from "../sim/field-order.js";
import { bib } from "../sim/teams.js";
// Track one wheel across changes of bunch order. A brief surge or a
// paused frame should not be mistaken for a rider losing contact.
function gapWarning() {
  let owner, wheel, lastTime, lastGap, speed, opening, shown;
  const cue = {};
  return (r, target) => {
    let q = target;
    if (r.followId != null && target?.id !== r.followId) {
      q =
        owner === r.p && wheel?.id === r.followId
          ? wheel
          : r.riderById(r.followId);
    }
    const separation = q?.s - r.p.s;
    if (
      !q ||
      q.finish ||
      r.p.finish ||
      r.rear ||
      r.bridgeId != null ||
      target?.attacking ||
      separation < 1.45 ||
      separation > 26
    ) {
      wheel = null;
      return null;
    }
    const gap = r.gapMetres(q);
    const dt = r.time - lastTime;
    if (wheel !== q || owner !== r.p || dt < 0) {
      owner = r.p;
      wheel = q;
      speed = opening = 0;
      shown = false;
    } else if (dt > 0) {
      speed += ((gap - lastGap) / dt - speed) * (1 - Math.exp(-dt / 0.35));
      if (gap < 3) opening = 0;
      else if (speed > 0.35) opening += dt;
      else if (speed < 0.16) opening = 0;
      if (gap < 4.5 || speed < 0.12) shown = false;
      else if (gap >= 5 && opening >= 0.6) shown = true;
    }
    lastGap = gap;
    lastTime = r.time;
    if (!shown) return null;
    const canChase = target === q;
    cue.id = q.id;
    cue.bib = bib(q.id);
    cue.gap = Math.round(gap);
    cue.state = canChase ? "bridge" : "slipping";
    cue.label = canChase ? "Gap opening" : "Losing wheel";
    return cue;
  };
}

// Measure movement along the course, including the different arc lengths
// through turns. Use simulated seconds so time acceleration preserves cues.
export function pursuitTracker() {
  let previous = null,
    lastGap = 0,
    lastTime = 0,
    velocity = 0,
    trend = 0;
  let chasing = false,
    caughtUntil = 0;
  const cue = {};
  const rear = {};
  const nearby = {};
  const warning = gapWarning();
  return function track(r, target, riders = r.group, team) {
    const gapCue = warning(r, target);
    if (r.rear) {
      if (r.p.finish) return null;
      let rival = null,
        gap = 36;
      riderWindow(r, riders, -gap, -1.5, nearby);
      for (let i = nearby.first; i < riders.length; i++) {
        const q = riders[i];
        if (q.previous < nearby.back) break;
        if (
          !q.chasing ||
          q.markId !== r.p.id ||
          q.finish ||
          q.team === r.p.team
        )
          continue;
        const distance = r.p.s - q.s;
        if (distance > 1.5 && distance < gap) {
          rival = q;
          gap = distance;
        }
      }
      if (!rival) return null;
      rear.id = rival.id;
      rear.bib = bib(rival.id);
      rear.gap = Math.round(-r.gapMetres(rival));
      rear.state = "response";
      rear.label = rival.pulling ? "Pacer chasing" : "Leader chasing";
      return rear;
    }
    const active = r.bridgeId !== null;
    if (chasing && !active && previous && r.followId === previous.id)
      caughtUntil = r.time + 2.4;
    chasing = active;
    const caught =
      !active &&
      !target?.attacking &&
      previous &&
      r.followId === previous.id &&
      r.time < caughtUntil;
    const q = caught ? previous : target;
    if (!q || q.finish || r.p.finish || (!caught && !active && !q.attacking)) {
      previous = null;
      caughtUntil = 0;
      const exit = r.pacerExit;
      if (exit && !r.p.finish && !active) {
        const pacer = r.riderById(exit.id);
        const distance = pacer?.s - r.p.s;
        if (distance > 1.5 && distance < 10 && !pacer.finish) {
          cue.id = pacer.id;
          cue.bib = bib(pacer.id);
          cue.gap = Math.round(r.gapMetres(pacer));
          cue.state = "pace";
          cue.label =
            !exit.side || exit.waiting
              ? "Boxed in"
              : exit.side > 0
                ? "Peeling right"
                : "Peeling left";
          return cue;
        }
      }
      const turn = r.climbTurn;
      if (turn && !turn.launched && !r.p.finish && !active) {
        const pacer = r.riderById(turn.pacer);
        const distance = pacer?.s - r.p.s;
        if (distance > 2 && distance < 32 && !pacer.finish) {
          cue.id = pacer.id;
          cue.bib = bib(pacer.id);
          cue.gap = Math.round(r.gapMetres(pacer));
          cue.state = "pace";
          cue.label = turn.exit === null ? "Pacing" : "Peeling off";
          return cue;
        }
      }
      // Point out the exact wheel offered by Pace. The marker is
      // informational so dragging across it still steers the bike.
      if (!gapCue && team?.ready && !r.p.finish && !active &&
          r.followId === null && !team.helper.finish) {
        const pacer = team.helper;
        cue.id = pacer.id;
        cue.bib = bib(pacer.id);
        cue.gap = Math.round(r.gapMetres(pacer));
        cue.state = "pace";
        cue.label = "Your pacer";
        return cue;
      }
      return gapCue;
    }
    const gap = r.gapMetres(q);
    const dt = r.time - lastTime;
    if (previous !== q || dt < 0) {
      velocity = q.v - r.p.v;
      trend = 0;
      caughtUntil = 0;
    } else if (dt > 0) {
      velocity +=
        ((gap - lastGap) / dt - velocity) * (1 - Math.exp(-dt / 0.55));
    }
    previous = q;
    lastTime = r.time;
    lastGap = gap;
    if (Math.abs(velocity) > 0.42) trend = Math.sign(velocity);
    else if (Math.abs(velocity) < 0.19 || velocity * trend < 0) trend = 0;
    cue.id = q.id;
    cue.bib = bib(q.id);
    cue.gap = Math.max(0, Math.round(gap));
    cue.state = caught ? "wheel" : active ? "chase" : "attack";
    cue.label = caught
      ? "On wheel"
      : !active
        ? q.kickAt != null
          ? "Sprint"
          : "Attack"
        : trend > 0
          ? "Opening"
          : trend < 0
            ? "Closing"
            : "Chasing";
    return cue;
  };
}

export function pursuitMarker(mark, mobile = false) {
  const label = mark.querySelector("b"),
    detail = mark.querySelector("span");
  let lastState = "",
    lastLabel = "",
    lastGap = -1,
    lastId = -1,
    lastPin,
    lastOffset,
    lastLeft,
    lastY;
  return (cue, point, width, height) => {
    if (!cue || !point) {
      if (!mark.hidden) mark.hidden = true;
      return;
    }
    const x = (point.x + 1) * width * 0.5,
      y = (1 - point.y) * height * 0.5;
    const compact = height <= 540 || width <= 760;
    const upright = width <= 760 && height > 540 && height >= width;
    const margin =
      cue.state === "response"
        ? 94
        : cue.state === "bridge" || cue.state === "slipping"
          ? 84
          : 68;
    const left = Math.max(margin, Math.min(width - margin, x));
    const minY = height <= 540 ? 110 : compact ? 168 : 136;
    if (y < minY || y > height - 90) {
      if (!mark.hidden) mark.hidden = true;
      return;
    }
    // At low camera angles use a small noninteractive pointer near HUD
    // controls. Never let an attack shortcut steal their touch events.
    // Portrait phones have a single top strip and thumb controls at the
    // edges. Leave room for turn guidance and the joystick above the inset.
    let pin;
    if (upright && mobile) pin = y < 184 || y > height - 215;
    else if (upright)
      pin = y < 207 || y > height - 280 || (cue.state === "wheel" && y < 237);
    else if (height <= 540) pin = y < 144 || (left > width - 242 && y < 245);
    else pin = compact ? y < 253 : y < 316 && left > width - 278;
    if (lastPin !== pin) mark.classList.toggle("pin", (lastPin = pin));
    const disabled = pin || (cue.state !== "attack" && cue.state !== "bridge");
    if (mark.disabled !== disabled) mark.disabled = disabled;
    // The tracker mutates one cue in place, so retain individual values.
    const changed = cue.id !== lastId;
    const stateChanged = cue.state !== lastState;
    const roleChanged = cue.label !== lastLabel;
    if (stateChanged) mark.dataset.state = lastState = cue.state;
    if (changed) mark.dataset.target = lastId = cue.id;
    if (changed || stateChanged || (roleChanged && (cue.state === "response" || cue.state === "pace"))) {
      mark.setAttribute(
        "aria-label",
        cue.state === "attack"
          ? "Cover attack by rider " + cue.bib
          : cue.state === "bridge"
            ? "Bridge gap to rider " + cue.bib
            : cue.state === "response" || cue.state === "slipping" || cue.state === "pace"
              ? cue.label + ", rider " + cue.bib
              : "Rider " + cue.bib,
      );
    }
    if (roleChanged) label.textContent = lastLabel = cue.label;
    if (changed || cue.gap !== lastGap) {
      lastGap = cue.gap;
      detail.textContent = "#" + cue.bib + " · " + cue.gap + " m";
    }
    const offset = x - left;
    if (offset !== lastOffset) {
      lastOffset = offset;
      mark.style.setProperty("--pointer", offset.toFixed(1) + "px");
    }
    if (left !== lastLeft || y !== lastY) {
      lastLeft = left;
      lastY = y;
      mark.style.transform =
        "translate3d(" +
        left.toFixed(1) +
        "px," +
        (y - 3).toFixed(1) +
        "px,0) translate(-50%,-100%)";
    }
    if (mark.hidden) mark.hidden = false;
  };
}
