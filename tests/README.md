# Testing Breakaway

Run `npm ci` and `npm run build` at the repository root before running individual scripts. Use Node 22.12 or newer. The npm test commands build automatically.

- [sim](sim/) covers race physics, tactics and nutrition. [input](input/) covers steering, timing and controls.
- [render](render/) checks rider and camera behavior. [world](world/) checks terrain, roads and asset fallbacks.
- [browser](browser/) exercises the live interface. [visual](visual/) captures screenshots and replays.
- [bench](bench/) measures performance. [helpers](helpers/) holds shared fixtures and capture utilities.

[Stage and summit scenarios](scenarios.md) · [Rendering results](../docs/rendering-results.md) · [Simulation results](../docs/simulation-results.md)

| Command | Coverage |
| --- | --- |
| `npm run lint` | Check game modules, tools and tests for undefined names, unused code and common mistakes. Both the build and the quick suite run this check. Generated engine.js and the vendored Basis transcoder are excluded. |
| `npm run test:quick` | Race timing, adaptive resolution, terrain and grass clipping, camera tracking, pursuit, emergency stops and passing |
| `npm run test:unit` | All input, rendering, simulation and world checks. Install ImageMagick for texture dimensions. |
| `npm test` | Full stage with a rolling start |
| `npm test -- --grid` | Full stage from the standing grid |
| `npm run bench` | Four simulation scenarios, checkpoint digests and peak process memory |
| `node tests/sim/team-support-test.mjs` | Compare both pacer exit lanes with independent full scans. The sorted field search uses O(log n + k) time for k riders in reach and O(1) extra space. |
| `node tests/sim/relay-work-test.mjs` | Count road and wind samples during relay formation and rotation. Check both edges of the nine-metre catch zone behind 160 riders. |
| `node tests/sim/wheel-range-test.mjs` | Count rider lookups for bridge targets, drafting, traffic clearance and rear-view chasers. Check riders entering the search area during overtakes. |
| `node tests/sim/field-order-test.mjs` | Compare incremental rider ordering with stable sorting through passes, tied finishes, reversed fields and 600 race ticks. Check practice formations and count full sorts. Verify the shared list of nearby riders against a full scan through passes and rear-view changes. |
| `node tests/sim/classification-test.mjs` | Compare each batch of new finishers with a full classification, including replayed rows and ties |
| `node tests/browser/finish-margin.mjs` | Verify shared wins, winning margins, sub-millisecond gaps and late arrivals in Chromium |
| `node tests/browser/finish-test.mjs` | Verify worker results, CSV, team filtering and restart with route and physics downloads blocked after loading. Set `FALLBACK=1` to test without the worker. |
| `node tests/world/route-pack-test.mjs` | Compare decoded road and verge bytes and places with their originals, exercise missing, corrupt and truncated files and browsers without gzip stream support |
| `node tests/world/survey-pack-test.mjs` | Compare all decoded terrain bytes to their original grids, enforce a size budget and check fallback on corrupt, short or unsupported streams. |
| `node tests/browser/startup-test.mjs` | Measure the menu and race downloads in Chromium and check that the packed route loads once. Set `DESKTOP=1` for a desktop viewport |
| `node tests/visual/grade-preview.mjs` | Check the stage HUD across screen sizes and verify the action, elevation and chart for all three practice menus. Requires the local server. |
| `node tests/browser/practice-controls.mjs` | Ride through sprint practice and verify the existing stage save survives pause, finish, retry and exit. Add `--descent` or `--wind` for the other drills and `--desktop` for the desktop layout. Requires the local server. |
| `node tests/world/snow-tracks-test.mjs` | Check snow deposition, overlap, turns and row reuse with the full field |
| `node tests/browser/snow-upload-test.mjs` | Compare WebGL snow mask readbacks with the CPU data and count upload calls and bytes. Requires the local server. |
| `node tests/bench/scene-matrices.mjs` | Compare each race object’s world transform against a full Three.js scene update through camera, weather and course changes. Requires the local server. |
| `node tests/world/terrain-grid-test.mjs` | Check all 105 mountain tiles against route samples, survey data and grid indices in both modes. Count coordinate lookups and shared buffer bytes. |
| `node tests/world/terrain-range-test.mjs` | Check terrain clipping against independent triangle bounds |
| `node tests/world/terrain-tiles-test.mjs` | Verify texture eviction and late bitmap cleanup after checkpoint jumps |
| `node tests/world/photo-test.mjs` | Check panorama streaming, credit visibility and cliff seams |
| `node tests/world/road-clearance-test.mjs` | Check tree and meadow clearance against exhaustive route scans on both sides of the entire stage |
| `node tests/world/road-profiles-test.mjs` | Verify wind and curvature against the survey at all 13,001 stations, check each riding line’s braking limits and count heading and grade lookups |
| `node tests/world/road-pose-test.mjs` | Compare 3,168 rider transforms with independent placements across the grid, corners and finish and check reuse of two-metre section samples |
| `node tests/world/verge-grass-test.mjs` | Check wind bounds, section boundaries, camera reversal and buffer reuse |
| `node tests/browser/terrain-photos-test.mjs` | Check the shared terrain photo tracker in Chromium through cancellation, fetch and decode failures |
| `node tests/browser/bike-sound-test.mjs` | Count Web Audio events over ten seconds at steady speed and on a descent, then check levels, shifts and fades |
| `node tests/browser/summit-test.mjs` | Check crowd coverage, a single loop download, quick mute and resume, suspension and Team Radio |
| `node tests/sim/checkpoint-order-test.mjs` | Verify saved field order, tied wheels, helper identities and identical simulation after Continue |
| `node tests/browser/autosave-test.mjs` | Check timer and idle scheduling, cancellation, interrupted starts, cached pages and snapshot reuse |
| `node tests/browser/checkpoint-controls.mjs` | Check quota recovery and protect another tab’s save during exit |
| `node tests/visual/manual-descent-replay.mjs` | Render nine seconds at 1× with the same keyboard inputs as the 3D distance regression test. Requires Chromium, the local server and FFmpeg. |
| `node tests/browser/desktop-controls.mjs` | Desktop steering, effort and sprint in Chromium |
| `node tests/browser/touch-pad-test.mjs` | Check two-finger steering, sprint and brake holds, cancellation, the three action buttons and hit targets at eight viewport sizes |
| `node tests/browser/line-controls.mjs --wind` | Exercise desktop steering and braking with a crosswind at fixed 250 ms intervals |
| `node tests/browser/clock-controls.mjs` | Replay slow frames, pause, resume and time acceleration with rendering disabled |
| `node tests/browser/race-controls-test.mjs` | Check for redundant HUD writes, one inventory read per field across meters and warnings, matching practice distances and overlapping minimap markers by colour |

