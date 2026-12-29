import * as T from "three";

// Each sample belongs to one interior edge of the alternating grid.
// Index by tile once, keeping the performance path free of this data.
export function readCrests(buffer) {
  const tiles = new Map();
  for (const record of new Uint32Array(buffer)) {
    const x = record & 4095,
      z = (record >>> 12) & 4095;
    const key = (x >> 7) + 32 * (z >> 7);
    if (!tiles.has(key)) tiles.set(key, []);
    tiles.get(key).push(record);
  }
  return tiles;
}
export async function loadCrests() {
  try {
    const res = await fetch("crests.bin");
    if (!res.ok) throw Error(res.status);
    return readCrests(await res.arrayBuffer());
  } catch (e) {
    console.warn("Using regional grid for crests", e);
    return new Map();
  }
}
export function refineCrests(g, tiles, x, z) {
  const samples = tiles.get((x >> 7) + 32 * (z >> 7));
  if (!samples) return;
  const count = 65 * 65;
  const marked = new Uint16Array(129 * 129);
  const attrs = g.attributes;
  const arrays = Object.entries(attrs).map(([name, a]) => {
    const data = new a.array.constructor((count + samples.length) * a.itemSize);
    data.set(a.array);
    g.setAttribute(name, new T.BufferAttribute(data, a.itemSize));
    return [data, a.itemSize];
  });
  for (let k = 0; k < samples.length; k++) {
    const record = samples[k],
      u = record & 127,
      v = (record >>> 12) & 127;
    const dx = u & 1,
      dz = (v & 1) * (((u >> 1) + (v >> 1)) & 1 ? -1 : 1);
    const a = (u - dx + (v - dz) * 65) / 2,
      b = (u + dx + (v + dz) * 65) / 2;
    const i = count + k;
    marked[u + 129 * v] = i;
    // Interpolate all original attributes including normals. At the
    // switch the new point lies on its parent edge to within 1/32 m.
    for (const [data, n] of arrays)
      for (let j = 0; j < n; j++) {
        const avg = (data[n * a + j] + data[n * b + j]) * 0.5;
        data[n * i + j] = data instanceof Int16Array ? Math.round(avg) : avg;
      }
    const change = (record >> 24) * 0.25;
    attrs.position.array[i * 3 + 1] += change;
    attrs.ridgeDelta.array[i * 2] -= change * 16;
  }
  const src = g.index.array,
    result = new Uint16Array(src.length + 6 * samples.length);
  let j = 0;
  function emit(a, b, c) {
    result[j++] = a;
    result[j++] = b;
    result[j++] = c;
  }
  function edge(a, b) {
    return marked[a + b + 64 * (Math.floor(a / 65) + Math.floor(b / 65))];
  }
  function split(a, b, c, p, q, r) {
    // p is on ab, q on bc and r on ca. Rotate to put the first
    // subdivided edge after an intact edge for the two partial cases.
    if (!p && !q && !r) return emit(a, b, c);
    if (!p || (r && !q)) return split(b, c, a, q, r, p);
    emit(a, p, r || c);
    if (r) {
      emit(p, b, q);
      emit(q, c, r);
      emit(p, q, r);
    } else if (q) {
      emit(p, b, q);
      emit(p, q, c);
    } else emit(p, b, c);
  }
  for (let i = 0; i < src.length; i += 3) {
    const a = src[i],
      b = src[i + 1],
      c = src[i + 2];
    split(a, b, c, edge(a, b), edge(b, c), edge(c, a));
  }
  if (j !== result.length) throw Error("Inconsistent crest edges");
  g.setIndex(new T.BufferAttribute(result, 1));
}
