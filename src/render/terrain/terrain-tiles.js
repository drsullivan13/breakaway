import * as T from "three";
import { surveyPhoto, releasePhoto } from "./survey-photo.js";

// Each texture unit owns at most one live photograph and one pending
// request. The regional map is borrowed and survives every replacement.
export function terrainTiles(base, soft, name, count, width, height) {
  const uniforms = {};
  const slots = Array.from({ length: count }, (_, i) => ({
    id: -1,
    request: null,
    map: (uniforms[name + "Map" + i] = { value: base }),
    rect: (uniforms[name + "Rect" + i] = { value: new T.Vector3() }),
  }));

  async function replace(slot, id, path, x, z) {
    slot.request?.abort();
    slot.request = null;
    if (slot.map.value !== base) releasePhoto(slot.map.value);
    slot.map.value = base;
    slot.rect.value.set(0, 0, 0);
    slot.id = id;
    if (id < 0) return;

    const request = (slot.request = new AbortController());
    try {
      const bitmap = await surveyPhoto(
        path,
        soft,
        request.signal,
        width,
        height,
      );
      // Bitmap decoding can finish after a switchback or checkpoint jump.
      if (slot.request !== request) {
        bitmap.close();
        return;
      }
      const texture = new T.Texture(bitmap);
      texture.flipY = false;
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = soft ? 1 : 4;
      texture.needsUpdate = true;
      slot.map.value = texture;
      slot.rect.value.set(x, z, 0);
    } catch (error) {
      if (!request.signal.aborted)
        console.warn("Using regional imagery for " + path, error);
    } finally {
      if (slot.request === request) slot.request = null;
    }
  }

  function fade(slot, amount) {
    const rect = slot.rect.value;
    if (slot.map.value !== base && rect.z < 1)
      rect.z = Math.min(1, rect.z + amount);
  }

  return { uniforms, slots, replace, fade };
}
