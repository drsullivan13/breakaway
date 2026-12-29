import { runOut } from "./sim/classification.js";
import { prepareFinish } from "./stage/stage-route.js";

self.onmessage = async ({ data }) => {
  try {
    prepareFinish(data.stage);
    const { race } = await import("./race.js");
    runOut(race(JSON.parse(data.saved)), data.count, (batch) =>
      self.postMessage(batch),
    );
  } catch {
    self.postMessage(null);
  }
};
self.onmessageerror = () => self.postMessage(null);
