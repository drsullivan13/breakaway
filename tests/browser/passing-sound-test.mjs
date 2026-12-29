import { launchBrowser } from "../helpers/browser.mjs";
import assert from "node:assert/strict";
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  const result = await page.evaluate(async () => {
    const { bikeSound } = await import("/audio/bike-sound.js");
    const hz = 48000;
    const ctx = new OfflineAudioContext(2, hz * 6, hz);
    const mix = bikeSound(ctx);
    const p = { x: 0, s: 7000, v: 0, previous: 7000 };
    const r = { p, braking: 0, maxAdvance: 0.6 };
    const left = { x: -0.8, v: 12 };
    const right = { x: 0.8, v: 12 };
    const riders = [p, left, right];
    // Listen from a stopped bike. Two riders pass on opposite sides.
    // Include a stopped wheel, a finisher and distant moving riders.
    riders.push({ ...left, v: 0, s: p.s, previous: p.s });
    riders.push({ ...right, finish: 1, s: p.s, previous: p.s });
    for (let i = 0; i < 171; i++)
      riders.push({ x: 0, s: 6820 + i, previous: 6820 + i, v: 12 });
    for (let i = 0; i < 180; i++) {
      const now = i / 32;
      left.s = p.s + 12 * (now - 1.5);
      right.s = p.s + 12 * (now - 3.5);
      left.previous = left.s - 12 / 32;
      right.previous = right.s - 12 / 32;
      riders.sort((a, b) => b.previous - a.previous);
      mix.update(r, now, 0, riders);
    }
    mix.quiet(5.65);
    const buffer = await ctx.startRendering();
    function energy(t) {
      return [0, 1].map((channel) => {
        const data = buffer.getChannelData(channel);
        let total = 0;
        for (let j = Math.round(t * hz); j < Math.round((t + 0.1) * hz); j++)
          total += data[j] * data[j];
        return Math.sqrt(total / (hz * 0.1));
      });
    }
    return [0.5, 1.25, 1.5, 1.85, 2.7, 3.25, 3.5, 3.85, 5.8].map(energy);
  });
  console.table(result);
  for (const i of [0, 4, 8]) assert(Math.max(...result[i]) < 1e-5);
  for (const side of [0, 1]) {
    const i = side ? 6 : 2;
    assert(result[i - 1][side] > 0.0001);
    assert(result[i][side] > 3 * result[i][1 - side]);
    assert(result[i][side] > result[i - 1][side]);
    assert(result[i][side] > result[i + 1][side]);
  }
} finally {
  await browser.close();
}
