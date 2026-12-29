# Developing Breakaway

[← Breakaway](../README.md) · [Play the game](https://breakaway-4im.pages.dev/)

Run `npm ci`, then `python3 -m http.server 3000` from the project root. Open [localhost:3000](http://localhost:3000) in a WebGL 2 browser.

[Bike and peloton physics](physics.md) · [Riders and bikes](riders.md) · [Roads and scenery](world.md) · [Credits](credits.md)

## Project layout

| Path | Purpose |
| --- | --- |
| `app.js`, `race.js` | Browser controls, stage state and simulation. Shared modules such as `gearing.js` and `bike-fit.js` stay at the root. |
| `physics/` | Blood source for the compiled `physics.wasm` model. |
| `view.js` | Three.js renderer entry point. The build generates `engine.js`. |
| `render/riders/` | Rider geometry, clothing, animation, lighting, shadows and reflections. |
| `render/bikes/` | Bike models, components, steering, drivetrain and wheels. |
| [tools/](../tools/README.md) | Offline preparation of route, terrain and graphics assets. |
| [tests/](../tests/README.md) | Simulation tests, browser checks and benchmarks. |

## Production deployment

Cloudflare Pages builds `drsullivan13/breakaway` on each push to `main`. The `breakaway` project runs `npm run build:pages` at the repository root and publishes `dist/` after a successful build. Branch previews are disabled.

To check the production files locally, run `npm ci`, then `npm run build:pages` and `python3 -m http.server 3000 --directory dist`. The build recreates `dist/` and reads the Git index to select runtime assets, so add new assets to Git before testing.

## Build and test

See the [test guide](../tests/README.md) for the quick suite, browser setup and performance comparisons.

The compiled modules are included. Run `npm ci` with a current Node.js release for development. Run `npm run build` after editing `view.js` or any of its bundled dependencies, including `render/riders/rider-silhouette.js`. The browser imports `app.js`, `race.js` and their dependencies directly. `tools/build-engine.mjs` reads the app’s imports and keeps shared modules out of the Three.js bundle so the browser can reuse them. Rebuild after adding or removing imports shared by the app and renderer.

To rebuild physics.wasm with Anomaly Blood 0.0.25 and the LLVM WebAssembly toolchain, run these commands inside physics.

```
blood check
blood test
blood build physics.velocity --target wasm32 --emit cdylib --release -o ../physics.wasm
```

## Loading the stage

The menu downloads a WebP cover and defers the grass and rock textures until you enter a race. The progress indicator tracks six preparation tasks. It counts completed tasks, so the time between updates varies. A failed fresh start offers a reload and preserves any existing checkpoint. If Continue fails, Retry reloads the page and attempts that checkpoint once more.

The browser preloads the Blood physics module and, when gzip streams are supported, `route.pack` while it loads the menu scripts. The pack contains all 13,001 road and verge samples and the places data. Browsers without gzip stream support load `road.bin`, `verge.bin` and `places.json` directly. Those same files provide recovery if the pack fails to load or decode. Run `npm run build` after editing any of them to regenerate and verify the pack.

The renderer restores the three terrain and lighting grids from losslessly compressed files, falling back to their raw .bin files if necessary. The 16-bit elevation grids in `near16.pack` and `terrain16.pack` separate the low and high bytes of each block before compression. The browser restores the grids in place with 8 KiB of scratch space per decode. The lighting grid in `relief.pack` uses one byte per sample. Serve the .pack files as ordinary binary data without a Content-Encoding header. In Performance mode, the three photographic layers use pre-sized copies under compact/. Their dimensions match the previous browser resize targets. High detail still loads the original game textures. The additional encodings increase the size of the downloadable ZIP.

Performance mode fetches five additional WebP encodings under compact/. The three near-field scans stay at 1024 × 1024. The sky uses 2048 × 1024 and the regional survey uses 3072 × 1536. High uses the original JPEGs. Missing or undecodable WebP files fall back to those originals. Regenerate the cover and these five files with `npm run compact -- --base`. Run `node tests/stage-texture-test.mjs` to check dimensions, byte counts and fallback handling.

At a clear-weather grid start, the regional survey and street panorama are ready for the first frame. The higher-resolution ridge and valley requests begin 0.6 seconds into the countdown. Other starts, rear views and storm conditions request them immediately. Running `node tests/grid-controls.mjs` checks their timing and the controls. Run `DESKTOP=1 node tests/startup-test.mjs` for the 1280 × 800 viewport. The time to the HUD measures the interface becoming visible. The second timing includes two additional animation callbacks. Neither measures input latency on a physical device.

## Simulation and browser checks

With the game served locally, run `node tests/paired-render.mjs path/to/previous/engine.js` to compare the portrait Performance renderer at a dry bend, in the forest and in rain. Add `--high` for desktop High. Each pair uses identical rider positions, speed and framebuffer dimensions. The median covers 12 frames per build and scene, including a blocking pixel read. Use `node tests/perf.mjs --descent` and repeat with `--mobile` to measure the live frame loop with the HUD.

Run `node tests/simulation-bench.mjs` for CPU timings in Node and checkpoint digests. Each timing sample is the average of ten simulation steps. With the game served on localhost port 3000, run `node tests/simulation-browser.mjs` for the Chromium comparison. An optional path to another race.js tests both versions against the same assets, Blood module and imported helpers. Set REVERSE=1 to swap their order. The comparison checks all serialized fields of the 176 riders, team and race state at four points in each scenario.

The browser measures a single 1/60 s step in the opening bunch and batches of five 0.1 s steps in three accelerated scenarios. These represent the CPU simulation work per presented frame at a nominal 60 Hz and 1× or 30× speed. The four starting fields are staged with the same spacing. Wind is enabled in the accelerated opening and Portet tests. Each page warms up separately. The timings exclude WebGL, UI, saving and rendering.

Run `npm test` for a complete simulation and assertions about drafting, supplies, saving and tuck. With the game served locally on port 3000 and Chromium at /usr/bin/chromium, run `node tests/verify.mjs` for touch and resume checks. Run `node tests/classification-test.mjs` for close finishes, ties and CSV output. Run `node tests/finish-test.mjs` to load a synthetic checkpoint near the line and test the worker, mobile and desktop standings, CSV download and restart. Repeat with `FALLBACK=1 node tests/finish-test.mjs` to test with the results worker blocked. The check, sweep, finish, weather and quality scripts write screenshots to ../scratch. The quality script forces the hardware graphics settings for visual inspection. The perf script samples a short opening sequence on the available renderer. It cannot establish sustained frame rates on other devices.

Run `node tests/response-test.mjs` for helper position, chase handover, reserve limits, saved chases and rear cues at four simulation rates. With the local server running, `node tests/response-controls.mjs` checks the marker using touch and keyboard controls at two viewport sizes. It stages the attack at km 56.

Run `node tests/nutrition-test.mjs` for forecasts, inventory, empty supplies, save recovery and ride statistics. With the local server and Chromium, `node tests/nutrition-view.mjs` checks the panel in four viewport sizes, including short landscape displays.

Run `node tests/radio-test.mjs` for group splits and directed team orders. With the server running, use `node tests/radio-controls.mjs` and `node tests/radio-controls.mjs --desktop` to check switching pacers, requesting and cancelling supplies, pausing and resuming.

Run `node tests/support-test.mjs` for supply requests, a braking interruption, loading legacy checkpoints, resuming mid-handoff, pacer selection and nine group scenarios. With the server running, `node tests/support-controls.mjs` tests Continue, handoff progress and stored inventory with touch controls. `node tests/support-view.mjs` captures both graphics modes. Add `--gel` to see the packet exchange. `node tests/support-replay.mjs` renders a four-second silent replay using Chromium and FFmpeg. The replay stages the pack at 3.42 km with empty bottles, issues a request and advances the normal simulation at 20 steps per second.

Computer riders and assisted riders accelerate sideways at up to 2.15 m/s² toward a passing line. When a rider reaches the requested lateral speed partway through a step, only the remaining time is spent at that speed. The usual seven-metre clearance check extends up to 13 metres for a nearly stopped wheel when the gap is closing quickly. Manual steering keeps its existing clearance checks.

Run `node tests/pass-traffic-test.mjs` for passes on both sides with faster wheels coming from behind, a blocked opposite side, a rider following directly behind and gaps that remain open at four simulation rates. It also compares a climbing attack at 8–144 Hz and checks that fast riders hold their line alongside a stopped bike. Run `node tests/glance-test.mjs` for left and right passes, player overtakes, blocked lanes, matched speeds and continuity after reloading a save. Use `STILLS=1 node tests/pass-replay.mjs` to render four frames from the sequence. Run `node tests/pass-test.mjs` for passing on either side, blocked lanes, a downhill hairpin, steering taps and old checkpoints. Run `node tests/pass-replay.mjs` with the local server, Chromium and FFmpeg to record a staged five-second AI pass at km 7. The starting positions and attack are set for the demonstration. The race simulation controls the subsequent movement. The video runs at 20 frames per second and is rendered offline.

Run `node tests/line-test.mjs` to check two simulated minutes at each of three starting distances with the full pack at 10 simulation steps per second. A reversal is counted if successive signed lateral speeds have a product below −0.12 m²/s². Jumps count lateral speed changes exceeding 0.65 m/s in one step. Contacts flag riders who were within 2 m longitudinally before a step and then finish it less than 1.75 m apart along the stage and less than 0.55 m apart laterally. These are numerical tests of movement and proximity, without mesh intersection checks.

Run `node tests/pack-test.mjs` for a fixed 310 W simulation with food and water replenishment. The columns give kilometres, player rank, riders within 30 m ahead, group count, largest group size and field spread in metres. A gap over 10 m separates groups. The summary samples once per second and counts shelter when the drag reduction exceeds 10%. Add `--wheel` to try following a wheel every five seconds when free. This test keeps following even when a pass would be faster.

Run `node tests/stage-test.mjs --wheel` for captures with this same tactic at 7, 31 and 61 km. Run `node tests/stage-test.mjs` to replay actual simulated field positions at km 3.42, 19.12 and 61.994 with the HUD hidden. Run `node tests/camera-test.mjs` for staged camera, nutrition, climbing and final bend views. Run `node tests/graphics-test.mjs` to check both graphics presets, the opening rider's visibility against the panorama and a set of weather and terrain views. Run `node tests/benchmark.mjs` to compare the opening, forest and summit at 960 × 610. It simulates the full field and moves the opening pack to each landmark. It records 36 frame intervals after eight warmup frames at each location, along with WebGL triangle counts. The benchmark advances game time in fixed 1/60-second steps at the initial scene resolution and excludes HUD updates. It is a short comparison of rendering costs. Real gameplay uses the display clock and results vary by hardware and browser.

With the server running, `node tests/surface-view.mjs` captures a staged group of seven teammates at four locations, including rain at the roundabout and snow on the last climb. It checks Chromium for rendering errors at a 390 × 844 mobile viewport (2× device scale, Performance) and 1280 × 800 desktop (High). The captures hold resolution at the initial value and hide the HUD. They do not measure sustained frame rate.

Run `node tests/frame-test.mjs` to test resolution changes, restarts and road preparation without a browser. With the local server running on port 3000, run `node tests/road-profile.mjs` to measure section preparation in each graphics mode. Optionally pass a previous view.js path that uses the same dependencies. The test runs 20 sections, including the start grid and the D618 cutting, once for warmup and three times for measurement. It drives the scheduler with simulated idle time, measures CPU time per callback and records checksums for geometry, grass roots and grass bounds. The medianLongest and p95Longest values describe the longest callback for each section build in milliseconds. These measurements exclude rendering and browser scheduling delays.

Run `node tests/stream-test.mjs` to measure 40 frames after 45 warmup frames on the woodland climb in Performance. It uses real display intervals to control scene resolution, checks that the image survives buffer resizing, crosses a road section boundary and switches to portrait for a weather and course sweep. Pass a previous engine.js path to compare builds with the same simulation and assets. Software rasterizer numbers depend heavily on machine load.

Run `node tests/rider-replay.mjs` with the local server, Chromium and FFmpeg available to render an eight-second silent MP4. The script simulates the race to km 7 and 61 using the Wheel tactic. It renders four seconds from each save, with the HUD hidden and a 520 W effort in the second clip. Frames advance by 1/25 second of simulation time. Encoding at 25 fps does not measure real-time performance.

## Summit checks

Run `node tests/finish-road-test.mjs` for alignment with the finish, edge spacing, terrain clearance and the seam at the end of the extension. With Chromium and the local server, run `STATIONS=64700,64890 node tests/hillside-view.mjs` for two views approaching the last bend and `SOLO=1 STATIONS=64997 node tests/village-view.mjs` for the view through the timing gate.

Run `node tests/summit-effort-test.mjs` for launch timing at four simulation rates, energy, traffic, safety, checkpoints and pursuit labels. Run `node tests/practice-test.mjs` to compare riding straight and passing under the same power setting. With Chromium and the game served at http://localhost:3000, run `node tests/sprint-controls.mjs` for the Sprint marker and `node tests/practice-controls.mjs` for practice, retry and save isolation. Append `--desktop` to either browser test for the wide layout.

Run `node tests/railfans-test.mjs` for placement, local rail clearance, distinct faces across both sides, reduced movement at the waist and the draw range. Run `node tests/spectators-test.mjs` for crowd geometry, clearance, movement uniforms and detail transitions. Run `node tests/fans-test.mjs` for flag anchors, mesh indices, sign placement and road paint. With Chromium and the server running, `STATION=36680 node tests/kit-test.mjs path/to/previous-engine.js` compares the same peloton and crowd across builds at km 36.68. `SOLO=1 STATIONS=64991,64966,36684,14962 node tests/village-view.mjs` captures all three summits in both modes.

Run `node tests/clearance-test.mjs` to sample the gap from the outermost permitted rider centre to nearby barriers every 25 cm in the spectator zones. The test checks horizontal distance to the segmented fence. It does not simulate the full swept volume of a leaning bike. With the server running, `node tests/summit-test.mjs` checks sound loading, decoding, gain changes and touch controls using real browser audio with rendering stubbed out. Run `node tests/col-view.mjs` to capture the rendered course at the start, climbs and finish, including wet and snowy views. Run `node tests/summit-replay.mjs` with FFmpeg and Chromium installed to produce a staged offline capture of the final turn. This uses 15 output frames per second independently of live performance and mixes in the crowd loop during encoding.
