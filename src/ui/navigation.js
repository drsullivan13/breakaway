import { turnGuide } from "./turn-guide.js";
import { roadXZ, direction, places } from "../race.js";
// Preserve dots overlapping the edge of the SVG, including the 3-unit
// radius of the team stroke and its short horizontal segment.
const width = 144,
  height = 118,
  margin = 4;
const stride = width + 2 * margin;

// Heading-up plan of the next 260 metres and local rider positions.
export function navigatorFor(host) {
  host.innerHTML = `<svg viewBox="0 0 ${width} ${height}" aria-label="Bends ahead"><path id="outline" stroke="#121d2b" stroke-width="7"/><path id="ahead" stroke="white" stroke-width="3.2"/><path id="turn-arc" stroke="var(--cue)" stroke-width="4.6"/><path id="others" stroke="white" stroke-width="3.6"/><path id="team" stroke="#23dcec" stroke-width="6"/><path d="M72 82l-7 16 7-3 7 3Z" fill="#ffda16" stroke="#121d2b" stroke-width="1.5"/></svg><span></span>`;
  const [outline, ahead, arc, others, team] = host.querySelectorAll("path"),
    tag = host.querySelector("span");
  const card = document.createElement("div");
  card.id = "turn-guide";
  card.hidden = true;
  card.setAttribute("role", "img");
  card.innerHTML = `<svg aria-hidden="true" viewBox="0 0 36 36"><path/></svg><div><b></b><div><em></em> <i>km/h</i></div></div>`;
  const arrow = card.querySelector("path"),
    caption = card.querySelector("b"),
    speed = card.querySelector("em");
  const compact = matchMedia("(max-height:540px)");
  const layout = () =>
    (compact.matches ? document.querySelector("#bottom .panel") : host).append(
      card,
    );
  layout();
  compact.addEventListener("change", layout);
  let last = -Infinity,
    zoom = 0.33;
  let previous;
  function updateTurn(cue) {
    if (!cue) {
      if (previous) card.hidden = true;
      previous = null;
      return;
    }
    const { bend, phase, metres, countdown } = cue;
    const changed = previous?.bend !== bend;
    if (
      !changed &&
      countdown === previous.countdown &&
      phase === previous.phase &&
      metres === previous.metres &&
      cue.atTarget === previous.atTarget &&
      cue.speed === previous.speed
    )
      return;
    if (!previous) card.hidden = false;
    if (changed) {
      arrow.setAttribute(
        "d",
        bend.hairpin
          ? "M28 31V15a10 10 0 0 0-20 0v10M2 19l6 7 7-7"
          : "M28 31V18Q28 11 21 11H5m7-7-7 7 7 7",
      );
      arrow.setAttribute(
        "transform",
        bend.side === "right" ? "translate(36 0) scale(-1 1)" : "",
      );
    }
    if (phase !== previous?.phase || !!countdown !== !!previous?.countdown) {
      const tone =
        phase === "Brake" || phase === "Brake harder"
          ? "#ff875f"
          : countdown || phase === "Ease off" || phase === "Braking"
            ? "#ffc44d"
            : "#ffda16";
      card.style.setProperty("--cue", tone);
      host.style.setProperty("--cue", tone);
    }
    const label = countdown
      ? "Brake in " + countdown + " s"
      : phase === "Brake"
        ? "Brake now"
        : metres && phase !== "Brake harder" ? phase + " · " + metres + " m" : phase;
    if (caption.textContent !== label) caption.textContent = label;
    if (cue.atTarget !== previous?.atTarget)
      speed.style.color = cue.atTarget ? "#52e8c6" : "";
    if (cue.speed !== previous?.speed) speed.textContent = cue.speed;
    const advice = countdown
      ? "brake in " + countdown + (countdown === 1 ? " second" : " seconds")
      : phase;
    card.setAttribute(
      "aria-label",
      `${bend.side} ${bend.hairpin ? "hairpin" : "bend"}, ${metres} metres to apex, target ${cue.speed} kilometres per hour, ${advice}${cue.atTarget ? ", at or below target" : ""}`,
    );
    previous = cue;
  }

  // Keep the map transform separate from the card. Nearby riders still
  // move while the player is stopped, and braking can change in place.
  let station, mapZoom, highlighted, x, z, sin, cos;
  let lastField, lastTeam, lastPath, lastArc;
  let roadIndex = -1;
  const location = {};
  // Two bits per map position, one per colour. Reuse the same 4.8 KB
  // across frames and build SVG strings only for distinct visible dots.
  const dots = new Uint32Array(Math.ceil((stride * (height + 2 * margin)) / 16));
  function point(k, layer = 0) {
    if (k === station) return "72 92";
    roadXZ(k, location);
    const u = location.x - x,
      v = location.z - z;
    const px = Math.round(72 + zoom * (u * cos - v * sin));
    const py = Math.round(92 + zoom * (u * sin + v * cos));
    // Roads and turn highlights may cross the view even with both
    // endpoints outside. Only clip and merge individual rider markers.
    if (layer) {
      if (
        px < -margin || px >= width + margin ||
        py < -margin || py >= height + margin
      ) return "";
      const cell = (py + margin) * stride + px + margin;
      const word = cell >>> 4;
      const mask = layer << ((cell & 15) * 2);
      if (dots[word] & mask) return "";
      dots[word] |= mask;
    }
    return px + " " + py;
  }
  return (r, now, riders = r.group, hideMap = false) => {
    if (now - last < 130) return;
    const elapsed = now - last;
    last = now;
    const s = r.p.s;
    const cue = turnGuide(r);
    updateTurn(cue);
    // Magnify the last approach to keep the two arms of a switchback
    // distinct. Track the apex without moving the rider marker.
    const targetZoom = cue
      ? Math.min(1.8, 61 / Math.max(1, cue.bend.apex - s + 20))
      : 0.33;
    // Ease back to the wider map on exit, even at low frame rates.
    zoom =
      targetZoom + Math.max(0, zoom - targetZoom) * Math.exp(-elapsed / 280);
    if (compact.matches || hideMap) return;
    const moved = station !== s;
    const redraw = moved || mapZoom !== zoom;
    if (moved) {
      station = s;
      const d = direction(s);
      sin = Math.sin(d);
      cos = Math.cos(d);
      roadXZ(s, location);
      x = location.x;
      z = location.z;
      const names = places.names;
      if (
        roadIndex < 0 ||
        s < names[roadIndex][0] ||
        s >= names[roadIndex + 1]?.[0]
      ) {
        roadIndex = names.findLastIndex(([at]) => at <= s);
        tag.textContent = names[roadIndex]?.[1] ?? "";
      }
    }
    const hide = !tag.textContent || !!cue;
    if (tag.hidden !== hide) tag.hidden = hide;
    if (redraw) {
      mapZoom = zoom;
      let path = "M" + point(s - 65);
      for (let i = -60; i <= 260; i += 5) path += "L" + point(s + i);
      if (lastPath !== path) {
        outline.setAttribute("d", path);
        ahead.setAttribute("d", path);
        lastPath = path;
      }
    }
    const bend = cue?.bend;
    if (bend && (redraw || highlighted !== bend)) {
      let route = "M" + point(bend.start);
      for (let k = bend.start + 5; k <= bend.end; k += 5)
        route += "L" + point(k);
      if (lastArc !== route) arc.setAttribute("d", route);
      lastArc = route;
    } else if (!bend && highlighted) {
      arc.removeAttribute("d");
      lastArc = null;
    }
    highlighted = bend;
    let field = "",
      mates = "";
    dots.fill(0);
    for (const q of riders) {
      const gap = q.s - s;
      if (
        q === r.p ||
        q.finish ||
        q.s < 0 ||
        gap > 260 ||
        gap < -65 ||
        Math.abs(gap) < 18
      )
        continue;
      const teammate = q.team === 0;
      const pixel = point(q.s, teammate ? 2 : 1);
      if (!pixel) continue;
      if (teammate) mates += "M" + pixel + "h.1";
      else field += "M" + pixel + "h.1";
    }
    if (field !== lastField) others.setAttribute("d", field);
    if (mates !== lastTeam) team.setAttribute("d", mates);
    lastField = field;
    lastTeam = mates;
  };
}
