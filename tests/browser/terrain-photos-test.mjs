import assert from "node:assert/strict";
import { launchBrowser } from "../helpers/browser.mjs";
import { trackTerrainPhotos, waitForTerrain } from "../helpers/terrain-photos.mjs";

const browser = await launchBrowser({ webgl: false });
try {
  const page = await browser.newPage();
  await page.evaluate(() => {
    window.fetch = async (url) => {
      if (url.endsWith("offline")) throw Error("offline");
      return {
        ok: !url.endsWith("404"),
        async blob() {
          if (url.endsWith("body")) throw Error("body");
          return new Blob([url]);
        },
      };
    };
    window.createImageBitmap = async (blob) => {
      if ((await blob.text()).endsWith("broken")) throw Error("broken");
      return {};
    };
  });
  await page.evaluate(trackTerrainPhotos);
  const counts = await page.evaluate(async () => {
    const read = async (url, options) => (await fetch(url, options)).blob();
    const snapshot = () => [window.loading, window.decoded];
    const controller = new AbortController();
    const canceled = await read("compact/ridges/test", { signal: controller.signal });
    const valid = await read("valley/test");
    const before = snapshot();
    controller.abort();
    const after = snapshot();
    await createImageBitmap(canceled);
    await createImageBitmap(await read("unrelated/test"));
    await fetch("valley/404");
    const failures = await Promise.allSettled([
      fetch("valley/offline"),
      read("ridges/body"),
      read("compact/valley/broken").then(createImageBitmap),
    ]);
    const pending = snapshot();
    await createImageBitmap(valid);
    return [before, after, pending, snapshot(), failures.map((r) => r.status)];
  });
  assert.deepEqual(counts, [
    [2, 0],
    [1, 0],
    [1, 0],
    [0, 1],
    ["rejected", "rejected", "rejected"],
  ]);
  await waitForTerrain(page);
} finally {
  await browser.close();
}
