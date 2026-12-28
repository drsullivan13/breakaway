import { chromium } from "playwright-core";

export function launchBrowser({ webgl = true } = {}) {
  const args = ["--no-sandbox"];
  if (webgl) args.push("--enable-unsafe-swiftshader");
  return chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args,
  });
}
