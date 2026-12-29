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

// Serve only the requested fixture. No tests or dependencies ship in dist.
export function serveModule(page, path, url = "/" + path) {
  return page.route("**" + url, (route) =>
    route.fulfill({ path, contentType: "text/javascript" }),
  );
}

export function trackErrors(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}