Browser checks need a running `npm start` on port 3000. Set `CHROMIUM_PATH` if Chromium is installed outside /usr/bin. The browser helper runs without the Chromium sandbox for this isolated test environment. Use it only with trusted local pages. Some visual checks write captures to `../scratch`.

Node tests import [the stage adapter](../tools/node-stage.mjs) before loading the race. Browser scripts share [the Chromium launcher](helpers/browser.mjs).

## Live race performance

Run `node tests/bench/paired-render.mjs path/to/reference/engine.js` to alternate completed GPU draws on matched hairpin, forest and rain scenes. The default uses phone dimensions and Performance graphics. Add `--high` for desktop. The readback forces the browser to finish each draw, so use the medians to compare renderers and the live test below for play speed.

With the server running, use `node tests/bench/perf.mjs` to measure the opening grid in Chromium. The script waits until the race clock is running, discards four frames, then compares 20 browser frame intervals with the time the rider experienced at 1×. A clock ratio of 1 means the race kept up with elapsed time. Frame rate and clock ratio can vary independently. The renderer name identifies software rendering. Use `--mobile` for a 390 × 844 touch viewport with a device scale factor of two and `--descent` for descent practice. Both options work together. The current build is checked against independently measured intervals and stage time over the same 20 frames. `node tests/browser/clock-controls.mjs` checks the report with fixed stalls, a pause and changing playback speed. `node tests/browser/grid-controls.mjs` checks that the countdown stays out of the sample. To compare an earlier build, supply a directory containing its app.js and engine.js. Both versions load the remaining modules from the current server.

Run `node tests/render/visibility-test.mjs` to compare the closest 64 riders with a stable full sort in both camera directions. Rider selection uses O(1) extra space and at most 64 shifts per input rider. The scenery test checks matrix and colour uploads across camera changes, including frames where WebGL skips an upload. It fails if instance selection creates temporary subarray views. A moving four-section window checks that unchanged rock slots skip uploads and replacement sections restore the correct transforms and colours after an empty stretch.

Run `node tests/world/hillside-test.mjs` to verify deterministic rock placement, road and building clearances, terrain seams and the 160-rock budget per high-detail section across the stage.

Run `node tests/render/section-visibility-test.mjs` to check draw and shadow thresholds, including rear views and the opening panorama. It rejects repeat scans of a loaded section and redundant writes to unchanged static instances. Each section indexes its meshes once in O(m) time and at most O(m) additional references for m children. Static range checks take O(1) per section on steady frames and O(k) to update a group of k meshes when a threshold changes. Crowd, vegetation and rock culling still run each frame. Use `node tests/browser/stream-test.mjs` with the server running to exercise section changes, weather and portrait resizing in WebGL.

Once physics has established road order, the wheel and chase searches use a binary search on the previous stations followed by a scan of nearby riders. Each query takes O(log n + k) time and O(1) extra space, where k includes riders who could have entered the search area during the last step. A tightly packed field can still require a linear scan. Before the first step, a saved ride can be unordered and the searches check everyone.

## Comparing changes to race.js

