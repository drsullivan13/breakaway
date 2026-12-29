// IGN above-ground height peaks retained after footprint, vegetation
// and road clearance checks. World x and z are whole metres.
export function gardenTrees(buffer, surface) {
  const bytes = new DataView(buffer),
    blocks = new Map();
  if (bytes.byteLength % 8) throw Error("Incomplete tree survey");
  for (let i = 0; i < bytes.byteLength; i += 8) {
    const s = bytes.getUint16(i, true),
      x = bytes.getUint16(i + 2, true),
      z = bytes.getUint16(i + 4, true);
    const ground = surface(x, z);
    if (ground == null) continue;
    const key = Math.floor(x / 192) * 1000 + Math.floor(z / 192);
    if (!blocks.has(key)) blocks.set(key, []);
    const seed =
      ((Math.imul(x, 73856093) ^ Math.imul(z, 19349663)) >>> 0) / 4294967296;
    const height = bytes.getUint8(i + 6) / 10;
    const root = Math.min(0.92, 0.13 * height);
    blocks.get(key).push({
      s,
      x,
      z,
      y: ground - root,
      height: height + root,
      width: bytes.getUint8(i + 7) / 10,
      turn: seed * Math.PI,
      flip: seed < 0.5 ? -1 : 1,
      kind: 2 + (Math.floor(seed * 157) % 2),
      light: 0.78 + 0.28 * ((seed * 33) % 1),
    });
  }
  return blocks;
}

export async function loadGardens() {
  try {
    const res = await fetch("gardens.bin");
    if (!res.ok) throw Error(res.status);
    const buf = await res.arrayBuffer();
    if (buf.byteLength % 8) throw Error("Truncated survey");
    return buf;
  } catch (err) {
    console.warn("Village trees unavailable", err);
    return new ArrayBuffer(0);
  }
}

// Some house plots have no existing woodland draw. Keep their vertices
// static and select a single index range for all visible plots together.
export function gardenWindow(gardens, groves, create) {
  const items = [],
    ranges = [];
  for (const [key, trees] of gardens) {
    if (groves.has(key)) continue;
    ranges.push([
      Math.floor(key / 1000),
      key % 1000,
      items.length * 12,
      trees.length * 12,
    ]);
    items.push(...trees);
  }
  if (!items.length) return () => {};
  const mesh = create(items),
    g = mesh.geometry,
    index = g.index,
    source = index.array.slice();
  mesh.frustumCulled = false;
  return (x, z) => {
    let count = 0;
    for (const [a, b, offset, n] of ranges) {
      if (Math.abs(a - x) > 2 || Math.abs(b - z) > 2) continue;
      index.array.set(source.subarray(offset, offset + n), count);
      count += n;
    }
    mesh.visible = count > 0;
    g.setDrawRange(0, count);
    if (count) {
      index.clearUpdateRanges();
      index.addUpdateRange(0, count);
      index.needsUpdate = true;
    }
  };
}
