// Install before navigation. A terrain photo stays pending through bitmap
// decoding, including the gap between reading the blob and starting decode.
export function trackTerrainPhotos() {
  const fetchPhoto = window.fetch;
  const decode = window.createImageBitmap;
  const pending = new WeakMap();
  window.loading = 0;
  window.decoded = 0;
  window.fetch = async (...args) => {
    if (!/^(?:compact\/)?(valley|ridges)\//.test(String(args[0])))
      return fetchPhoto(...args);
    const signal = args[1]?.signal;
    let active = true;
    window.loading++;
    function finish(success = false) {
      if (!active) return;
      active = false;
      signal?.removeEventListener("abort", cancel);
      window.loading--;
      if (success) window.decoded++;
    }
    function cancel() {
      finish();
    }
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      const response = await fetchPhoto(...args);
      if (!response.ok) {
        finish();
        return response;
      }
      const blob = response.blob.bind(response);
      response.blob = async () => {
        try {
          const data = await blob();
          pending.set(data, finish);
          return data;
        } catch (error) {
          finish();
          throw error;
        }
      };
      return response;
    } catch (error) {
      finish();
      throw error;
    }
  };
  window.createImageBitmap = async (...args) => {
    const finish = pending.get(args[0]);
    try {
      const bitmap = await decode(...args);
      finish?.(true);
      return bitmap;
    } catch (error) {
      finish?.();
      throw error;
    }
  };
}

export function waitForTerrain(page) {
  return page.waitForFunction(() => window.loading === 0 && window.decoded > 0);
}
