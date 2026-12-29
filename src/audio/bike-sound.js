import { riderWindow } from "../sim/field-order.js";
import { gears, wheelRadius } from "../sim/gearing.js";
import { airflow, rollingResistance } from "../race.js";

const unit = (x) => Math.min(1, Math.max(0, x));
const tau = 2 * Math.PI;
const circumference = tau * wheelRadius;

// Web Audio keeps approaching a target until a new event changes it.
// A faster fade to the same level (for example on pause) still matters.
function smooth(param) {
  let target, decay;
  return (value, now, seconds) => {
    if (value === target && seconds === decay) return;
    param.setTargetAtTime(value, now, seconds);
    target = value;
    decay = seconds;
  };
}

// One source runs continuously for each texture. Mechanical loops are
// indexed by distance, so no timers or per-tooth audio nodes are needed.
export function bikeSound(ctx) {
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  const hz = ctx.sampleRate;
  let seed = 1123;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  function buffer(seconds) {
    return ctx.createBuffer(1, Math.round(seconds * hz), hz);
  }
  const air = buffer(3);
  const samples = air.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = noise();
  function layer(sound, type, frequency, q, offset = 0, pan) {
    const source = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    source.buffer = sound;
    source.loop = true;
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.value = frequency;
    gain.gain.value = 0;
    source.connect(filter).connect(gain);
    let balance;
    if (pan !== undefined) {
      const stereo = ctx.createStereoPanner();
      stereo.pan.value = pan;
      if (pan === 0) balance = smooth(stereo.pan);
      gain.connect(stereo).connect(master);
    } else gain.connect(master);
    source.start(0, offset);
    return {
      balance,
      level: smooth(gain.gain),
      speed: smooth(source.playbackRate),
      tone: smooth(filter.frequency),
    };
  }
  // Each impact starts with a short broadband attack followed by a
  // damped metal resonance. Vary strikes to avoid a pure oscillator.
  function strike(data, start, pitch, decay, level) {
    const base = Math.round(start * hz);
    for (let j = 0; j < decay * 7 * hz && j + base < data.length; j++) {
      const t = j / hz,
        phase = t * pitch * 2 * Math.PI;
      data[base + j] +=
        level *
        Math.exp(-t / decay) *
        (0.45 * Math.sin(phase) +
          0.21 * Math.sin(phase * 2.31) +
          0.7 * noise());
    }
  }
  function teeth(count, rate, pitch, decay) {
    const loop = buffer(count / rate),
      data = loop.getChannelData(0);
    for (let i = 0; i < count; i++) {
      const start = (i + 0.04 + 0.025 * noise()) / rate;
      strike(
        data,
        start,
        pitch * (1 + 0.09 * noise()),
        decay,
        0.6 + 0.25 * noise(),
      );
    }
    return loop;
  }
  // Equal-power stereo attenuates a centred mono source by 3 dB per
  // channel. Match the unpanned wind level and bypass this on mono.
  const stereoWind = ctx.destination.channelCount > 1;
  const wind = layer(air, "lowpass", 500, 0, 0, stereoWind ? 0 : undefined);
  const windGain = 0.012 * (stereoWind ? Math.SQRT2 : 1);
  const tyres = layer(air, "bandpass", 550, 0.86, 0.89);
  const spray = layer(air, "highpass", 2950, 0, 1.54);
  const pads = layer(air, "bandpass", 1720, 2.8, 2.12);
  // At reference speed, 36 pawl contacts per wheel revolution and
  // 68 links per second for a 50-tooth ring turning at 81.6 rpm.
  const hub = layer(teeth(144, 180, 2160, 0.00068), "highpass", 850, 0);
  const chain = layer(teeth(136, 68, 1130, 0.0018), "bandpass", 1530, 0.85);
  const shift = buffer(0.122),
    data = shift.getChannelData(0);
  strike(data, 0.001, 730, 0.007, 0.16);
  strike(data, 0.033, 420, 0.011, 0.18);
  strike(data, 0.074, 1170, 0.006, 0.08);
  // Two fixed voices share a rolling tyre and spoke loop. Offset the
  // loops to decorrelate passing wheels without a source per rider.
  const beside = teeth(72, 60, 1340, 0.0016);
  const tread = beside.getChannelData(0);
  for (let i = 0; i < tread.length; i++) tread[i] = tread[i] * 0.55 + noise() * 0.58;
  const left = layer(beside, "bandpass", 1280, 0.72, 0, -0.82);
  const right = layer(beside, "bandpass", 1280, 0.72, 0.49, 0.82);
  const nearby = {};
  function passingWheels(r, riders, now) {
    riderWindow(r, riders, -6, 6, nearby);
    let leftWeight = 0, rightWeight = 0, leftSpeed = 0, rightSpeed = 0;
    for (let i = nearby.first; i < riders.length; i++) {
      const q = riders[i];
      if (q.previous < nearby.back) break;
      if (q === r.p || q.finish || q.v <= 0.1) continue;
      const gap = q.s - r.p.s;
      const side = q.x - r.p.x;
      const d2 = gap * gap + side * side;
      if (d2 >= 36) continue;
      const strength = unit(q.v / 12) * (1 - d2 / 36) / (1 + 0.42 * d2);
      const pan = unit(0.5 + side * 0.65);
      const a = strength * (1 - pan), b = strength * pan;
      leftWeight += a;
      rightWeight += b;
      leftSpeed += a * q.v;
      rightSpeed += b * q.v;
    }
    // Bound the level in a dense pack. Weight pitch by audible speed
    // so the sound stays continuous as one rider overtakes another.
    left.level(0.22 * leftWeight / (1 + leftWeight), now, 0.045);
    right.level(0.22 * rightWeight / (1 + rightWeight), now, 0.045);
    if (leftWeight) left.speed(0.48 + 0.04 * leftSpeed / leftWeight, now, 0.07);
    if (rightWeight) right.speed(0.48 + 0.04 * rightSpeed / rightWeight, now, 0.07);
  }
  // Airflow peaks as the chest passes through mid-stroke. Reuse the
  // wind buffer with a separate offset. Skip fast-forward to avoid
  // turning the breathing rhythm into a high-frequency flutter.
  let breath;
  function breathing(p, now, rate) {
    const effort = rate === 1 ? unit(((p.breathLoad || 0) - 0.38) / 0.62) : 0;
    if (!effort) {
      breath?.level(0, now, 0.04);
      return;
    }
    breath ??= layer(air, "bandpass", 850, 1.35, 2.56);
    const flow = Math.cos(p.breathPhase);
    const inhale = flow > 0;
    breath.tone(inhale ? 1150 : 680, now, 0.045);
    breath.level((inhale ? 0.068 : 0.098) * effort * flow * flow, now, 0.03);
  }
  let previous,
    next = 0,
    running = false;
  const state = {};
  function update(r, now = ctx.currentTime, impact = 0, riders, rate = 1) {
    // Trigger once on the first frame showing a loaded gear change.
    // Its entire transfer dip can fit between two audio updates.
    const p = r.p, shifts = p.shifts || 0;
    if (running && shifts > previous && p.shiftDuration > 0) {
      const change = ctx.createBufferSource();
      change.buffer = shift;
      change.playbackRate.value = p.shiftDuration >= 0.23 ? 0.78 : 1;
      change.connect(master);
      change.start(now);
    }
    previous = shifts;
    if (now < next) return;
    next = now + 1 / 40;
    const v = p.v,
      moving = unit(v / 2),
      fast = unit(v / 22);
    const relative = r.wind
      ? airflow(p.s, v, r.wind, state, p.crossSpeed).speed
      : v;
    // Air noise brightens as the rider leaves a wake, even before
    // wheel speed changes. Keep tyre and drivetrain pitch independent.
    const exposure = Math.sqrt(1 - 0.82 * (p.draft || 0));
    const exposedAir = Math.min(relative, 32) * exposure;
    if (wind.balance) {
      // Positive across pushes the rider right, so the wind arrives
      // at the left ear. Fade near zero airspeed and inside a wake.
      const side = r.wind ? -state.across / Math.max(5, relative) : 0;
      wind.balance(Math.round(64 * 0.72 * side * exposure) / 64, now, 0.085);
    }
    const wet = r.weather === 1,
      snow = r.weather === 2;
    const powder = snow
      ? unit((rollingResistance(2, p.x) - 0.0065) / 0.0035)
      : 0;
    const gear = gears[p.gear],
      rpm = p.rpm || 0,
      driven = rpm > 0 && p.watts > 1;
    if (!running) {
      master.gain.setTargetAtTime(0.85, now, 0.018);
      running = true;
    }
    breathing(p, now, rate);
    if (riders) passingWheels(r, riders, now);
    wind.level(windGain * exposedAir, now, 0.09);
    wind.tone(340 + 335 * unit(exposedAir / 22), now, 0.1);
    tyres.tone((snow ? 320 : 520) + 500 * fast - 280 * impact, now, 0.035);
    tyres.level(moving * (0.045 + 0.075 * fast + 0.055 * powder + 0.16 * impact), now, 0.024);
    spray.level(wet ? moving * (0.005 + 0.019 * fast) : 0, now, 0.06);
    pads.tone(1180 + 950 * fast, now, 0.06);
    pads.level(moving * 0.14 * unit(r.braking / 5), now, 0.032);
    // The ratchet clicks only as the wheel overtakes the cassette.
    // A backwards foot adjustment speeds it up. At engagement the
    // wheel is locked to the cassette, regardless of sampled cadence.
    const free = rpm ? 0 : (p.coastOmega || 0) / tau;
    const slip = driven ? 0 : Math.max(0, v / circumference - free * (gear?.ratio || 0));
    if (slip > 0) hub.speed(Math.max(0.1, slip / 5), now, 0.018);
    hub.level(0.205 * unit(slip * circumference / 2), now, 0.014);
    // Chain links travel in either direction even with zero powered rpm.
    const turns = rpm ? rpm / 60 : Math.abs(free);
    const links = turns * (gear?.front || 34);
    chain.speed(Math.max(0.1, links / 68), now, 0.025);
    const tension = driven ? 0.055 + 0.115 * unit(p.watts / 630) : 0.04 * unit(links / 25);
    chain.level(moving * tension, now, 0.018);
  }
  function quiet(now = ctx.currentTime) {
    if (!running) return;
    master.gain.setTargetAtTime(0, now, 0.009);
    for (const channel of [wind, tyres, spray, pads, hub, chain, left, right])
      channel.level(0, now, 0.012);
    breath?.level(0, now, 0.012);
    running = false;
    next = 0;
  }
  return { update, quiet };
}
