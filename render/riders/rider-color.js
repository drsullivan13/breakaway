import { uploadSpan } from "../../instance-updates.js";
import { Color } from "three";

// Only the fixed team, equipment and skin swatches belong here. Scenery
// uses procedural colors and must never accumulate in this map.
const palette = new Map();
export function riderColor(hex) {
  let value = palette.get(hex);
  if (!value) {
    value = new Color(hex);
    palette.set(hex, value);
  }
  return value;
}

// Compare in the buffer's precision. Slots can change owners after a pass,
// so the existing GPU-bound array is the source of truth, not the rider id.
function sameColor(data, index, rgb) {
  const i = index * 3;
  return (
    data[i] === Math.fround(rgb.r) &&
    data[i + 1] === Math.fround(rgb.g) &&
    data[i + 2] === Math.fround(rgb.b)
  );
}

export function setRiderColor(mesh, index, hex) {
  const rgb = riderColor(hex);
  if (mesh.instanceColor && sameColor(mesh.instanceColor.array, index, rgb)) return;
  mesh.setColorAt(index, rgb);
  uploadSpan(mesh.instanceColor, index, index + 1);
}

export function setTrim(attribute, index, hex) {
  // Thigh instances arrive in consecutive left/right pairs.
  if (attribute.meshPerAttribute === 2) {
    if (index & 1) return;
    index >>= 1;
  }
  const rgb = riderColor(hex);
  if (sameColor(attribute.array, index, rgb)) return;
  attribute.setXYZ(index, rgb.r, rgb.g, rgb.b);
  uploadSpan(attribute, index, index + 1);
}

// Rider IDs and atlas tile indices are small integers, exact in Float32.
export function setKitIndex(attribute, index, value) {
  if (attribute.array[index] === value) return;
  attribute.setX(index, value);
  uploadSpan(attribute, index, index + 1);
}
