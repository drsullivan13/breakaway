# Build and asset tools

Run `npm run build` from the repository root. [build.mjs](build.mjs) generates all required packs, mipmaps and browser modules. Run `npm run compact` with ImageMagick to refresh Performance photos after changing their originals.

For new D618 photos, keep the source URLs in [the credits](../public/d618/credits.txt) in sync with [the camera stations](../src/render/terrain/panorama.js). Run `node tools/route-textures.mjs` and `npm run compact`.

Run the terrain and foliage tools from the repository root after building. Source surveys live in `assets/source/`, stage data in `assets/stage/`, and full-size textures in `assets/textures/`. Ridge, valley and roadside photos live in `public/`.

## Roadside assets

The game includes the baked assets. Rebuilding them is optional. Run the game server on localhost port 3000 after installing the root dependencies. The bake uses Python 3, curl, Chromium at /usr/bin/chromium and Node.js. Run the following from the tools directory.

```
python3 scans.py
npm install --no-save --prefix . meshoptimizer@1.3.0
node granite.mjs
node meadow.mjs
cd ..
node_modules/basisu/bin/linux/x64/basisu -ktx2 -mipmap -q 210 -output_path assets/textures -file assets/textures/meadow.png
```

The granite bake welds coincident positions on three rock scans and reduces the weight of the buried underside during simplification. The final positions retain the original proportions within each normalized axis. Each mesh starts with two 32-bit counts for vertices and indices, followed by six floats per vertex for position and normal, then 16-bit indices. Keep the index count even to align the next header. The shader projects the rock texture in world space. The browser bake makes an orthographic atlas of plant clumps using the diffuse and opacity maps of seven glTF models. Both detail levels share the same textures. The uncompressed atlas is the fallback for devices without Basis support. Plant species and placement are illustrative. See the game README for asset credits.

## Canopy shadows

From the game root, run `node tools/canopy.mjs` using Node 22 or newer and ImageMagick with the `convert` executable. This does not use the browser or require a server. The script reads the forest artwork, terrain, grove positions and route data. It projects the two planes of each tree onto the course at a fixed sun direction and stores a mask for each 160 m of road. It also computes terrain occlusion on a shared lattice for the road banks and hillsides. Rebuild canopy.bin after altering treeAt, the tree atlas, sunlight direction or terrain data. Run `node tests/world/canopy-test.mjs` to validate the output. Rebuild engine.js after changes to the browser modules.

## Mountain light

Run `node tools/relief.mjs` from the game root to regenerate relief.bin from dem.bin. It stores one byte per cell over the same extent as france.jpg. It uses the sun direction from woodland.js, tests the slope of the horizon towards the sun, and samples sky visibility in eight directions. The sun test interpolates between adjacent rows along the ray. The exposure calculation compares each elevation with opposing samples at roughly 84, 196, 393 and 702 metres. This cancels a constant grade and distinguishes a gully from a crest. The response is an artistic approximation of indirect light. The light is static. If the sun direction changes, update the bake and rebuild both relief.bin and canopy.bin.

## Village geometry and lighting

The renderer reads IGN building records from places.json. The starting blocks through metre 960 are excluded from the procedural village pass. Rebuild canopy.bin with `node tools/canopy.mjs` after changes to those records, the village floor elevation, roof pitch or the sun direction. The building bake tests each road sample against the building walls and both roof slopes. It also projects the building shadows onto the 4 m ground lattice. Chimneys, steeples and lamps are omitted from that bake.

The nine illustrated façades share hamlet.png. The compressed texture needs dimensions divisible by both the three atlas columns and the four-texel compression block size. From the game root run the following command to rebuild it.

```
node_modules/basisu/bin/linux/x64/basisu -ktx2 -mipmap -resample 1248 1248 -q 226 hamlet.png
```

## D618 photographic textures

The game includes 17 full-size roadside photos and their Performance copies. To rebuild them from the licensed originals, run `node tools/route-textures.mjs` from the game directory. This requires curl and FFmpeg with libwebp. An optional argument names an existing directory containing the original JPEGs named by station. The bake uses a 2560 × 1472 angular window starting 544 rows down. The second sequence joins the two sides of the equirectangular seam before scaling. Keep the attribution and share-alike terms in public/d618/credits.txt with all derived views.

If the 3D village or tree placement changes, run `node tools/canopy.mjs` from the game directory to refresh baked shade and then run `npm run build` and `node tests/world/canopy-test.mjs`.

## Roadside terrain and imagery

Run these commands from the game directory with Python, NumPy, SciPy, curl and the project dependencies installed.

```sh
python3 tools/valley.py ../scratch/ign-local
node tools/canopy.mjs
npm run build
node tests/world/valley-test.mjs
node tests/world/bank-test.mjs
```

The script uses the existing tile index in near.bin, road.bin and terrain.bin. It downloads missing JPEG files to public/valley/ and caches raw IGN elevation grids in the scratch directory. It rewrites valley-blocks.js and near.bin. Rebuild canopy.bin after changing the terrain to align the tree shadows. The 4 m elevation grid is fitted to the stage profile, graded for both mesh resolutions and blended into the distant terrain. At close switchbacks the bake blends elevations from two nearby lanes that are more than 50 stage metres apart. It distributes clearance adjustments across the affected corners in proportion to their interpolation weights. The result is intended for the simulation. See the IGN France attribution and Licence Ouverte 2.0 link in the main README.

## Distribution files

From the game directory, `npm run build` runs `node tools/survey.mjs` before bundling. Each .pack stores gzip-compressed differences between survey samples and the surface predicted by the previous row and column. The build checks the restored bytes against the original files. Rerun the build after changing terrain.bin, near.bin or relief.bin.

