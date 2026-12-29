import { bikeSound } from "./bike-sound.js";
import { audience, crowdLevel } from "../stage/summit.js";

// Keep one graph for the session and unlock it from the user's gesture.
export function raceSound(button, mix, playing) {
  let context, bike, cheer, idle, station;
  let enabled = false;
  button.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z"/><path/></svg>';
  const waves = button.querySelector("path:last-child");

  function resume() {
    if (!enabled) return;
    clearTimeout(idle);
    context.resume();
  }

  function pause() {
    if (!context) return;
    const now = context.currentTime;
    bike.quiet(now);
    cheer(0, now);
    station = undefined;
    // Let the fade finish. A quick restart cancels this suspension.
    clearTimeout(idle);
    idle = setTimeout(() => context.suspend(), 180);
  }

  function select(on) {
    enabled = on;
    button.setAttribute("aria-pressed", String(on));
    mix.value = on ? "on" : "off";
    waves.setAttribute(
      "d",
      on ? "M16 8q4 4 0 8m3-11q7 7 0 14" : "M16 9l6 6m-6 0 6-6",
    );
    if (on) {
      if (!context) {
        context = new AudioContext();
        bike = bikeSound(context);
        cheer = audience(context);
      }
      resume();
    }
    if (!on || !playing()) pause();
  }

  button.onclick = () => select(!enabled);
  mix.onchange = () => select(mix.value === "on");
  select(false);

  function update(r, impact, riders, rate) {
    if (!enabled) return;
    const now = context.currentTime;
    bike.update(r, now, impact, riders, rate);
    if (station !== r.p.s) {
      station = r.p.s;
      cheer(crowdLevel(station), now);
    }
  }
  return { update, resume, pause };
}
