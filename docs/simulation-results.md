# Breakaway · 176-rider simulation

Chromium 156, headless Linux in the cloud workspace. Times are milliseconds per simulation batch. In each cell the first value is the original build and the second is the optimized build. Trial A ran the original first. Trial B ran the optimized version first.

| Start and speed | Median A | Median B | 95th percentile A | 95th percentile B |
|---|---:|---:|---:|---:|
| Opening, 1× | 0.6 → 0.3 | 0.6 → 0.3 | 2.2 → 0.7 | 1.8 → 1.4 |
| Opening with wind, 30× | 3.3 → 2.0 | 3.8 → 1.9 | 10.1 → 4.7 | 13.0 → 4.7 |
| Descent at km 16.6, 30× | 2.8 → 1.7 | 2.5 → 1.4 | 14.0 → 6.3 | 13.8 → 7.4 |
| Final climb at km 52.1 with wind, 30× | 3.9 → 1.6 | 4.0 → 1.8 | 15.5 → 3.5 | 17.1 → 5.0 |

The original build is Breakaway-shadows. The optimized build initializes rider fields together, reuses the result of each scan for nearby riders, skips drafting calculations beyond the Blood shelter range and stops scanning at the group of finishers. The two builds use the same physics.wasm.

The benchmark stages the starting formation at each distance. It measures 1,200 single steps at 1× and 320 five-step batches for each 30× scenario, assuming a display interval of 1/60 s. Both trials matched all 16 serialized race states per comparison. Browser timing resolution and other work on the machine can affect results. These timings exclude graphics and do not establish frame rates on physical devices.

For reproduction, extract race.js from Breakaway-shadows.zip to a separate location. Follow the tests/bench/simulation-browser.mjs instructions in the [development guide](development.md).
