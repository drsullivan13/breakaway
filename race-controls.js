import { bib } from "./teams.js";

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
    const gap = Math.max(0, Math.round(target.s - r.p.s));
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
