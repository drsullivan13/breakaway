import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  for (const hz of [44100, 48000]) {
    const data = await page.evaluate(async (hz) => {
      const { bikeSound } = await import("./bike-sound.js");
      const { race } = await import("./race.js");
      async function render(settings) {
        const ctx = new OfflineAudioContext(1, hz * 2, hz);
        const r = race();
        r.group.splice(1);
        Object.assign(r.p, {
          s: 14400,
          x: 0,
          v: 12,
          rpm: 90,
          gear: 8,
          watts: 360,
          ...settings,
        });
        r.weather = settings.weather || 0;
        r.braking = settings.braking || 0;
        const mix = bikeSound(ctx);
        mix.update(r, 0);
        if (settings.change) {
          r.p.shiftRemaining = 0.1;
          r.p.shiftDuration = 0.23;
          r.p.shifts = 1;
          mix.update(r, 0.8);
        }
        mix.quiet(1.5);
        const pcm = (await ctx.startRendering()).getChannelData(0);
        let energy = 0,
          peak = 0,
          tail = 0;
        for (let i = 0; i < pcm.length; i++) {
          const v = pcm[i];
          if (i >= hz * 0.5 && i < hz * 1.5) energy += v * v;
          peak = Math.max(peak, Math.abs(v));
          if (i >= hz * 1.8) tail = Math.max(tail, Math.abs(v));
        }
        return { rms: Math.sqrt(energy / hz), peak, tail };
      }
      const coast = { rpm: 0, watts: 0 };
      const runs = {};
      for (const [name, s] of Object.entries({
        park: { ...coast, v: 0 },
        easy: { v: 4 },
        pedal: {},
        shelter: { draft: 0.72 },
        coast,
        fast: { ...coast, v: 26 },
        brake: { ...coast, braking: 5 },
        wet: { weather: 1 },
        packed: { weather: 2, x: 1.41 },
        loose: { weather: 2 },
        shift: { change: true },
      })) {
        const { rms, peak, tail } = await render(s);
        runs[name] = { rms, peak, tail };
      }
      return runs;
    }, hz);
    console.table(data);
    for (const val of Object.values(data)) {
      assert(val.peak < 0.95 && val.tail < 1e-5);
    }
    assert.equal(data.park.peak, 0);
    assert(data.pedal.rms > data.easy.rms);
    assert(data.pedal.rms > data.shelter.rms);
    assert(data.fast.rms > data.coast.rms);
    assert(data.brake.rms > data.coast.rms);
    assert(data.wet.rms > data.pedal.rms);
    assert(data.loose.rms > data.packed.rms);
    assert(data.shift.peak > data.pedal.peak);
  }
} finally {
  await browser.close();
}
