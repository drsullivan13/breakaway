// Read the same repeating RG8 field as the asphalt shader. Offsets are
// measured from texel centres. No texture readback or extra terrain queries.
function relief(data, x, metres, repairs) {
  const u = (x + 0.208 * Math.sin(metres * 0.127)) * 32 + 127.5;
  const v = metres * 32 - 0.5;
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
  return { x: 0, metres: 0, slopeX: 0, slopeZ: 0, lastX: 0, lastMetres: 0, lastHeight: 0 };
}

// An edge gives a short pulse. A long flat repair should ride quietly.
// Cover the swept path at low frame rates, with a hard cap during fast-forward.
function cross(wheel, data, repairs, reset, dt) {
  const dx = wheel.x - wheel.lastX, ds = wheel.metres - wheel.lastMetres;
  const steps = reset ? 1 : Math.min(32, Math.max(1, Math.ceil(Math.max(Math.abs(ds), Math.abs(dx)) * 16 - 1e-7)));
  // Let earlier impacts decay before the current frame is presented.
  const decay = steps > 1 ? Math.exp(-16 * dt / steps) : 1;
  let peak = 0;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const h = relief(data, wheel.lastX + dx * t, wheel.lastMetres + ds * t, repairs);
    peak = Math.max(peak * decay, Math.abs(h - wheel.lastHeight) - 0.045);
    wheel.lastHeight = h;
  }
  wheel.lastX = wheel.x;
  wheel.lastMetres = wheel.metres;
  return reset ? 0 : peak;
}

export function surfaceContact() {
  const front = tyre(), rear = tyre();
  let lastTime, pulse = 0;
  function reset() {
    lastTime = undefined;
    pulse = 0;
  }
  function update(race, data) {
    const { s, v } = race.p;
    const dt = race.time - lastTime;
    if (!data || data.length !== 256 * 2048 * 2 || !Number.isFinite(front.metres + rear.metres)) {
      reset();
      return 0;
    }
    if (dt === 0) return pulse;
    const restart = !(dt > 0 && dt <= 0.3) || Math.abs(front.metres - front.lastMetres) > 8;
    lastTime = race.time;
    // Blend out the repairs on the paved roundabout as in roadSurface.
    const t = Math.min(1, Math.max(0, (Math.abs(s - 16010) - 26) / 8));
    const repairs = t * t * (3 - 2 * t);
    const fork = cross(front, data, repairs, restart, dt);
    const saddle = cross(rear, data, repairs, restart, dt);
    const speed = Math.min(1, v / 12) * (race.weather === 2 ? 0.4 : 1);
    const hit = speed * Math.max(fork, 0.72 * saddle);
    pulse = restart || v < 0.5 ? 0 : Math.max(pulse * Math.exp(-16 * dt), Math.min(1, hit));
    if (pulse < 0.001) pulse = 0;
    return pulse;
  }
  return { front, rear, update, reset };
}
