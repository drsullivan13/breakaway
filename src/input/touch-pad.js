// Move the shared controls once, before the race starts. The mobile
// controller and desktop buttons use the same bindings and readouts.
export function touchPad(hud, crosswind, onTap) {
  const get = (selector) => hud.querySelector(selector);
  const menu = get("#pad-menu"),
    drawer = get("#pad-drawer");
  const fuel = get("#pad-fuel button"),
    options = get("#fuel-options");
  const reserve = get("#reserve-bar"),
    level = reserve.firstElementChild;
  const levels = get("#supply-levels");
  const meters = get("#meters");
  const guide = get("#pad-wind");
  const team = get("#pad-team");
  hud.classList.add("pad");
  get("#drive").remove();
  get("#pad-stats").prepend(get("#speed"));
  get("#pad-back").append(get("#rear"));
  get("#pad-tuck").prepend(get("[data-code=KeyT]"));
  get("#pad-wheel").prepend(get("[data-code=KeyW]"));
  options.append(get("[data-code=KeyD]"), get("[data-code=KeyF]"));
  team.append(meters, get("#raceboard"));
  if (crosswind) guide.append(get("#draft-host"), get("#course-info"));
  else team.prepend(get("#course-info"));
  drawer.prepend(get("#bridge"), get("#actions"));
  get("#pad-tools").append(get("#rate"));
  get("#pad-stats").hidden = get("#pad-controls").hidden = menu.hidden = false;

  let charge;
  let panel;
  function close() {
    if (!panel) return;
    if (panel === options) meters.prepend(levels);
    panel.hidden = true;
    (panel === drawer ? menu : fuel).setAttribute("aria-expanded", "false");
    hud.classList.remove("details");
    panel = null;
  }
  function bind(button, target) {
    onTap(button, () => {
      const open = panel !== target;
      close();
      if (!open) return;
      panel = target;
      if (panel === options) options.prepend(levels);
      panel.hidden = false;
      button.setAttribute("aria-expanded", "true");
      if (panel === drawer) hud.classList.add("details");
    });
  }
  bind(menu, drawer);
  bind(fuel, options);
  hud.addEventListener("pointerdown", ({ target }) => {
    if (
      panel &&
      !panel.contains(target) &&
      !(panel === drawer ? menu : fuel).contains(target)
    )
      close();
  });
  function update(r) {
    const percent = Math.round(r.p.reserve * 100);
    if (percent !== charge) {
      charge = percent;
      level.style.transform = "scaleX(" + percent / 100 + ")";
      reserve.setAttribute("aria-valuenow", String(percent));
      reserve.classList.toggle("low", percent < 20);
    }
  }
  function setRate(rate) {
    if (rate === 1) delete menu.dataset.rate;
    else menu.dataset.rate = rate + "×";
  }
  return {
    close,
    update,
    setRate,
    get compact() {
      return drawer.hidden;
    },
  };
}
