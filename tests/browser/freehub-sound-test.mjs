import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  for (const hz of [44100, 48000]) {
    const rates = await page.evaluate(async (hz) => {
      const { bikeSound } = await import("/audio/bike-sound.js");
      const { gears, wheelRadius } = await import("/sim/gearing.js");
      // Isolate the two mechanical loops from the wind and tyres.
      async function render(duration) {
        const ctx = new OfflineAudioContext(1, hz * 6, hz);
        const sources = [];
        const create = ctx.createBufferSource.bind(ctx);
        ctx.createBufferSource = () => {
          const node = create();
          sources.push(node);
          return node;
        };
        const mix = bikeSound(ctx);
        for (const src of sources)
          if (src.buffer.duration !== duration) src.disconnect();
        const gear = 9,
          tau = Math.PI * 2;
        const p = { v: 4 * tau * wheelRadius, gear, rpm: 0, watts: 0 };
        const r = { p, braking: 0 };
        // 4 wheel turns per second. Run the cassette forwards, backwards,
        // up to wheel speed, then under power and finally stop.
        for (const [i, turns] of [0, 2, -2, 4, 4, 0].entries()) {
          p.coastOmega = (turns * tau) / gears[gear].ratio;
          if (i === 4) {
            p.rpm = (60 * turns) / gears[gear].ratio;
            p.watts = 400;
            p.coastOmega = 0;
          }
          if (i === 5) p.v = p.rpm = p.watts = 0;
          mix.update(r, i);
        }
        const data = (await ctx.startRendering()).getChannelData(0);
        // Count distinct impact attacks in a settled half second.
        return Array.from({ length: 6 }, (_, t) => {
          const start = t * hz + Math.round(0.4 * hz);
          const end = start + hz / 2;
          let count = 0,
            last = -hz,
            peak = 0;
          for (let i = start; i < end; i++)
            peak = Math.max(peak, Math.abs(data[i]));
          const threshold = Math.max(1e-5, 0.18 * peak);
          const gap = hz * (duration === 2 ? 0.012 : 0.0037);
          for (let i = start; i < end; i++) {
            if (Math.abs(data[i]) > threshold && i - last > gap) {
              count++;
              last = i;
            }
          }
          return count * 2;
        });
      }
      return { hub: await render(0.8), chain: await render(2) };
    }, hz);
    // A 36-tooth ratchet and a 17-tooth rear sprocket. Allow one
    // impact on either boundary of the half-second measurement.
    for (const [layer, expected] of Object.entries({
      hub: [144, 72, 216, 0, 0, 0],
      chain: [0, 34, 34, 68, 68, 0],
    })) {
      expected.forEach((rate, i) => {
        const actual = rates[layer][i];
        if (rate === 0) assert.equal(actual, 0);
        else assert(Math.abs(actual - rate) <= 2, layer + " rate " + actual);
      });
    }
    console.log(hz, rates);
  }
} finally {
  await browser.close();
}
