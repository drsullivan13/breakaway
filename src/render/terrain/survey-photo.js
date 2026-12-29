// Smaller encodings use the same dimensions the browser previously
// requested from createImageBitmap. Never retry a tile that has left view.
export async function surveyPhoto(path, soft, signal, width, height) {
  async function decode(file, options = {}) {
    const res = await fetch(file, { signal });
    if (!res.ok) throw Error("Photo " + file + " returned " + res.status);
    const blob = await res.blob();
    if (signal.aborted) throw signal.reason;
    return createImageBitmap(blob, options);
  }
  if (!soft) return decode(path);
  try {
    return await decode("compact/" + path);
  } catch (error) {
    if (signal.aborted) throw error;
    return decode(path, {
      resizeWidth: width,
      resizeHeight: height,
      resizeQuality: "high",
    });
  }
}

export function releasePhoto(texture) {
  texture.dispose();
  texture.image.close();
}
