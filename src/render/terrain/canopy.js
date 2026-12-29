import { kerbFlag, markingCoordinates, markingShader } from "../road/road-markings.js";
import { unpack } from "../../packed.js";
import { chalk, paintShader } from "../road/chalk.js";
import * as T from "three";
import { cols, rows, sections, span } from "../scenery/woodland.js";

// Four consecutive 160 m sections occupy a circular texture. Scale the
// vertical coordinates in the vertex shader, before fragment interpolation.
export const canopyVertex = `
attribute vec4 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV, aggregateShift;
varying vec4 wearPlace;
varying float paintMetres, markingStyle, edgeInset, kerb;
`;
export const canopyCoordinates = `
vChalk=chalkPlace;
float pavementMetres=uv.y*5.;
// Warp the 64 m repair tile independently of the paint and stone scan.
// The longitudinal derivative stays between .81 and 1.19. Leave the
// coordinate unwrapped for continuous mip selection across row seams.
vec4 wave=sin(pavementMetres*vec4(.127,.073,.19,.021));
wearPlace=vec4(.5+uv.x*.625+.026*wave.x,
               (pavementMetres+1.6*wave.y+3.4*wave.w)/64.,
               .09+.09*wave.z,
               .72+.28*wave.w);
// Use continuous stage distance on both copies of a section boundary.
// Interpolate shifts between road rows, leaving the paint and wear fixed.
aggregateShift=vec2(.089,.11)*sin(pavementMetres*vec2(.23,.31))
              +vec2(.037,.051)*sin(pavementMetres*vec2(.51,.57));
// Apply the scan orientation to its offset as well as its base UV.
#ifdef INVERT_T
  aggregateShift.y=-aggregateShift.y;
#elif defined(USE_MAP)
  aggregateShift.y*=mapTransform[1][1];
#endif
${markingCoordinates}
kerb=step(${kerbFlag}.,roadPlace.z);
markingStyle=roadPlace.z-kerb*${kerbFlag}.;
edgeInset=roadPlace.x;
canopyUV=vec2(uv.x*5.,roadPlace.y)*vec2(1./${span}.,1./640.)+vec2(.5,0.);
`;
export const canopyFragment =
  markingShader +
  paintShader +
  `
varying vec2 canopyUV, aggregateShift;
varying vec4 wearPlace;
varying float paintMetres, markingStyle, edgeInset, kerb;
uniform sampler2D forestShade;
float roadLateral(){ return (canopyUV.x-.5)*${span}.; }
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;

export async function loadCanopy() {
  try {
    const bits = new Uint8Array(await unpack("canopy.bin"));
    const roadSize = (cols * rows * sections) / 8;
    if (bits.length <= roadSize || (bits.length - roadSize) % 2403 !== 0)
      throw Error("Incomplete shade data");
    return {
      bits: bits.subarray(0, roadSize),
      ground: bits.subarray(roadSize),
    };
  } catch (e) {
    console.warn("Roadside shade unavailable", e);
    return null;
  }
}
export function canopyWindow(bits, maxSize) {
  const step = maxSize >= 4 * rows ? 1 : 2;
  const size = (cols * rows) / step;
  const pixels = new Uint8Array(size * 4);
  const map = new T.DataTexture(pixels, cols, (rows * 4) / step, T.RedFormat);
  map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  const owners = [-2, -2, -2, -2];
  let previous;
  return {
    map,
    // A coarser average for the sloped road shoulder, sampled once on build.
    verge(s, x) {
      if (!bits || Math.abs(x) >= span / 2 || s < 1 || s >= 65000) return 0;
      const centre = Math.floor((x / span + 0.5) * cols);
      const start = Math.floor((s * rows) / 160);
      let sum = 0;
      for (let i = -4; i <= 4; i += 2) {
        const bit = (start + i) * cols + centre;
        sum += (bits[bit >> 3] >> (bit & 7)) & 1;
      }
      return sum * 0.2 * Math.min(1, span / 2 - Math.abs(x));
    },
    update(n) {
      if (!bits || n === previous) return;
      previous = n;
      for (let key = n - 1; key <= n + 2; key++) {
        const slot = key & 3;
        if (owners[slot] === key) continue;
        owners[slot] = key;
        let dst = slot * size;
        if (key < 0 || key >= sections) pixels.fill(0, dst, dst + size);
        else {
          for (let row = 0; row < rows; row += step) {
            let index = ((key * rows + row) * cols) / 8;
            for (let k = 0; k < cols / 8; k++) {
              const byte = bits[index++];
              for (let j = 0; j < 8; j++)
                pixels[dst++] = ((byte >> j) & 1) * 255;
            }
          }
        }
        map.needsUpdate = true;
      }
    },
  };
}

export const canopyLighting = T.ShaderChunk.lights_fragment_begin
  .replace(
    /directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,
    "directLight.color *= min(treeLight, ($1));",
  )
  .replace(
    "getDirectionalLightInfo( directionalLight, directLight );",
    `
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`,
  );

// Sun occlusion from overlapping leaves and the real-time shadow map
// is combined once. Keep the sky contribution on shaded asphalt.
export function lightAsphalt(shader, texture) {
  shader.uniforms.chalkMap = chalk;
  shader.uniforms.forestShade = { value: texture };
  shader.vertexShader =
    canopyVertex +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\n" + canopyCoordinates +
        "vMapUv=(mapTransform*vec3(uv.x,roadPlace.w,1.)).xy;\n",
    );
  shader.fragmentShader =
    canopyFragment +
    shader.fragmentShader.replace(
      "#include <lights_fragment_begin>",
      "float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);\n" +
        canopyLighting,
    );
}
