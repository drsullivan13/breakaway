import { surveyPhoto } from "./survey-photo.js";
import * as T from "three";

// Survey coordinates in metres, increasing east and south. Each neighbouring
// pair overlaps by 4000 m. The pair changes outside the visible detail radius.
const north = [7300, 7900, 9000, 9700, 9800, 10500, 10400, 10600];
export function createRidges(base, soft) {
  const uniforms = {},
    slots = [0, 1].map((i) => {
      const map = (uniforms["ridgeMap" + i] = { value: base });
      const rect = (uniforms["ridgeRect" + i] = { value: new T.Vector3() });
      return { map, rect, id: -1 };
    });
  function release(slot) {
    slot.request?.abort();
    const old = slot.map.value;
    if (old !== base) {
      old.dispose();
      old.image.close();
    }
    slot.map.value = base;
    slot.rect.value.set(0, 0, 0);
  }
  async function load(slot, id) {
    release(slot);
    slot.id = id;
    if (id < 0 || id >= north.length) return;
    const request = (slot.request = new AbortController());
    try {
      const bitmap = await surveyPhoto(
        "ridges/" + id + ".jpg",
        soft,
        request.signal,
        1024,
        1280,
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
      slot.rect.value.set(22400 + 4000 * id, north[id], 0);
    } catch (e) {
      if (!request.signal.aborted)
        console.warn("Using regional imagery", id, e);
    }
  }
  return {
    uniforms,
    update(x, dt) {
      const first = Math.floor((x + 14.03 - 26400) / 4000);
      for (let id = first; id <= first + 1; id++) {
        const slot = slots[id & 1];
        if (slot.id !== id) void load(slot, id);
        if (slot.map.value !== base)
          slot.rect.value.z = Math.min(1, slot.rect.value.z + dt * 2);
      }
    },
  };
}
export const ridgeShader = `
uniform sampler2D ridgeMap0,ridgeMap1;
uniform vec3 ridgeRect0,ridgeRect1;
vec3 ridgePhoto(vec2 uv,vec3 base){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(57466.88,28733.44)+vec2(7183.36,0.);
 vec2 size=vec2(8000.,10000.);
 vec2 a=p-ridgeRect0.xy,b=p-ridgeRect1.xy;
 vec2 ea=min(a,size-a),eb=min(b,size-b);
 vec2 w=smoothstep(vec2(0.),vec2(400.),vec2(min(ea.x,ea.y),min(eb.x,eb.y)))*vec2(ridgeRect0.z,ridgeRect1.z);
 float fade=1.-smoothstep(2450.,3900.,length(p-cameraPosition.xz));
 vec3 detail=texture2D(ridgeMap0,a/size,-.5).rgb*w.x+texture2D(ridgeMap1,b/size,-.5).rgb*w.y;
 float sum=w.x+w.y;
 vec3 colour=mix(base,detail/max(.001,sum),fade*min(1.,sum));
 // Restore contrast lost to haze in the aerial survey before applying
 // the atmosphere from the rider's viewpoint.
 float light=dot(colour,vec3(.213,.715,.072));
 vec3 natural=mix(vec3(light),colour,1.18);
 return max(vec3(.004),natural*(.79+min(.43,light*2.1))-vec3(.002,.003,.005));
}`;
