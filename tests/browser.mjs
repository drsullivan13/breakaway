import { chromium } from "playwright-core";

export function launchBrowser({ webgl = true } = {}) {
  const args = ["--no-sandbox"];
  if (webgl) args.push("--enable-unsafe-swiftshader");
  return chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args,
  });
}

// Hold only the game's frame callback. Browser layout, input and screenshot
// callbacks must keep running while a test inspects a moving target.
export function manualRaceFrames() {
  const next = requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (fn) =>
    fn.name === "frame" ? ((window.ride = fn), 0) : next(fn);
  localStorage.setItem("breakaway-graphics", "performance");
}
