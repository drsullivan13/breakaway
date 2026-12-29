import { TextureLoader } from "three";

// A cached page may outlive one of the compact encodings. Leave the
// original JPEG path usable if the new file is absent or fails to decode.
export async function stageTexture(name, soft) {
  const loader = new TextureLoader();
  if (soft) {
    try {
      return await loader.loadAsync("compact/" + name + ".webp");
    } catch {
      console.warn("Loading original texture", name);
    }
  }
  return loader.loadAsync(name + ".jpg");
}
