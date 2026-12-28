import { surveyPhoto } from "./survey-photo.js";
import * as T from "three";
import { blocks } from "./valley-blocks.js";
// Local IGN survey blocks are four 192 m terrain cells across. Each of the
// nearest four blocks has distinct column/row parity, including at corners.
const available = new Set(blocks);
export const size = 768;
export function createValley(base, soft) {
  const uniforms = {};
  const slots = Array.from({ length: 4 }, (_, i) => ({
    id: -1,
    map: (uniforms["valleyMap" + i] = { value: base }),
    rect: (uniforms["valleyRect" + i] = { value: new T.Vector3() }),
  }));
  async function replace(slot, a, b, id) {
    slot.controller?.abort();
    const prior = slot.map.value;
    if (prior !== base) {
      prior.dispose();
      prior.image.close();
    }
    slot.map.value = base;
    slot.rect.value.set(0, 0, 0);
    slot.id = id;
    if (id < 0) return;
    const request = (slot.controller = new AbortController());
    try {
      const bitmap = await surveyPhoto(
        "valley/" + a + "-" + b + ".jpg",
        soft,
        request.signal,
        768,
        768,
      );
      if (request.signal.aborted) {
        bitmap.close();
        return;
      }
      const map = new T.Texture(bitmap);
      map.flipY = false;
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = soft ? 1 : 4;
      map.needsUpdate = true;
      slot.map.value = map;
      slot.rect.value.set(a * size, b * size, 0);
    } catch (err) {
      if (!request.signal.aborted)
        console.warn("Using regional photo for block", id, err);
    }
  }
  return {
    uniforms,
    update(x, z, dt) {
      const col = Math.floor(x / size - 0.5),
        row = Math.floor(z / size - 0.5);
      for (let a = col; a < col + 2; a++)
        for (let b = row; b < row + 2; b++) {
          const slot = slots[(a & 1) + 2 * (b & 1)];
          const key = a * 1000 + b;
          // Keep a block through brief reversals on a switchback. At long
          // range the shader has already faded into the mountain layer.
          const dx = Math.max(0, Math.abs(x - (a + 0.5) * size) - size / 2);
          const dz = Math.max(0, Math.abs(z - (b + 0.5) * size) - size / 2);
          const warm = dx * dx + dz * dz <= 365 * 365;
          const id =
            warm && available.has(key)
              ? key
              : slot.id >= 0 &&
                  Math.abs(Math.floor(slot.id / 1000) - a) <= 2 &&
                  Math.abs((slot.id % 1000) - b) <= 2
                ? slot.id
                : -1;

          if (id !== slot.id) void replace(slot, a, b, id);
          const rect = slot.rect.value;
          if (slot.map.value !== base && rect.z < 1)
            rect.z = Math.min(1, rect.z + dt * 2.5);
        }
    },
  };
}
// Select a single local texture per fragment. Derivatives must be taken
// before branching or the GPU selects the wrong mip at tile boundaries.
export const valleyShader = `
uniform sampler2D valleyMap0,valleyMap1,valleyMap2,valleyMap3;
uniform vec3 valleyRect0,valleyRect1,valleyRect2,valleyRect3;
vec3 valleyPhoto(vec2 uv,vec3 base){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(57466.88,28733.44)+vec2(7169.33,-14.03);
 vec2 dx=dFdx(p)/768.,dy=dFdy(p)/768.;
 vec2 cell=floor(p/768.);
 vec2 st=p/768.-cell;
 vec2 parity=mod(cell,2.);
 float id=parity.x+parity.y*2.;
 vec3 rect=id<.5?valleyRect0:id<1.5?valleyRect1:id<2.5?valleyRect2:valleyRect3;
 float fade=rect.z*(1.-smoothstep(205.,340.,length(p-cameraPosition.xz)));
 if(fade<=0.||any(greaterThan(abs(rect.xy-cell*768.),vec2(.1))))return base;
 vec3 c;
 if(id<.5)c=textureGrad(valleyMap0,st,dx,dy).rgb;
 else if(id<1.5)c=textureGrad(valleyMap1,st,dx,dy).rgb;
 else if(id<2.5)c=textureGrad(valleyMap2,st,dx,dy).rgb;
 else c=textureGrad(valleyMap3,st,dx,dy).rgb;
 return mix(base,c,fade);
}`;
