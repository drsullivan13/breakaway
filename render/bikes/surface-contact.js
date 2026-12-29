import { ringCentre, ringInner, ringOuter } from "../../road-markings.js";

// Match the shader's smooth transition onto the paved roundabout.
function repairWeight(offset) {
  const t = Math.min(1, Math.max(0, (Math.abs(offset) - ringInner) / (ringOuter - ringInner)));
  return t * t * (3 - 2 * t);
}

// Read the same repeating RG8 field as the asphalt shader. Offsets are
// measured from texel centres. No texture readback or extra terrain queries.
function relief(data, x, metres, repairs) {
  const u = (x + 0.208 * Math.sin(metres * 0.127)) * 32 + 127.5;
  // Match wearPlace in canopy.js. Reuse the long wave for the height
  // of the repairs so a faded seal gives a smaller pulse.
  const age = Math.sin(metres * 0.021);
  const v = (metres + 1.6 * Math.sin(metres * 0.073) + 3.4 * age) * 32 - 0.5;
  repairs *= 0.72 + 0.28 * age;
  const i = Math.floor(u), j = Math.floor(v);
  const col = (i & 255) * 2, next = ((i + 1) & 255) * 2;
  const row = (j & 2047) * 512, below = ((j + 1) & 2047) * 512;
  const a = u - i, b = v - j;
  return (
    ((1 - a) * height(data, row + col, repairs) + a * height(data, row + next, repairs)) * (1 - b) +
    ((1 - a) * height(data, below + col, repairs) + a * height(data, below + next, repairs)) * b
  );
}

function height(data, k, repairs) {
  return (data[k] * repairs - 0.42 * data[k + 1]) / 255;
}

function tyre() {
  return {
    x: 0, metres: 0, station: undefined, lastOffset: 0, slopeX: 0, slopeZ: 0,
    lastX: 0, lastMetres: 0, lastHeight: 0, residual: 0, pulse: 0,
  };
}

// An edge gives a short pulse. A long flat repair should ride quietly.
// Cover the swept path at low frame rates, with a hard cap during fast-forward.
function cross(wheel, data, s, reset, dt) {
  const offset = (wheel.station ?? s) - ringCentre;
  const prior = wheel.lastOffset;
  wheel.lastOffset = offset;
  const dx = wheel.x - wheel.lastX, ds = wheel.metres - wheel.lastMetres;
  wheel.lastX = wheel.x;
  wheel.lastMetres = wheel.metres;
  if (reset) {
    wheel.lastHeight = relief(data, wheel.x, wheel.metres, repairWeight(offset));
    wheel.residual = 0;
    return 0;
  }
  // Keep the sampling grid attached to the wheel path across frames.
  // A high-refresh display can present several frames between samples.
  const distance = Math.sqrt(dx * dx + ds * ds);
  const swept = wheel.residual + distance;
  const count = Math.floor(swept * 16 + 1e-7);
  if (!count) {
    wheel.residual = swept;
    return 0;
  }
  // Long fast-forward steps still cover the full path in bounded work.
  const steps = Math.min(32, count);
  const spacing = count > 32 ? distance / steps : 1 / 16;
  const remaining = count > 32 ? 0 : Math.max(0, swept - steps * spacing);
  wheel.residual = remaining;
  const fade = 16 * dt / distance;
  const decay = steps > 1 ? Math.exp(-fade * spacing) : 1;
  // Outside the two short transitions, skip the per-sample blend.
  const plain = (prior >= ringOuter && offset >= ringOuter) ||
    (prior <= -ringOuter && offset <= -ringOuter);
  let peak = 0;
  for (let i = steps - 1; i >= 0; i--) {
    const back = (remaining + i * spacing) / distance;
    const repairs = plain ? 1 : repairWeight(offset + (prior - offset) * back);
    const h = relief(data, wheel.x - dx * back, wheel.metres - ds * back, repairs);
    peak = Math.max(peak * decay, Math.abs(h - wheel.lastHeight) - 0.045);
    wheel.lastHeight = h;
  }
  return peak && remaining ? peak * Math.exp(-fade * remaining) : peak;
}

function response(previous, hit) {
  const pulse = Math.max(previous, Math.min(1, hit));
  return pulse < 0.001 ? 0 : pulse;
}

export function surfaceContact() {
  const front = tyre(), rear = tyre();
  let lastTime;
  function reset() {
    lastTime = undefined;
    front.station = rear.station = undefined;
    front.pulse = rear.pulse = 0;
  }
  function update(race, data) {
    const { s, v } = race.p;
    const dt = race.time - lastTime;
    if (!data || data.length !== 256 * 2048 * 2 || !Number.isFinite(front.metres + rear.metres)) {
      reset();
      return 0;
    }
    if (dt === 0) return Math.max(front.pulse, rear.pulse);
    const restart = !(dt > 0 && dt <= 0.3) || Math.abs(front.metres - front.lastMetres) > 8;
    lastTime = race.time;
    const fork = cross(front, data, s, restart, dt);
    const saddle = cross(rear, data, s, restart, dt);
    const speed = v < 0.5 ? 0 : Math.min(1, v / 12) * (race.weather === 2 ? 0.4 : 1);
    // Keep the reactions distinct. Only the sound mix needs a combined hit.
    const decay = restart || v < 0.5 ? 0 : Math.exp(-16 * dt);
    front.pulse = response(front.pulse * decay, speed * fork);
    rear.pulse = response(rear.pulse * decay, speed * 0.72 * saddle);
    return Math.max(front.pulse, rear.pulse);
  }
  return { front, rear, update, reset };
}