After regenerating photographs or replacing assets/source/hero.png, run `npm run compact` with ImageMagick installed. This recreates public/hero.webp and the smaller textures under public/compact/. Keep the IGN attribution in docs/credits.md and the CC BY-SA 4.0 notices in public/d618/credits.txt with these copies.

## Cliff surface lighting

From the game root, run `node tools/crags.mjs` to rebuild crags.bin using curl and FFmpeg. The bake downloads the 1K OpenGL normal and ambient occlusion maps for Poly Haven's CC0 [Rock Face 03](https://polyhaven.com/a/rock_face_03). It combines the sampled normals and occlusion into a 512 × 512 linear light texture. The shader repeats the same data at two scales. Run `node tests/world/terrain-shading-test.mjs` after a rebuild. The game ships with the bake and needs no connection to Poly Haven.

### Alpine pasture

From the game root run `python3 tools/pasture.py` with NumPy and Pillow, then run `npm run build` and `node tests/world/terrain-shading-test.mjs`. The bake combines the 1K diffuse and OpenGL normal maps from Poly Haven's CC0 Aerial Grass Rock and Aerial Rocks 02 scans. Local source JPEGs in ../scratch take precedence. The game ships with pasture.bin. Run `SOLO=1 STATIONS=62720,64100,60800 node tests/visual/village-view.mjs` against the running server for both graphics modes. Set WEATHER=2 for snow.

## Roadside tree textures

With the game at http://localhost:3000, run `node tools/branches.mjs` from the game root on Linux x64 with curl, Chromium at /usr/bin/chromium and the development dependencies installed. The script fetches the Poly Haven CC0 Fir Tree 01 and Tree Small 02 texture maps into ../scratch/branches. It builds branches.png for fallback and uses Basis Universal to write branches.ktx2 with mipmaps. Both are included in the game. Rebuild with `npm run build` and run `node tests/world/treeline-test.mjs` to check the packed texture and the tree meshes. Changing only the branch textures does not affect the simplified shadow masks.

### Forest light on distant slopes

Run `node tools/woodlight.mjs` from the game root with FFmpeg installed. This uses the IGN survey block in public/valley/41-16.jpg. The script blends a 64-pixel overlap and removes broad illumination with a 49-pixel moving average. The result is woodlight.bin, a 512 × 512 linear light map with one channel. Run `node tests/world/terrain-shading-test.mjs` to check its dimensions, contrast, edge continuity and fallback.

## Mountain strip lighting

Run `python3 tools/ridge_light.py` from the game directory with curl, ImageMagick (convert), NumPy and SciPy available. It uses eight original IGN JPEGs and eight 5 m RGE ALTI grids. The first run downloads missing sources into ../scratch/heights. Use an empty cache for updated surveys. The script writes High and Performance textures directly from the originals. Running it again uses the same originals so shading cannot accumulate. The separate tools/ridges.py command replaces the High strips with unshaded originals. Run the lighting bake last if refreshing other assets with npm run compact.

Each elevation grid covers the same projected bounds as its photograph. Repeated rows from the server resampling step are interpolated before smoothing. The bake samples the horizon along the sun direction for up to 155 m west and 110 m south. It removes broad lighting variations already covered by relief.bin. The browser receives only the resulting JPEGs.

Run `python3 tools/ridge_light_test.py` for overlap and lighting checks. Run `node tests/world/ridge-test.mjs` for route coverage and streaming limits.

## Mountain geometry

Run `python3 tools/mountain_shape.py` from the game directory, then `npm run build` to pack terrain.bin. The script reads the existing road cut from terrain.bin, the regional DEM from dem.bin and the RGE ALTI grids cached by ridge_light.py. It samples the same survey coordinates used for the strip lighting and blends the overlapping data. Run `python3 tools/mountain_shape_test.py` to compare the full grids in both graphics modes to the filtered elevation survey. The test excludes the route corridor and samples the centres of the strips.

The 1254 × 1254 generated spectator sheet railfans.png has its crop coordinates in src/render/scenery/spectators.js. Preserve those proportions when encoding the texture for the game. From the game directory run the following command.

```
node_modules/.bin/basisu -ktx2 -q 200 -comp_level 2 -mipmap -resample 1256 1256 -output_path assets/textures -file assets/textures/railfans.png
```

## High detail terrain midpoints

Run `python3 tools/crests.py` from the game directory after rebuilding terrain.bin. This reads the same IGN survey strips as mountain_shape.py. It samples the interior edges of the alternating 56.12 m grid and stores signed quarter-metre corrections for significant height changes on the 28.06 m grid. The selection fades in from 600 to 760 m from the road and out between 4.4 and 5 km. The outer edges of each 3,591.68 m tile stay unchanged. Run `node tests/world/crests-test.mjs` before packaging crests.bin. The bake reports a comparison against the source elevations on the full-weight subset of eligible edge midpoints, including points omitted by the threshold.

## Village trees

From the game directory, run `python3 tools/gardens.py`, then `node tools/canopy.mjs`. Use Python with NumPy, SciPy, Shapely 2 and Pillow. The script downloads one-metre IGN LiDAR HD heights to ../scratch/mnh and checks local maxima against the green channel in the valley aerial imagery, adjacent building footprints, the road and the other trees returned by tools/planted.mjs. Rebuilding from a new survey may change tree positions. gardens.bin uses eight bytes per tree. The little-endian unsigned 16-bit station, east and south coordinates in metres precede the height and width in unsigned decimetres. The renderer and shadow bake share the same atlas choices and orientations through gardens.js. Run `node tests/world/gardens-test.mjs` and `node tests/world/canopy-test.mjs` afterwards. With Chromium and the local server, `SOLO=1 STATIONS=34400,21050,48100 node tests/visual/village-view.mjs` captures three views in each mode.
