# Developing Breakaway

[Play](https://breakaway-4im.pages.dev/) · [Physics](physics.md) · [Riders and bikes](riders.md) · [Roads and scenery](world.md) · [Testing](../tests/README.md)

## Run locally

Use Node.js 22.12 or newer, Python 3 and a WebGL 2 browser.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). After edits, run `npm run build` in another terminal and refresh. The server reads only `dist/`.

## Where to make changes

| Area | Start here |
| --- | --- |
| Race loop and controls | [src/app.js](../src/app.js), [input](../src/input/), [ui](../src/ui/), [audio](../src/audio/) |
| Riders and tactics | [src/race.js](../src/race.js), [sim](../src/sim/), [practice](../src/practice/) |
| Course and checkpoints | [src/stage/](../src/stage/), [stage data](../assets/stage/) |
| Bikes, roads, scenery and camera | [src/view.js](../src/view.js), [render](../src/render/), [textures](../assets/textures/) |
| Physics | [Blood source](../physics/), compiled module in `public/physics.wasm` |
| Menu, styles, photos, sound and fonts | [public/](../public/) |
| Offline inputs and asset preparation | [assets/source/](../assets/source/), [tools/](../tools/README.md) |
| Regression tests and benchmarks | [tests/](../tests/README.md) |

## Build and deploy

Run `npm run test:quick` for lint, a fresh build and the fast regression suite. Run `npm test` for a full stage. See the [test guide](../tests/README.md) for browser checks and benchmarks.

[The build](../tools/build.mjs) copies public files, stage data and textures into `dist/`. It generates route and terrain packs, shading mipmaps, pavement and the Three.js renderer. Shared modules keep a single browser URL so the renderer and race use the same state. Offline inputs, test fixtures and tools stay out of the build.

Cloudflare Pages runs `npm run build:pages` on pushes to `main` and publishes `dist/`. Branch previews are disabled. Commit changes to source files and assets. Generated output is ignored.

## Rebuild physics

The compiled module is included. For physics changes, use Anomaly Blood 0.0.25 and the LLVM WebAssembly toolchain.

```sh
cd physics
blood check
blood test
blood build physics.velocity --target wasm32 --emit cdylib --release -o ../public/physics.wasm
```

## Loading the stage

The menu downloads a WebP cover and defers the grass and rock textures until you enter a race. The progress indicator tracks six preparation tasks. It counts completed tasks, so the time between updates varies. A failed fresh start offers a reload and preserves any existing checkpoint. If Continue fails, Retry reloads the page and attempts that checkpoint once more.

The browser preloads the Blood physics module and, when gzip streams are supported, `route.pack` while it loads the menu scripts. The pack contains all 13,001 road and verge samples and the places data. Browsers without gzip stream support load `road.bin`, `verge.bin` and `places.json` directly. Those same files provide recovery if the pack fails to load or decode. Run `npm run build` after editing any of them to regenerate and verify the pack.

The renderer restores the three terrain and lighting grids from losslessly compressed files, falling back to their raw .bin files if necessary. The 16-bit elevation grids in `near16.pack` and `terrain16.pack` separate the low and high bytes of each block before compression. The browser restores the grids in place with 8 KiB of scratch space per decode. The lighting grid in `relief.pack` uses one byte per sample. Serve the .pack files as ordinary binary data without a Content-Encoding header. In Performance mode, the three photographic layers use pre-sized copies under compact/. Their dimensions match the previous browser resize targets. High detail still loads the original game textures. The additional encodings increase the size of the downloadable ZIP.

Performance mode fetches five additional WebP encodings under compact/. The three near-field scans stay at 1024 × 1024. The sky uses 2048 × 1024 and the regional survey uses 3072 × 1536. High uses the original JPEGs. Missing or undecodable WebP files fall back to those originals. Regenerate the cover and these five files with `npm run compact -- --base`. Run `node tests/world/stage-texture-test.mjs` to check dimensions, byte counts and fallback handling.

At a clear-weather grid start, the regional survey and street panorama are ready for the first frame. The higher-resolution ridge and valley requests begin 0.6 seconds into the countdown. Other starts, rear views and storm conditions request them immediately. Running `node tests/browser/grid-controls.mjs` checks their timing and the controls. Run `DESKTOP=1 node tests/browser/startup-test.mjs` for the 1280 × 800 viewport. The time to the HUD measures the interface becoming visible. The second timing includes two additional animation callbacks. Neither measures input latency on a physical device.
