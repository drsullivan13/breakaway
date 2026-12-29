import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  const summaries = await page.evaluate(async () => {
    const { results } = await import("/ui/results.js");
    const { race } = await import("/race.js");
    const host = document.createElement("div");
    const output = [];
    for (const gap of [0, 0.0003, 0.021, -0.021, null]) {
      const r = race();
      r.time = 9000;
      for (const q of r.group) Object.assign(q, { s: 65000, v: 0, finish: 9000 + q.id });
      if (gap === null) {
        for (const q of r.group.slice(1))
          Object.assign(q, { s: 64999 - 3 * q.id, v: 6, finish: null });
      } else r.group[1].finish = 9000 + gap;
      const close = results(host, r, "");
      const summary = host.querySelector(".result-summary div:last-child");
      if (gap === null) {
        output.push(summary.textContent);
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(Error("Missing winning margin")), 10000);
          const observer = new MutationObserver(() => {
            clearTimeout(timeout);
            observer.disconnect();
            resolve();
          });
          observer.observe(summary, { childList: true, subtree: true, characterData: true });
        });
      }
      output.push(summary.textContent);
      close();
    }
    return output;
  });
  assert.deepEqual(summaries.slice(0, 5), [
    "ResultShared win", "Won by<0.001", "Won by00:00.021", "To winner+00:00.021", "ResultWinner",
  ]);
  assert.match(summaries[5], /^Won by00:00\./);
  console.log(summaries);
} finally {
  await browser.close();
}
