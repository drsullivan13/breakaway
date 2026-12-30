import assert from "node:assert/strict";
import { serveModule, launchBrowser, trackErrors } from "../helpers/browser.mjs";

// Two identical stripes near opposite edges. Only the right one moves
// with the camera. Read the finished frame, including antialiasing.
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ reducedMotion: "no-preference" });
  const errors = trackErrors(page);
  await page.route("**/blur.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<link rel="icon" href="data:,">
      <script type="importmap">{"imports":{"three":"/three.module.js"}}</script>`,
    }),
  );
  await serveModule(page, "node_modules/three/build/three.module.js", "/three.module.js");
  await serveModule(page, "node_modules/three/build/three.core.js", "/three.core.js");
  await serveModule(page, "src/render/effects.js", "/render/effects.js");
  await serveModule(page, "src/render/instance-updates.js", "/render/instance-updates.js");
  await page.goto("http://localhost:3000/blur.html");
  await page.evaluate(async () => {
    const T = await import("three");
    const { lens, protectRider, sceneryMotion } = await import("/render/effects.js");
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(512, 64);
    const gl = renderer.getContext();
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(90, 8, 0.1, 1000);
    const finish = lens(renderer, false);
    const geometry = new T.PlaneGeometry(4, 64);
    for (const x of [24, 488]) {
      const material = new T.MeshBasicMaterial({ color: 0x999999 });
      const stripe = new T.Mesh(geometry, material);
      if (x === 24) protectRider(material);
      else sceneryMotion(material);
      stripe.position.set((x - 256) / 4, 0, -8);
      stripe.scale.setScalar(0.25);
      scene.add(stripe);
    }
    window.shot = (speed, distance = 8, background = 0.8, aligned = false, y = 4) => {
      renderer.setClearAlpha(background);
      // Keep the stripe exactly four pixels wide as its depth changes.
      const stripe = scene.children[1];
      stripe.scale.setScalar(distance / 32);
      stripe.position.set((488 - 256) * distance / 32, 0, -distance);
      renderer.render(scene, camera);
      // Aim along the ray through the right stripe. Its screen position
      // should stay fixed, even though it is near the edge of the frame.
      const rearward = stripe.position.clone().normalize().negate();
      finish(speed, aligned ? camera.projectionMatrix : null, rearward);
      const row = new Uint8Array(512 * 4);
      gl.readPixels(0, y, 512, 1, gl.RGBA, gl.UNSIGNED_BYTE, row);
      if (gl.getError() !== gl.NO_ERROR) throw Error("GL read failed");
      if (!row.every((value, i) => i % 4 !== 3 || value === 255))
        throw Error("Rider mask leaked into display alpha");
      return Array.from(row.filter((_, i) => i % 4 === 0));
    };
  });
  for (const y of [20, 32, 52]) {
    const edge = speed => page.evaluate(([v, y]) => window.shot(v, 8, 1, false, y), [speed, y]);
    assert.deepEqual(await edge(1), await edge(0), "horizon and roadside stay sharp");
  }
  const still = await page.evaluate(() => window.shot(0));
  const fast = await page.evaluate(() => window.shot(1));
  assert.deepEqual(errors, []);
  assert(still[24] > 100 && still[486] > 100);
  assert.deepEqual(fast.slice(0, 64), still.slice(0, 64));
  assert(fast[486] < still[486] - 10);
  assert.equal(fast[485], still[485], "sky stays sharp next to a near object");
  const aligned = await page.evaluate(() => window.shot(1, 8, 0.8, true));
  assert.deepEqual(aligned, still);
  const foreground = await page.evaluate(() => window.shot(1, 8, 1));
  assert(foreground[485] > still[485] + 10);
  const middle = await page.evaluate(() => window.shot(1, 24));
  const far = await page.evaluate(() => window.shot(1, 240));
  assert(middle[486] > fast[486] && middle[486] < still[486]);
  assert.deepEqual(far, still);
  assert.deepEqual(errors, []);
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.deepEqual(await page.evaluate(() => window.shot(1)), still);
  console.log(
    "Rider edges, near, middle and distant scenery motion, opaque output and reduced motion passed",
  );
} finally {
  await browser.close();
}
