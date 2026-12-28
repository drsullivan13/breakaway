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
export function setRiderColor(mesh, index, hex) {
  const rgb = riderColor(hex);
  const data = mesh.instanceColor?.array;
  const i = index * 3;
  if (
    data &&
    data[i] === Math.fround(rgb.r) &&
    data[i + 1] === Math.fround(rgb.g) &&
    data[i + 2] === Math.fround(rgb.b)
  )
    return;
  mesh.setColorAt(index, rgb);
  mesh.colorsChanged = true;
}
