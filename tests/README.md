# Testing Breakaway

Run commands from the project root after `npm ci`. Node 22 or newer is recommended.

| Command | Coverage |
| --- | --- |
| `npm run test:quick` | Camera tracking, pursuit, emergency stops and passing |
| `npm test` | Full stage with a rolling start |
| `npm test -- --grid` | Full stage from the standing grid |
| `npm run bench` | Four simulation scenarios, checkpoint digests and peak process memory |
| `node tests/desktop-controls.mjs` | Desktop steering, effort and sprint in Chromium |
| `node tests/race-controls-test.mjs` | Check that unchanged controls and elevation geometry avoid repeated DOM writes |

Browser checks need a running `npm start` on port 3000. Set `CHROMIUM_PATH` if Chromium is installed outside /usr/bin. The browser helper runs without the Chromium sandbox for this isolated test environment. Use it only with trusted local pages. Some visual checks write captures to `../scratch`.

Simulation tests import the local file adapter from `assets.mjs` before dynamically loading the race. Browser tests use `browser.mjs` to start Chromium. Reuse shared race setups in the `*-scenario.mjs` files.

## Comparing changes to race.js

When only race.js changed, save the previous version outside the project and run both orders with the same server and assets.

```sh
git show HEAD:race.js > ../before-race.js
node tests/simulation-browser.mjs ../before-race.js
REVERSE=1 node tests/simulation-browser.mjs ../before-race.js
```

The comparison checks 16 complete snapshots. Each timing is for the displayed number of simulation steps. Rendering and loading are excluded. Compare median and p95 across multiple runs on an idle machine. Peak RSS includes Node, assets and benchmark instrumentation.
