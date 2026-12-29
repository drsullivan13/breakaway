import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  for (const hz of [44100, 48000]) {
    const levels = await page.evaluate(async (hz) => {
      const { bikeSound } = await import("/audio/bike-sound.js");
      const { windStart } = await import("/practice/wind-practice.js");
      const ctx = new OfflineAudioContext(2, hz * 7, hz);
      const mix = bikeSound(ctx);
      const p = { s: windStart, x: 0, v: 6.6, rpm: 87, watts: 320, gear: 8 };
      const r = { p, braking: 0, wind: 1 };
      mix.update(r, 0);
      p.draft = 0.65;
      mix.update(r, 1);
      p.draft = 0;
      r.wind = -1;
      mix.update(r, 2);
      r.wind = 1;
      p.s += 300;
      mix.update(r, 3);
      // The road bends into a near headwind. Turn the bike under
      // constant world wind to change the exposed ear.
      p.s = windStart + 120;
      p.crossSpeed = -1.7;
      mix.update(r, 4);
      p.crossSpeed = 1.7;
      mix.update(r, 5);
      r.wind = 0;
      mix.update(r, 6);
      mix.quiet(6.85);
      const pcm = await ctx.startRendering();
      return Array.from({ length: 7 }, (_, second) =>
        [0, 1].map((channel) => {
          const data = pcm.getChannelData(channel);
          let sum = 0;
          for (let i = hz * second + hz / 2; i < hz * second + hz * 0.8; i++)
            sum += data[i] ** 2;
          return Math.sqrt(sum / (hz * 0.3));
        }),
      );
    }, hz);
    console.table(levels);
    const [start, draft, reverse, end, turningLeft, turningRight, calm] = levels;
    assert(start[1] > 1.1 * start[0]);
    assert(draft[1] > draft[0] && draft[1] < start[1]);
    assert(draft[1] / draft[0] < start[1] / start[0]);
    assert(reverse[0] > 1.1 * reverse[1]);
    assert(end[0] > 1.05 * end[1]);
    assert(turningLeft[1] > turningLeft[0]);
    assert(turningRight[0] > turningRight[1]);
    assert(Math.abs(calm[0] - calm[1]) < 0.00001);
  }
} finally {
  await browser.close();
}
