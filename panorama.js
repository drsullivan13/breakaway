import { surveyPhoto, releasePhoto } from "./survey-photo.js";
import * as T from "three";
import { direction } from "./race.js";
// overflorian, CC BY-SA 4.0. See d618/credits.txt for source sequences.
// Approximate optical axis correction in degrees relative to the road.
export const stations = [
  0, 20, 50, 85, 115, 155, 190, 225, 250, 265, 275, 285, 315, 340, 365, 395,
  420, 445, 475, 510, 545, 580, 615, 650, 715, 745, 775, 805, 835, 860, 880,
  900,
];
// The 680 m survey view was omitted because a close sign occluded the valley.
const offsets = [
  8, 4, -5, -8, -6, -7, -3, -3, -8, -6, 5, -5, -6, 0, 0, 5, -7, -7, -9, -5, -5,
  3, 1, -3, -2, 2, 4, 0, -1, 1, 1, 6,
];
const heading = stations.map(
  (s, i) => direction(s) + (offsets[i] * Math.PI) / 180,
);
const coverageEnd = stations.at(-1);
function outsideCoverage(s) {
  return s < 0 || s >= coverageEnd;
}
export function stationAt(s) {
  if (outsideCoverage(s)) return -1;
  let i = 0;
  while (stations[i + 1] <= s) i++;
  return i;
}
// Own three decodes at most. A cancelled bitmap can finish after a weather
// change or checkpoint jump. Release its backing store without uploading it.
export function photoCache(fetchTexture) {
  const entries = new Map();
  function move(i) {
    for (const [j, entry] of entries) {
      if (i >= 0 && j >= i && j < i + 3) continue;
      entry.controller.abort();
      if (entry.texture) releasePhoto(entry.texture);
      entries.delete(j);
    }
    if (i < 0) return;
    for (let j = i; j < Math.min(i + 3, stations.length); j++) {
      if (entries.has(j)) continue;
      const entry = { controller: new AbortController() };
      entries.set(j, entry);
      entry.ready = fetchTexture(stations[j], entry.controller.signal)
        .then((t) => {
          if (entries.get(j) !== entry) releasePhoto(t);
          else entry.texture = t;
        })
        .catch(() => {
          /* A failed tile leaves the road and terrain visible. */
        });
    }
    return entries.get(i)?.ready;
  }
  return {
    move,
    get: (i) => entries.get(i)?.texture,
    count: () => entries.size,
  };
}
export function photoStart(scene, soft, initial) {
  const cache = photoCache(async (s, signal) => {
    const bitmap = await surveyPhoto(
      "d618/" + s + ".webp",
      soft,
      signal,
      1280,
      736,
    );
    const t = new T.Texture(bitmap);
    t.flipY = false;
    t.generateMipmaps = false;
    t.minFilter = T.LinearFilter;
    t.needsUpdate = true;
    return t;
  });
  const uniforms = {
    first: { value: null },
    second: { value: null },
    blend: { value: 0 },
    alpha: { value: 1 },
    axis: { value: new T.Vector2() },
    travel: { value: new T.Vector2() },
  };
  const dome = new T.Mesh(
    new T.SphereGeometry(450, 32, 18),
    new T.ShaderMaterial({
      side: T.BackSide,
      uniforms,
      depthWrite: false,
      depthTest: false,
      blending: T.CustomBlending,
      blendSrc: T.SrcAlphaFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader:
        "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
 vec4 samplePhoto(sampler2D photo,vec2 angles,float ground,float a,float advance){
 float x=angles.x+a;
 x=mod(x+3.141593,6.283185)-3.141593;
 // A distant hillside has much less optical flow than a roadside hedge.
 float depth=mix(115.,30.,smoothstep(.12,.92,abs(x))*ground);
 float scale=1.-clamp(advance/depth,-.29,.29);
 vec2 uv=vec2(.5,.60869565)+vec2(x/2.792527,-angles.y/1.605703)*scale;
 float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
 return vec4(texture2D(photo,uv).rgb,smoothstep(0.,.045,edge));
 }
 void main(){
 vec3 ray=normalize(v);
 if(ray.y<=-.115) discard;
 vec2 angles=vec2(atan(ray.x,-ray.z),asin(ray.y)+.053);
 float ground=1.-smoothstep(.02,.44,angles.y);
 vec4 col=samplePhoto(first,angles,ground,axis.x,travel.x);
 if(blend>0.) {
   col=mix(col,samplePhoto(second,angles,ground,axis.y,travel.y),blend);
 }
 gl_FragColor=vec4(col.rgb,alpha*col.a*smoothstep(-.115,-.022,ray.y));
 }`,
    }),
  );
  dome.renderOrder = -5;
  const backplate = new T.Group();
  backplate.renderOrder = -5;
  backplate.add(dome);
  scene.add(backplate);
  const label = document.createElement("a");
  label.href = "d618/credits.txt";
  label.target = "_blank";
  label.textContent = "Panoramax · overflorian · CC BY-SA 4.0";
  label.style.cssText =
    "position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000";
  label.id = "attribution";
  document.querySelector("#hud").append(label);
  let i = stationAt(initial);
  label.hidden = true;
  dome.visible = false;
  const update = (s, cam, rear = false) => {
    // The opening panorama is absent for the remaining 64.1 km.
    if (i < 0 && outsideCoverage(s)) return false;
    if (i < 0 || s < stations[i] || s >= stations[i + 1]) {
      i = stationAt(s);
      cache.move(i);
    }
    const a = cache.get(i),
      b = cache.get(i + 1);
    const visible = !rear && i >= 0 && !!(a || b);
    if (visible !== dome.visible) {
      dome.visible = visible;
      label.hidden = !visible;
    }
    if (!dome.visible) {
      uniforms.first.value = uniforms.second.value = null;
      return false;
    }
    dome.position.copy(cam.position);
    dome.updateMatrixWorld();
    // Outside the crossfade, project only the contributing photo.
    const u = (s - stations[i]) / (stations[i + 1] - stations[i]);
    const blend = a && b ? T.MathUtils.smoothstep(u, 0.28, 0.72) : 0;
    const useNext = !a || blend === 1;
    const left = useNext ? i + 1 : i;
    uniforms.first.value = useNext ? b : a;
    uniforms.second.value = b || null;
    uniforms.blend.value = useNext ? 0 : blend;
    uniforms.axis.value.set(heading[left], heading[i + 1]);
    uniforms.travel.value.set(s - stations[left], s - stations[i + 1]);
    uniforms.alpha.value = 1 - T.MathUtils.smoothstep(s, 817, coverageEnd);
    return s < 817;
  };
  update.ready = cache.move(i);
  return update;
}
