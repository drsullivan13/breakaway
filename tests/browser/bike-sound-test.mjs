import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";
const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000");
  // Count one-shot sounds separately from the continuously running loops.
  // Drive an actual shift through the solver, including frames shorter
  // than the mix interval and longer than the whole transfer dip.
  const events = await page.evaluate(async () => {
    const { bikeSound } = await import("/audio/bike-sound.js");
    const { race } = await import("/race.js");
    const { autoGear, gears, wheelRadius } = await import("/sim/gearing.js");
    const results = [];
    for (const hz of [8, 30, 60, 144]) {
      const ctx = new OfflineAudioContext(1, 48000, 48000);
      const mix = bikeSound(ctx);
      const create = ctx.createBufferSource.bind(ctx);
      const sounds = [];
      ctx.createBufferSource = () => {
        const source = create();
        sounds.push(source);
        return source;
      };
      const r = race();
      r.group.splice(1);
      const p = r.p;
      Object.assign(p, {
        s: 28205, v: 9, x: 0, gear: 8, phase: 1, drive: 1,
        watts: 320, pedalPower: 320,
        rpm: 9 * 30 / (Math.PI * wheelRadius * gears[8].ratio),
      });
      r.power = 720;
      mix.update(r, 0);
      r.tick(1 / hz);
      mix.update(r, 1 / hz);
      const first = sounds.length;
      mix.update(r, 0.2);
      // Selecting a new gear without load must not reuse the last
      // shift's duration, even if pedalling resumes before the mix.
      p.rpm = 0;
      p.shiftWait = 0;
      autoGear(p, 6);
      p.rpm = 60;
      mix.update(r, 0.3);
      const coast = sounds.length;
      p.shiftWait = 0;
      autoGear(p, 12);
      mix.update(r, 0.4);
      mix.quiet(0.5);
      p.shiftWait = 0;
      autoGear(p, 6);
      mix.update(r, 0.6);
      results.push({ first, coast, rates: sounds.map(s => s.playbackRate.value) });
    }
    return results;
  });
  console.log("Shift sounds at 8, 30, 60 and 144 Hz", events);
  for (const { first, coast, rates } of events) {
    assert.equal(first, 1);
    assert.equal(coast, 1);
    assert.equal(rates.length, 2);
    assert.equal(rates[0], 1);
    assert(Math.abs(rates[1] - 0.78) < 1e-6);
  }
  const counts = await page.evaluate(async () => {
    const { bikeSound } = await import("/audio/bike-sound.js");
    const { race } = await import("/race.js");
    const original = AudioParam.prototype.setTargetAtTime;
    let calls = 0;
    AudioParam.prototype.setTargetAtTime = function (...args) {
      calls++;
      return original.apply(this, args);
    };
    try {
      function schedule(ride, channels = 1) {
        const ctx = new OfflineAudioContext(channels, 480000, 48000);
        const mix = bikeSound(ctx);
        const r = race();
        r.wind = 1;
        for (const rider of r.group) rider.s += 16600;
        calls = 0;
        for (let frame = 0; frame < 600; frame++) {
          if (ride) {
            r.weather = Math.floor(frame / 200);
            r.brake = frame % 100 < 12 ? 0.25 : 0;
            r.tick(1 / 60);
          }
          mix.update(r, frame / 60);
        }
        return calls;
      }
      return {
        steady: schedule(false), descent: schedule(true),
        stereo: schedule(false, 2), turns: schedule(true, 2),
      };
    } finally {
      AudioParam.prototype.setTargetAtTime = original;
    }
  });
  // One master fade and eleven initial channel targets. The descent
  // previously sent all eleven targets on each of 300 mixer ticks.
  assert.equal(counts.steady, 12);
  assert.equal(counts.stereo, counts.steady + 1);
  assert(counts.turns > counts.descent && counts.turns < counts.descent + 100);
  assert(counts.descent > counts.steady && counts.descent < 3301);
  console.log("Ten-second automation event counts", counts);
  for (const hz of [44100, 48000]) {
    const data = await page.evaluate(async (hz) => {
      const { bikeSound } = await import("/audio/bike-sound.js");
      const { race } = await import("/race.js");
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
        mix.update(r, 0, settings.impact, undefined, settings.rate);
        if (settings.restart) {
          mix.quiet(0.15);
          mix.quiet(0.17);
          mix.update(r, 0.25);
        }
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
      const recovery = { ...coast, v: 0, breathLoad: 1, breathPhase: 0 };
      const runs = {};
      for (const [name, s] of Object.entries({
        park: { ...coast, v: 0 },
        inhale: recovery,
        exhale: { ...recovery, breathPhase: Math.PI },
        hold: { ...recovery, breathPhase: Math.PI / 2 },
        fastForward: { ...recovery, rate: 4 },
        quiet: { ...recovery, breathLoad: 0.3 },
        effort: { breathLoad: 1, breathPhase: 0 },
        easy: { v: 4 },
        pedal: {},
        seam: { impact: 1 },
        stopped: { ...coast, v: 0, impact: 1 },
        resumed: { restart: true },
        wheel: { draft: 0.47 },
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
    assert.equal(data.quiet.peak, 0);
    assert.equal(data.fastForward.peak, 0);
    assert(data.hold.peak < 1e-8);
    assert(data.inhale.rms > 0.002 && data.exhale.rms > 0.002);
    assert(data.effort.rms > data.pedal.rms && data.effort.rms < data.pedal.rms * 1.4);
    assert.equal(data.stopped.peak, 0);
    assert(data.seam.rms > data.pedal.rms);
    assert(data.pedal.rms > data.easy.rms);
    assert(Math.abs(data.resumed.rms / data.pedal.rms - 1) < 0.02);
    assert(data.pedal.rms > data.wheel.rms && data.wheel.rms > data.shelter.rms);
    assert(data.fast.rms > data.coast.rms);
    assert(data.brake.rms > data.coast.rms);
    assert(data.wet.rms > data.pedal.rms);
    assert(data.loose.rms > data.packed.rms);
    assert(data.shift.peak > data.pedal.peak);
  }
} finally {
  await browser.close();
}
