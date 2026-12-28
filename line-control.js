// Keep the steering origin under the initial contact. A centred drag
// releases the bars even while the same thumb is working the brake.
import { clamp, shoulder } from "./race.js";

export function lineControl(hud, guide, current) {
  let id = null,
    touch,
    effort = 0,
    braking = 0,
    startX,
    startY,
    travel,
    race;
  const dot = guide.querySelector("i"),
    marker = guide.querySelector("b"),
    band = guide.querySelector("em");
  function reset() {
    const pointer = id;
    id = null;
    effort = 0;
    braking = 0;
    if (race) race.pointerSteer = null;
    race = null;
    guide.hidden = true;
    if (pointer !== null && hud.hasPointerCapture(pointer))
      hud.releasePointerCapture(pointer);
  }
  // Read bounds once at gesture start. Short landscape displays put
  // speed at the top left, where the thumb indicator would otherwise go.
  function positionGuide() {
    const boxes = [
      ...hud.querySelectorAll(
        "#top, #raceboard, #navigation, #notice, #mark, .panel, #actions, #drive, #turn-guide",
      ),
    ]
      .map((el) => el.getBoundingClientRect())
      .filter((b) => b.width && b.height);
    const width = innerWidth,
      height = innerHeight;
    const prefer = clamp(startX, 84, width - 84);
    let best = Infinity;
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
      for (let y = height - 27; y >= 60; y -= 8) {
        if (
          boxes.some(
            (b) =>
              x + 81 > b.left &&
              x - 81 < b.right &&
              y + 21 > b.top &&
              y - 21 < b.bottom,
          )
        )
          continue;
        const nearThumb =
          Math.abs(y - startY) < 46 && Math.abs(startX - x) < 180;
        const centre = Math.abs(x - width * 0.5) < width * 0.16;
        const score =
          Math.abs(x - prefer) +
          Math.abs(y - startY + 66) +
          (nearThumb ? 450 : 0) +
          (centre ? width : 0);
        if (score >= best) continue;
        best = score;
        guide.style.left = x + "px";
        guide.style.top = y + "px";
      }
    }
    guide.hidden = !Number.isFinite(best);
  }
  // Pointer events and the render loop can present the same line. Compare
  // screen coordinates before formatting CSS or touching the indicator.
  let left, width, target, position;
  function update() {
    if (!race || race.pointerSteer === null) return;
    const limit = Math.min(2.68, shoulder(race.p.s) - 0.61);
    const zone = race.shelterBand;
    const hidden = !zone || !!zone.status || !!race.rear;
    if (band.hidden !== hidden) band.hidden = hidden;
    if (!hidden) {
      const offset = (60 * zone.low) / limit;
      const span = (60 * (zone.high - zone.low)) / limit;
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
    if (id !== null || event.target !== hud || event.button !== 0) return;
    race = current();
    if (!race) return;
    id = event.pointerId;
    touch = event.pointerType === "touch";
    if (touch) event.preventDefault();
    startX = event.clientX;
    startY = event.clientY;
    travel = clamp(innerWidth * 0.125, 40, 64);
    hud.setPointerCapture(id);
  });
  hud.addEventListener("pointermove", (event) => {
    if (event.pointerId !== id) return;
    const dx = event.clientX - startX,
      dy = event.clientY - startY;
    // Leave room to ease off with a thumb before engaging the lever.
    // A mouse or pen has no vertical effort control.
    const pressure = touch
      ? clamp((dy - 92) / 40, 0, 1)
      : clamp((dy - 24) / 96, 0, 1);
    if (!braking && pressure) race.action("Space");
    braking = pressure;
    if (touch) {
      // The axes are independent. Minor thumb drift leaves effort alone.
      const next = braking
        ? 0
        : -Math.sign(dy) * clamp((Math.abs(dy) - 16) / 68, 0, 1);
      if (next && Math.sign(next) !== Math.sign(effort))
        race.action(next > 0 ? "ArrowUp" : "ArrowDown");
      effort = next;
    }
    if (race.pointerSteer === null) {
      if (Math.abs(dx) <= 7 || (!touch && Math.abs(dx) < Math.abs(dy))) return;
      race.action(dx > 0 ? "ArrowRight" : "ArrowLeft");
      positionGuide();
    }
    // A progressive response leaves room for small corrections and
    // reaches the same maximum steering force as a held key.
    const amount = clamp((Math.abs(dx) - 7) / travel, 0, 1);
    race.pointerSteer = Math.sign(dx) * amount * (0.45 + 0.55 * amount);
    update();
  });
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    hud.addEventListener(name, (e) => {
      if (e.pointerId === id) reset();
    });
  window.addEventListener("resize", reset);
  return {
    reset,
    update,
    get effort() {
      return effort;
    },
    get braking() {
      return braking;
    },
  };
}
