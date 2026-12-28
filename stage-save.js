const key = "breakaway-stage17-v1";

// Keep the bytes last observed in storage separate from a pending retry.
// A paused ride can outlive an entire stage played in another tab.
export function stageSave() {
  let stored = null;
  let snapshot;
  function load() {
    try {
      stored = localStorage.getItem(key);
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }

  function write(race, unchanged = false) {
    if (!unchanged) snapshot = undefined;
    try {
      // Recheck on every attempt, even when reusing a paused snapshot.
      if (localStorage.getItem(key) !== stored)
        return "The saved stage changed in another tab. This ride is still open here. The other save is protected.";
      if (race.p.finish) snapshot = null;
      else snapshot ??= race.checkpoint();
      if (snapshot !== stored) {
        if (snapshot === null) localStorage.removeItem(key);
        else localStorage.setItem(key, snapshot);
        stored = snapshot;
      } else snapshot = stored;
      return "";
    } catch {
      return race.p.finish
        ? "The browser could not clear the previous save."
        : "The browser could not save this ride. Keep this tab open, allow site storage or free up space, then try again.";
    }
  }
  return { load, write };
}

// Schedule at most one idle task. Browsers without idle callbacks still
// save in a timer task outside the rendering callback.
export function periodicSave(save) {
  let timer, pending;
  function due() {
    if (!window.requestIdleCallback) return save();
    if (pending !== undefined) return;
    pending = window.requestIdleCallback(
      () => {
        pending = undefined;
        save();
      },
      { timeout: 1000 },
    );
  }
  function start() {
    if (timer === undefined) timer = window.setInterval(due, 15000);
  }
  function stop() {
    if (timer !== undefined) window.clearInterval(timer);
    if (pending !== undefined) window.cancelIdleCallback(pending);
    timer = pending = undefined;
  }
  return { start, stop };
}
