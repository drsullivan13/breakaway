// Move the real action buttons when the layout changes. Their pointer
// bindings, hold state, labels and nutrition alerts all stay in one place.
export function touchPad(hud, crosswind, onTap) {
  const get = (selector) => hud.querySelector(selector);
  const menu = get("#pad-menu"),
    drawer = get("#pad-drawer");
  const fuel = get("#pad-fuel button"),
    options = get("#fuel-options");
  const stats = get("#pad-stats"),
    controls = get("#pad-controls");
  const reserve = get("#reserve-bar"),
    level = reserve.firstElementChild;
  const drive = get("#drive");
  const levels = get("#supply-levels");
  const meters = get("#meters");
  const guide = get("#pad-wind");
  const moves = [
    ["#speed", stats],
    ["#rear", get("#pad-back")],
    ["[data-code=KeyW]", get("#pad-wheel")],
    ["[data-code=KeyF]", options],
    ["[data-code=KeyD]", options],
    ["#raceboard", get("#pad-team")],
    ["#meters", get("#pad-team")],
    ["#course-info", crosswind ? guide : get("#pad-team")],
    ...(crosswind ? [["#draft-host", guide]] : []),
    ["#actions", drawer],
    ["#bridge", drawer],
    ["#rate", get("#pad-tools")],
  ].map(([name, host]) => {
    const node = get(name),
      anchor = document.createComment(name);
    node.before(anchor);
    return { node, anchor, host };
  });
  let enabled = false,
    charge;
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
  function layout(value) {
    const next = value === "pad";
    drive.hidden = next || value === "thumb";
    if (enabled === next) return;
    close();
    enabled = next;
    hud.classList.toggle("pad", enabled);
    stats.hidden = controls.hidden = menu.hidden = !enabled;
    for (const { node, anchor, host } of moves) {
      if (enabled) host.prepend(node);
      else anchor.after(node);
    }
  }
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
    layout,
    close,
    update,
    setRate,
    get enabled() {
      return enabled;
    },
    get compact() {
      return enabled && drawer.hidden;
    },
  };
}
