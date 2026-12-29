# Breakaway · Rendering workload

The comparison uses Chromium with WebGL 2 software rendering and a 900 × 576 viewport. Each frame includes the road, landscape, rider models, shadows and post-processing. The baseline is Breakaway-simulation. Each group scene places 96 riders in three columns with the standard visible-rider cap. The camera points forward unless indicated.

| Mode | Scene | Triangles before | Triangles after | Reduction | Draw calls before → after |
|---|---|---:|---:|---:|---:|
| High detail | Portet, km 62.72 | 553,502 | 454,048 | 18.0% | 126 → 118 |
| High detail | Portet, km 62.72 rear | 519,496 | 427,158 | 17.8% | 121 → 113 |
| High detail | Descent, km 16.74 | 423,476 | 415,838 | 1.8% | 105 → 105 |
| High detail | Forest, km 3.42 | 437,874 | 423,114 | 3.4% | 117 → 117 |
| High detail | Portet, km 62.72 solo | 202,452 | 158,172 | 21.9% | 96 → 94 |
| Performance | Portet, km 62.72 | 99,100 | 98,204 | 0.9% | 82 → 81 |
| Performance | Portet, km 62.72 rear | 96,014 | 96,014 | 0.0% | 83 → 83 |
| Performance | Descent, km 16.74 | 78,638 | 76,358 | 2.9% | 73 → 73 |
| Performance | Forest, km 3.42 | 76,242 | 72,930 | 4.3% | 81 → 81 |
| Performance | Portet, km 62.72 solo | 36,762 | 35,866 | 2.4% | 67 → 66 |

Counts refer to triangles submitted in WebGL draw calls, including shadow passes. The benchmark does not measure GPU time or device frame rate. High detail saves more work because it renders a directional shadow map. Performance uses a separate simplified rider silhouette and already submits fewer triangles.

To reproduce, extract engine.js from Breakaway-simulation.zip to a separate location. Run tests/visual/field-view.mjs against that file and then against this build as described in the [development guide](development.md). The source of each simulated rider and the terrain textures stay the same.

## Terrain clipping

The baseline for this comparison is commit `969ab43`. Both runs use the same five views from `tests/visual/field-view.mjs` at 900 × 576 in Chromium. Each pair of JPEG files matched byte for byte after the terrain imagery loaded. The change preserves the number of draw calls in all ten captures.

| Mode | View | Triangles before | Triangles after | Reduction |
|---|---|---:|---:|---:|
| High | Portet group | 569,010 | 537,308 | 5.6% |
| High | Portet rear | 511,922 | 495,638 | 3.2% |
| High | Descent | 477,744 | 440,768 | 7.7% |
| High | Forest | 521,520 | 506,178 | 2.9% |
| High | Portet solo | 245,258 | 213,556 | 12.9% |
| Performance | Portet group | 118,322 | 114,502 | 3.2% |
| Performance | Portet rear | 117,286 | 114,596 | 2.3% |
| Performance | Descent | 91,176 | 85,174 | 6.6% |
| Performance | Forest | 93,316 | 90,898 | 2.6% |
| Performance | Portet solo | 50,012 | 46,192 | 7.6% |

Preparing bounds costs one pass over the indices for each terrain detail level and 24 bytes of typed array storage per block. Each camera update checks the skipped blocks and up to two boundary blocks per tile, using constant temporary space. The renderer leaves hidden triangles between visible blocks in place to avoid additional draws. The measurements above cover geometry submission only. They do not establish a frame rate improvement.

To reproduce from the game root with the local server running, compare the captures in `../scratch` after running these commands.

```sh
git show 969ab43:engine.js > ../before-terrain.js
node tests/visual/field-view.mjs ../before-terrain.js
node tests/visual/field-view.mjs
```
