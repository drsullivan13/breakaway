import assert from "node:assert/strict";
import { launchBrowser } from "./browser.mjs";

// Two identical stripes near opposite edges. Only the left one moves
// with the camera. Read the finished frame, including antialiasing.
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ reducedMotion: "no-preference" });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.route("**/blur.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<link rel="icon" href="data:,">
      <script type="importmap">{"imports":{"three":"/three.module.js"}}</script>`,
    }),
  );
  await page.goto("http://localhost:3000/blur.html");
  await page.evaluate(async () => {
    const T = await import("three");
    const { lens, protectRider } = await import("/effects.js");
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setClearAlpha(1);
    renderer.setSize(512, 64);
    const gl = renderer.getContext();
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(0, 512, 64, 0, 0.1, 10);
    const finish = lens(renderer, false);
    const geometry = new T.PlaneGeometry(4, 64);
    for (const x of [24, 488]) {
      const material = new T.MeshBasicMaterial({ color: 0x999999 });
      const stripe = new T.Mesh(geometry, material);
      if (x === 24) protectRider(material);
      stripe.position.set(x, 32, -1);
      scene.add(stripe);
    }
    window.shot = (speed) => {
      renderer.render(scene, camera);
      finish(speed, null);
      const row = new Uint8Array(512 * 4);
      gl.readPixels(0, 32, 512, 1, gl.RGBA, gl.UNSIGNED_BYTE, row);
      if (gl.getError() !== gl.NO_ERROR) throw Error("GL read failed");
      if (!row.every((value, i) => i % 4 !== 3 || value === 255))
        throw Error("Rider mask leaked into display alpha");
      return Array.from(row.filter((_, i) => i % 4 === 0));
    };
  });
  const still = await page.evaluate(() => window.shot(0));
  const fast = await page.evaluate(() => window.shot(1));
  assert.deepEqual(errors, []);
  assert(still[24] > 100 && still[488] > 100);
  assert.deepEqual(fast.slice(0, 64), still.slice(0, 64));
  assert(fast[488] < still[488] - 30 && fast[484] > still[484] + 10);
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.deepEqual(await page.evaluate(() => window.shot(1)), still);
  console.log(
    "Rider edges, scenery motion, opaque output and reduced motion passed",
  );
} finally {
  await browser.close();
}
