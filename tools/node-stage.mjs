// Load the same URLs as the game from the local build in Node tests and bakes.
// Browser tests restore the native fetch before starting Playwright.
import { readFileSync } from "node:fs";

const original = globalThis.fetch;
globalThis.fetch = async (path) => new Response(readFileSync("dist/" + path));

export function restoreFetch() {
  globalThis.fetch = original;
}
