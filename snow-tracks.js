import * as T from "three";

// A quarter metre per row and 32 samples per metre across the lane.
// Rows wrap by stage distance, so two arms of a hairpin never share tracks.
const width = 256,
  rows = 512,
  rate = 4,
  behind = 48;
export function snowTracks() {
  const texture = { value: null },
    focus = { value: 0 };
  let owner, time, first, data, lastS, lastX;
  function allocate() {
    data = new Uint8Array(width * rows);
    lastS = new Float64Array(176);
    lastX = new Float32Array(176);
    const map = new T.DataTexture(data, width, rows, T.RedFormat);
    map.wrapT = T.RepeatWrapping;
    map.magFilter = map.minFilter = T.LinearFilter;
    texture.value = map;
  }
  function update(race) {
    if (race.weather !== 2) {
      owner = null;
      return;
    }
    if (!data) allocate();
    const start = Math.floor((race.p.s - behind) * rate);
    const reset =
      owner !== race ||
      race.time < time ||
      start < first ||
      start >= first + rows;
    if (!reset && race.time === time && start === first) return;
    let dirty = reset || first !== start;
    if (reset) {
      data.fill(0);
      lastS.fill(NaN);
    } else {
      for (let r = first; r < start; r++) {
        const base = (r & (rows - 1)) * width;
        data.fill(0, base, base + width);
      }
    }
    first = start;
    focus.value = race.p.s;
    owner = race;
    time = race.time;
    for (const q of race.group) {
      const id = q.id;
      if (q.s < focus.value - 50 || q.s > focus.value + 84) {
        lastS[id] = NaN;
        continue;
      }
      // Match the wheelbase and yaw limit used by the rendered bicycle.
      const yaw = Math.max(
        -0.26,
        Math.min(0.26, Math.atan2(q.crossSpeed || 0, Math.max(3, q.v))),
      );
      const s = (q.s - 0.51 * Math.cos(yaw)) * rate - 0.5;
      const x = (q.x - 0.51 * Math.sin(yaw)) * 32 + width / 2 - 0.5;
      const old = lastS[id],
        left = lastX[id];
      lastS[id] = s;
      lastX[id] = x;
      // Deposit once at each row centre. Pausing, camera moves and higher
      // display refresh rates cannot repeatedly compress a stationary tyre.
      if (!(s > old) || old >= start + rows || s < start || s - old > rows)
        continue;
      const stop = Math.min(Math.floor(s), start + rows - 1);
      for (let r = Math.max(start, Math.floor(old) + 1); r <= stop; r++) {
        const centre = left + (x - left) * ((r - old) / (s - old));
        const base = (r & (rows - 1)) * width;
        for (
          let i = Math.max(0, Math.ceil(centre - 1.6));
          i <= Math.min(width - 1, centre + 1.6);
          i++
        ) {
          const d = (i - centre) / 1.6;
          const k = base + i;
          data[k] = Math.min(255, data[k] + Math.round((1 - d * d) * 137));
        }
        dirty = true;
      }
    }
    if (dirty) texture.value.needsUpdate = true;
  }
  return { texture, focus, update };
}