The forward scan computes steering clearance within 7 m while checking braking and drafting. Riders apply the stored limits after selecting tactics and checking for passing wheels behind. The check after steering uses actual wheel movement, so it still needs fresh positions. For a sorted field of n riders with at most k neighbours in range, this traffic scan takes O(nk) time per tick and O(1) extra space for the shared result. A tightly packed field can still require O(n²) comparisons.

Run `node tests/sim/wake-calls-test.mjs` to check the crosswind calculation at the WebAssembly boundary. The 2.7 m following offset depends only on the scanning rider’s airflow, so each scan computes it at most once. The wind hint reuses the draft meter’s wake measurement when following a wheel. A rideable tow still needs its exact line. For other wheels, the scan skips new drift samples outside the maximum downwind reach. The test covers both wind directions and a reachable flank beyond the tow corridor. The test also checks that the guide scores wheels and collects nearby blockers in one pass, then uses a single Blood call for the 30% shelter contour. Add `--bench` to count all wake calls over 500 steps each at the start, on the descent and on the final climb.

When only race.js changed, save the previous version outside the project and run both orders with the same server and assets.

```sh
git show HEAD:src/race.js > ../before-race.js
node tests/bench/simulation-browser.mjs ../before-race.js
REVERSE=1 node tests/bench/simulation-browser.mjs ../before-race.js
```

The comparison checks 16 complete snapshots. Each timing is for the displayed number of simulation steps. Rendering and loading are excluded. Compare median and p95 across multiple runs on an idle machine. Peak RSS includes Node, assets and benchmark instrumentation.

## Road section preparation

Run `node tests/bench/road-profile.mjs` with the local server running. Add `--all` to check all 407 sections once in each graphics mode. The report sums allocated and used bytes for section instance matrices and colors. It checks that the current builder retains no spare slots before visibility selection. These totals cover the entire course, while only a few sections are resident at a time. The test overwrites the shared road matrix between scheduled callbacks, as the camera or a rider can do in a race. Each 160 m section keeps its own two-metre samples until assembly finishes. This costs 11,016 bytes of temporary storage per builder, or 13,192 bytes for the extended grid. Fractional positions still use the original interpolation.

Tree and meadow checks share 26,000 bytes of route bounds. Each query checks at most 17 blocks of 40 m before sampling nearby bends. Run `node tests/world/road-clearance-test.mjs` to compare both placement rules against full scans.

## Rider rendering cost

Visibility checks store each rider’s position and road heading in a reusable 5.5 KiB buffer indexed by bib. Camera placement, bike placement, head turns and the pursuit marker share these values within a frame. Keep the player and the helper in a handoff covered when changing the visibility loop. Both get their road samples separately. The rear view includes riders behind the starting line, where steering must be applied before translating the bike backwards.

Run `node tests/render/rival-bike-test.mjs` to check both detail levels for temporary bike color buffers, team paint masks and independent shifting across every gear.

Run `node tests/bench/rider-bench.mjs` with the local server running. Add `--performance` to exercise the lower-detail renderer. Add `--full` to fill every visible slot at close and distant ranges and check that each part fits its buffer. The reported `allocatedBytes` counts the full matrix and color arrays of the rider batch in the standard scene, excluding geometry, textures and separate limb buffers. The script instruments a temporary in-memory build, places the field at kilometre 3.42, and times CPU work for the visible riders. It includes the instance buffer resets and pose calculations. The timings exclude GPU drawing, simulation ticks and the rest of the frame.

After ten warm-up batches, each sample averages five passes over the same riders. Compare the median and p95 of 31 samples in each mode. Compare `compositions` (full local matrix builds) with `instances` (parts drawn). Fixed frame parts reuse the bike transform, bibs share the jersey transform, and parts without a local rotation use the existing axes. The three checksums cover active instance matrices, colors and kit attributes in the bicycle batch. When the same riders repeat in the same order, `repeatedColorBytes` and `repeatedKitBytes` should both be zero. The latter covers helmet trim, bib IDs and texture atlas tiles. These counters check updates requested by the renderer and exclude matrix uploads. Use `node tests/browser/camera-test.mjs` to check the rendered views too.

To compare an earlier view.js against the current implementation with the same assets and dependencies, run the following from the project root.

```sh
git show HEAD:src/view.js > ../previous-view.js
node tests/bench/rider-bench.mjs ../previous-view.js
node tests/bench/rider-bench.mjs
```

## Replay capture

The descent, pass, rider, shadow, summit, support, surge and treeline scripts share [replay.mjs](helpers/replay.mjs). Start the local server on port 3000 and install Chromium and FFmpeg. Run `STILLS=1 node tests/visual/pass-replay.mjs` for four stills in `../scratch/glances`. Omit `STILLS=1` to encode the whole pass.

Each shot starts from its own checkpoint. Frame numbers for power changes and wheel release are zero-based within the shot. Skipping a still skips rendering only. The simulation advances through every intermediate step. JPEG files use consecutive numbers across shots so FFmpeg can read them as one sequence.
