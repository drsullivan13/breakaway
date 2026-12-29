import { unpack } from "../../packed.js";
// Delta from a plane through the west, north and north-west samples.
// Integer overflow in the typed arrays is intentional and exactly reversible.
export const surveys = {
  near: {
    pack: "near16.pack",
    Type: Uint16Array,
    stride: 49,
    size: 651 * 2403,
  },
  terrain: {
    pack: "terrain16.pack",
    Type: Int16Array,
    stride: 1280,
    size: 1280 * 640,
  },
  relief: {
    pack: "relief.pack",
    Type: Uint8Array,
    stride: 2048,
    size: 2048 * 1024,
  },
};
// Most 16-bit residuals are within ±127. A bias makes their high byte
// zero. Keep those bytes together so gzip can encode them as long runs.
export const blockSize = 8192;

// A running sum of the residuals gives the height change from the
// previous row. Add that row once to recover the original samples.
// Both signed and unsigned 16-bit grids wrap to the same bit pattern.
function restoreWords(buffer, stride) {
  const data = new Uint16Array(buffer);
  let rise = 0;
  const bytes = new Uint8Array(buffer);
  const low = new Uint8Array(blockSize);
  for (let i = 0; i < data.length; i += blockSize) {
    const count = Math.min(blockSize, data.length - i);
    const high = 2 * i + count;
    // Output overwrites the low bytes first. High bytes are consumed
    // before their slots are reused, including in the final short block.
    low.set(bytes.subarray(2 * i, high));
    for (let j = 0; j < count; j++) {
      rise = (rise + low[j] + (bytes[high + j] << 8) - 128) & 0xffff;
      const k = i + j;
      data[k] = rise + (k < stride ? 0 : data[k - stride]);
    }
  }
}

export function restoreSurvey(name, buffer) {
  const { Type, stride, size } = surveys[name];
  if (buffer.byteLength !== size * Type.BYTES_PER_ELEMENT)
    throw Error("Incomplete survey " + name);
  if (Type.BYTES_PER_ELEMENT === 2) restoreWords(buffer, stride);
  else {
    const data = new Uint8Array(buffer);
    let rise = 0;
    for (let i = 0; i < size; i++) {
      rise += data[i];
      data[i] = rise + (i < stride ? 0 : data[i - stride]);
    }
  }
  return buffer;
}
export async function loadSurvey(name) {
  if (typeof DecompressionStream === "function") {
    try {
      return restoreSurvey(name, await unpack(surveys[name].pack));
    } catch (error) {
      console.warn("Using raw terrain for " + name, error);
    }
  }
  const raw = await fetch(name + ".bin");
  const data = await raw.arrayBuffer();
  const { Type, size } = surveys[name];
  if (!raw.ok || data.byteLength !== size * Type.BYTES_PER_ELEMENT)
    throw Error("Missing survey " + name);
  return data;
}
