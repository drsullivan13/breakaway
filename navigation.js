import { turnGuide } from "./turn-guide.js";
import { at, direction, places } from "./race.js";
// Heading-up plan of the next 260 metres and local rider positions.
export function navigatorFor(host) {
  host.innerHTML = `<svg viewBox="0 0 144 118" aria-label="Bends ahead"><path id="outline" stroke="#121d2b" stroke-width="7"/><path id="ahead" stroke="white" stroke-width="3.2"/><path id="turn-arc" stroke="var(--cue)" stroke-width="4.6"/><path id="others" stroke="white" stroke-width="3.6"/><path id="team" stroke="#23dcec" stroke-width="6"/><path d="M72 82l-7 16 7-3 7 3Z" fill="#ffda16" stroke="#121d2b" stroke-width="1.5"/></svg><span></span>`;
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
  let last = -Infinity, zoom = 0.33;
  function updateTurn(cue, point) {
    card.hidden = !cue;
    if (!cue) {
      arc.removeAttribute("d");
      return;
    }
    const { bend, phase, metres } = cue;
    const tone =
      phase === "Braking"
        ? "#ff875f"
        : phase === "Ease off"
          ? "#ffc44d"
          : "#ffda16";
    for (const el of [card, host]) el.style.setProperty("--cue", tone);
    let route = "M" + point(bend.start);
    for (let k = bend.start + 5; k <= bend.end; k += 5) route += "L" + point(k);
    arc.setAttribute("d", route);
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
    caption.textContent = metres ? phase + " · " + metres + " m" : phase;
    speed.textContent = cue.speed;
    card.setAttribute(
      "aria-label",
      bend.side +
        " " +
        (bend.hairpin ? "hairpin" : "bend") +
        ", " +
        metres +
        " metres to apex, target " +
        cue.speed +
        " kilometres per hour, " +
        phase,
    );
  }
  return (r, now) => {
    if (now - last < 130) return;
    const elapsed = now - last;
    last = now;
    const s = r.p.s,
      d = direction(s),
      x = at(s, 0),
      z = at(s, 1);
    const sin = Math.sin(d),
      cos = Math.cos(d);
    const cue = turnGuide(r);
    // Magnify the last approach to keep the two arms of a switchback
    // distinct. Track the apex without moving the rider marker.
    const targetZoom = cue
      ? Math.min(1.8, 61 / Math.max(1, cue.bend.apex - s + 20))
      : 0.33;
    // Ease back to the wider map on exit, even at low frame rates.
    zoom = targetZoom + Math.max(0, zoom - targetZoom) * Math.exp(-elapsed / 280);
    function point(k) {
      const u = at(k, 0) - x,
        v = at(k, 1) - z;
      return (
        Math.round(72 + zoom * (u * cos - v * sin)) +
        " " +
        Math.round(92 + zoom * (u * sin + v * cos))
      );
    }
    updateTurn(cue, point);
    if (compact.matches) return;
    let path = "M" + point(s - 65);
    for (let i = -60; i <= 260; i += 5) path += "L" + point(s + i);
    outline.setAttribute("d", path);
    ahead.setAttribute("d", path);
    let field = "",
      mates = "";
    for (const q of r.group) {
      if (
        q === r.p ||
        q.finish ||
        q.s < 0 ||
        q.s - s > 260 ||
        q.s - s < -65 ||
        Math.abs(q.s - s) < 18
      )
        continue;
      if (q.team === 0) mates += "M" + point(q.s) + "h.1";
      else field += "M" + point(q.s) + "h.1";
    }
    others.setAttribute("d", field);
    team.setAttribute("d", mates);
    const label = places.names.findLast(([at]) => at <= s)[1];
    tag.hidden = !label || !card.hidden;
    tag.textContent = label;
  };
}
