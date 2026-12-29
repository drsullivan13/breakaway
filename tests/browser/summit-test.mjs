import { launchBrowser } from "../helpers/browser.mjs";
import assert from "node:assert/strict";
import { spectatorZone, crowdLevel } from "../../src/stage/summit.js";
for (const gate of [0, 15000, 37000, 65000]) {
  assert(spectatorZone(gate));
  assert(crowdLevel(gate) > crowdLevel(gate + (gate === 0 ? 220 : -220)));
}
for (const s of [650, 13700, 31000, 44000, 64000])
  assert.equal(crowdLevel(s), 0);
// Each approach and exit extends 65 metres past the spectator zone.
for (const [start, end] of [
  [0, 460],
  [14480, 15520],
  [36480, 37520],
  [64480, 65032],
]) {
  assert.equal(crowdLevel(start - 65), 0);
  assert(crowdLevel(start - 64) > 0);
  assert(crowdLevel(end + 64) > 0);
  assert.equal(crowdLevel(end + 65), 0);
}
const b = await launchBrowser({ webgl: false });
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  p.setDefaultTimeout(15000);
  let downloads = 0;
  p.on("request", (r) => {
    if (r.url().endsWith("cheers.mp3")) downloads++;
  });
  await p.route("**/engine.js", (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: "export const create=()=>{document.body.prepend(document.createElement('canvas'));return ()=>null};",
    }),
  );
  await p.addInitScript(() => {
    window.gains = [];
    window.sources = [];
    const connect = GainNode.prototype.connect,
      createSource = AudioContext.prototype.createBufferSource;
    GainNode.prototype.connect = function (target, ...args) {
      if (target === this.context.destination) window.gains.push(this);
      return connect.call(this, target, ...args);
    };
    AudioContext.prototype.createBufferSource = function () {
      const source = createSource.call(this);
      window.sources.push(source);
      return source;
    };
  });
  await p.goto("http://localhost:3000");
  assert.equal(downloads, 0);
  await p.tap("#sound");
  await p.waitForFunction(
    () =>
      window.sources.length === 9 &&
      window.sources.every((s) => s.loop) &&
      window.sources.some(
        (s) => s.buffer.numberOfChannels === 2 && s.buffer.duration > 18,
      ),
  );
  await p.tap("#start");
  await p.waitForFunction(
    () => window.gains[1].gain.value > 0.5 && window.gains[0].gain.value > 0.5,
  );
  await p.tap("#pause");
  await p.waitForFunction(() => window.gains[1].gain.value < 0.001);
  await p.selectOption("#mix", "off");
  await p.tap("#resume");
  await p.waitForTimeout(400);
  assert.equal(
    await p.evaluate(
      () =>
        window.gains[1].gain.value < 0.001 &&
        window.gains[0].gain.value < 0.001 &&
        window.gains[0].context.state === "suspended",
    ),
    true,
  );
  await p.tap("#pause");
  await p.selectOption("#mix", "on");
  await p.tap("#resume");
  await p.waitForFunction(
    () => window.gains[1].gain.value > 0.5 && window.gains[0].gain.value > 0.5,
  );
  // Resume inside the 180 ms fade window, at the same grid position.
  await p.evaluate(() => {
    const button = document.querySelector("#sound");
    button.click();
    button.click();
  });
  await p.waitForTimeout(300);
  assert(
    await p.evaluate(
      () =>
        window.sources.length === 9 &&
        window.gains[0].context.state === "running" &&
        window.gains.every((node) => node.gain.value > 0.5),
    ),
  );
  await p.tap("#pad-menu");
  await p.tap("#radio-open");
  await p.waitForFunction(() => window.gains[0].context.state === "suspended");
  await p.tap("#back-to-race");
  await p.waitForFunction(
    () => window.gains[0].context.state === "running" && window.gains[0].gain.value > 0.5,
  );
  assert.equal(downloads, 1);
  assert.deepEqual(errors, []);
  console.log(
    "Crowd envelope, stereo loop decoding, touch controls, pause, mute and resume passed",
  );
} finally {
  await b.close();
}
