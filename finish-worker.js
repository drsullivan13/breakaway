import { runOut } from "./classification.js";

self.onmessage = async ({ data }) => {
  // Install the listener before race.js awaits route and physics downloads.
  try {
    const { race } = await import("./race.js");
    runOut(race(JSON.parse(data)), (rows) => self.postMessage(rows));
  } catch {
    self.postMessage(null);
  }
};
