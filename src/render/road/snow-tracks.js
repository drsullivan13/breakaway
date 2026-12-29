import { firstAtOrBehind } from "../../sim/field-order.js";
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
  let owner, time, first, data, lastS, lastX, lastSeen;
  let sample = 0;
  let source, region, occupiedLeft, occupiedRight;
  let full = false;
  // One rectangle covers every physics step since the last draw. Coordinates
  // are physical texture pixels, including when the ring wraps at row zero.
  function changed(row, left, right) {
    region.min.x = Math.min(region.min.x, left);
    region.max.x = Math.max(region.max.x, right);
    region.min.y = Math.min(region.min.y, row);
    region.max.y = Math.max(region.max.y, row + 1);
  }
  function flush(renderer) {
    if (!owner) return;
    const map = texture.value;
    if (full) {
      map.needsUpdate = true;
      renderer.initTexture(map);
      full = false;
    } else if (!region.isEmpty()) {
      renderer.copyTextureToTexture(source, map, region, region.min);
    } else return;
    region.makeEmpty();
  }
  function allocate() {
    data = new Uint8Array(width * rows);
    lastS = new Float64Array(176);
    lastX = new Float32Array(176);
    lastSeen = new Uint32Array(176);
    occupiedLeft = new Uint16Array(rows);
    occupiedRight = new Uint16Array(rows);
    region = new T.Box2();
    // Three.js update ranges only support RGBA. Keep a CPU-only source
    // sharing the same bytes for rectangular copies to the single-channel map.
    source = new T.DataTexture(data, width, rows, T.RedFormat);
    const map = new T.DataTexture(data, width, rows, T.RedFormat);
    map.wrapT = T.RepeatWrapping;
    map.magFilter = map.minFilter = T.LinearFilter;
    texture.value = map;
  }
  function update(race, riders = race.group) {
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
    if (reset) {
      full = true;
      data.fill(0);
      occupiedLeft.fill(width);
      occupiedRight.fill(0);
      lastSeen.fill(0);
      sample = 1;
    } else {
      for (let r = first; r < start; r++) {
        const row = r & (rows - 1);
        const left = occupiedLeft[row],
          right = occupiedRight[row];
        if (left >= right) continue;
        const base = row * width;
        data.fill(0, base + left, base + right);
        changed(row, left, right);
        occupiedLeft[row] = width;
        occupiedRight[row] = 0;
      }
    }
    first = start;
    focus.value = race.p.s;
    owner = race;
    time = race.time;
    // Only connect consecutive samples. A culled rider can return inside
    // the mask without ever being visited while outside it.
    sample++;
    const back = focus.value - 50;
    const front = focus.value + 84;
    // The first draw can follow a jump to a different station. Its old
    // ordering belongs to the previous scene until physics runs again.
    const sorted = !reset && race.maxAdvance != null;
    const begin = sorted ? firstAtOrBehind(riders, front) : 0;
    const cutoff = sorted ? back - race.maxAdvance - 0.001 : -Infinity;
    for (let i = begin; i < riders.length; i++) {
      const q = riders[i];
      if (q.previous < cutoff) break;
      if (q.s < back || q.s > front) continue;
      const id = q.id;
      // Match the wheelbase and yaw limit used by the rendered bicycle.
      const yaw = Math.max(
        -0.26,
        Math.min(0.26, Math.atan2(q.crossSpeed || 0, Math.max(3, q.v))),
      );
      const s = (q.s - 0.51 * Math.cos(yaw)) * rate - 0.5;
      const x = (q.x - 0.51 * Math.sin(yaw)) * 32 + width / 2 - 0.5;
      const old = lastSeen[id] === sample - 1 ? lastS[id] : NaN,
        left = lastX[id];
      lastSeen[id] = sample;
      lastS[id] = s;
      lastX[id] = x;
      // Deposit once at each row centre. Pausing, camera moves and higher
      // display refresh rates cannot repeatedly compress a stationary tyre.
      if (!(s > old) || old >= start + rows || s < start || s - old > rows)
        continue;
      const stop = Math.min(Math.floor(s), start + rows - 1);
      for (let r = Math.max(start, Math.floor(old) + 1); r <= stop; r++) {
        const centre = left + (x - left) * ((r - old) / (s - old));
        const row = r & (rows - 1);
        const base = row * width;
        const lo = Math.max(0, Math.ceil(centre - 1.6));
        const hi = Math.min(width, Math.floor(centre + 1.6) + 1);
        if (lo >= hi) continue;
        for (let i = lo; i < hi; i++) {
          const d = (i - centre) / 1.6;
          const k = base + i;
          data[k] = Math.min(255, data[k] + Math.round((1 - d * d) * 137));
        }
        occupiedLeft[row] = Math.min(occupiedLeft[row], lo);
        occupiedRight[row] = Math.max(occupiedRight[row], hi);
        changed(row, lo, hi);
      }
    }
  }
  return { texture, focus, update, flush };
}
