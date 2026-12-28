import { BufferAttribute, BufferGeometry, DynamicDrawUsage } from "three";
import { uploadSpan } from "../../instance-updates.js";

// Both limbs use rings joined by the same triangles. Keep the draw range
// separate from the optional shadow indices appended by limbDepth.
export function limbBuffers(rows, sides, capacity, paint) {
  const geometry = new BufferGeometry();
  const size = rows * sides;
  const vertices = capacity * size;
  const perLimb = (rows - 1) * sides * 6;
  const Index = vertices > 65535 ? Uint32Array : Uint16Array;
  const indices = new Index(capacity * perLimb);
  let cursor = 0;
  for (let limb = 0; limb < capacity; limb++) {
    for (let j = 1; j < rows; j++) {
      const start = limb * size + j * sides;
      for (let i = 0; i < sides; i++) {
        const a = start + i, b = start + (i + 1) % sides;
        indices[cursor++] = a - sides;
        indices[cursor++] = a;
        indices[cursor++] = b;
        indices[cursor++] = b;
        indices[cursor++] = b - sides;
        indices[cursor++] = a - sides;
      }
    }
  }
  geometry.setIndex(new BufferAttribute(indices, 1));
  for (const name of ["position", "normal", "color"]) {
    const attr = new BufferAttribute(new Float32Array(vertices * 3), 3);
    geometry.setAttribute(name, attr.setUsage(DynamicDrawUsage));
  }
  const { position, normal, color } = geometry.attributes;
  // A slot can change owners as riders pass or leave the camera view.
  // Keep only the inputs to its baked colors, independent of the pose.
  const slots = Array.from({ length: capacity }, () => ({}));
  let count = 0;
  function next(skin, kit, side) {
    if (count === capacity) throw new RangeError("Limb capacity exceeded");
    const slot = slots[count];
    const base = count++ * size;
    if (slot.skin !== skin || slot.kit !== kit || slot.side !== side) {
      paint(color, base, skin, kit, side);
      slot.skin = skin;
      slot.kit = kit;
      slot.side = side;
      uploadSpan(color, base, base + size);
    }
    return base;
  }
  function reset() {
    count = 0;
  }
  function finish() {
    geometry.setDrawRange(0, count * perLimb);
    if (!count) return;
    uploadSpan(position, 0, count * size);
    uploadSpan(normal, 0, count * size);
  }
  return { geometry, position, normal, next, reset, finish };
}
