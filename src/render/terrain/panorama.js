import { surveyPhoto, releasePhoto } from "./survey-photo.js";
import * as T from "three";
import { at, direction } from "../../race.js";
// overflorian, CC BY-SA 4.0. See d618/credits.txt for source sequences.
// Approximate optical axis correction in degrees relative to the road.
export const stations = [
  0, 20, 50, 85, 115, 155, 190, 225, 250, 265, 275, 285, 315, 340, 365, 395,
  775,
];
// The cutting opens at 420 m. Project one clear view from the middle of
// the valley for the whole sightline. The capture station and the point
// at which it first becomes visible are deliberately different.
const valley = stations.length - 1;
const anchor = stations[valley];
const origin = new T.Vector3(at(anchor, 0), at(anchor) + 2, at(anchor, 1));
const offsets = [8, 4, -5, -8, -6, -7, -3, -3, -8, -6, 5, -5, -6, 0, 0, 5, 0];
const heading = stations.map(
  (s, i) => direction(s) + (offsets[i] * Math.PI) / 180,
);
const coverageEnd = 900;
const bounds = [...stations.slice(0, valley), 420, coverageEnd];
function outsideCoverage(s) {
  return s < 0 || s >= coverageEnd;
}
export function stationAt(s) {
  if (outsideCoverage(s)) return -1;
  let i = 0;
  while (bounds[i + 1] <= s) i++;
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
    axis: { value: new T.Vector2() },
    travel: { value: new T.Vector2() },
    offset: { value: new T.Vector3() },
    progress: { value: 0 },
    ridge: { value: false },
    entering: { value: false },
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
      vertexShader: `
 varying vec3 v, valleyRay;
 uniform vec3 offset;
 void main(){
   v=position;
   // Intersect a fixed sphere centred on the survey camera. Work in
   // units of the ridge radius so the calculation stays well conditioned.
   vec3 ray=normalize(position);
   float d=dot(ray,offset);
   valleyRay=offset+ray*(sqrt(max(0.,1.-dot(offset,offset)+d*d))-d);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
      fragmentShader: `varying vec3 v,valleyRay;uniform sampler2D first,second;uniform float blend,progress;uniform vec2 axis,travel;
 uniform bool ridge,entering;
 vec4 valleyPhoto(sampler2D photo,float heading){
   vec3 p=normalize(valleyRay);
   float x=atan(p.x,-p.z)+heading;
   float y=asin(p.y)+.10;
   vec2 uv=vec2(.5,.60869565)+vec2(x/2.792527,-y/1.605703);
   float edge=min(min(uv.x,1.-uv.x),uv.y);
   float mask=smoothstep(.0,.045,edge);
   // Keep the photographic road below the 3D horizon. Lower the join
   // on the open forest side, where the bank falls away behind the rail.
   float forest=1.-smoothstep(-.30,-.10,x);
   mask*=1.-smoothstep(.54+.064*forest,.565+.083*forest,uv.y);
   // Clear the cliff first as the cutting ends, then the distant valley
   // behind the avenue of trees. Avoid two translucent skylines.
   float exitAt=mix(875.,828.,smoothstep(-.46,.38,x));
   mask*=1.-smoothstep(exitAt-25.,exitAt+25.,progress);
   // Carry the cool valley air into the distant photo. Keep the nearer
   // tree line darker so the bank reads in front of the ridge.
   vec3 ridgeColour=texture2D(photo,uv).rgb;
   // Reveal the moving cloud layer above the treetops before the
   // cutting ends. Keep the photographed foliage opaque until exitAt.
   float sky=smoothstep(.065,.21,ridgeColour.b-ridgeColour.r);
   mask*=1.-sky*smoothstep(700.,865.,progress);
   float canopy=smoothstep(.39,.69,uv.y);
   float green=smoothstep(.015,.11,ridgeColour.g-ridgeColour.b);
   vec3 haze=mix(vec3(.57,.67,.79),vec3(.28,.39,.43),canopy);
   ridgeColour=mix(ridgeColour,haze,green*(.34-.20*canopy));
   return vec4(ridgeColour,mask);
 }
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
 if(ray.y<=-.24) discard;
 if(ridge){
   gl_FragColor=valleyPhoto(first,axis.x);
   return;
 }
 if(!entering && ray.y<=-.115) discard;
 vec2 angles=vec2(atan(ray.x,-ray.z),asin(ray.y)+.053);
 float ground=1.-smoothstep(.02,.44,angles.y);
 vec4 col=samplePhoto(first,angles,ground,axis.x,travel.x);
 if(entering) {
   col.a*=smoothstep(-.115,-.022,ray.y);
   gl_FragColor=mix(col,valleyPhoto(second,axis.y),blend);
   return;
 }
 if(blend>0.) {
   col=mix(col,samplePhoto(second,angles,ground,axis.y,travel.y),blend);
 }
 gl_FragColor=vec4(col.rgb,col.a*smoothstep(-.115,-.022,ray.y));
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
    if (i < 0 || s < bounds[i] || s >= bounds[i + 1]) {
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
    const blend =
      a && b
        ? T.MathUtils.smoothstep(
            (s - bounds[i]) / (bounds[i + 1] - bounds[i]),
            0.28,
            0.72,
          )
        : 0;
    const useNext = !a || blend === 1;
    const left = useNext ? i + 1 : i;
    uniforms.first.value = useNext ? b : a;
    uniforms.second.value = b || null;
    uniforms.blend.value = useNext ? 0 : blend;
    const right = b ? i + 1 : left;
    uniforms.axis.value.set(heading[left], heading[right]);
    uniforms.travel.value.set(s - stations[left], s - stations[right]);
    uniforms.ridge.value = left === valley;
    uniforms.entering.value = right === valley && uniforms.blend.value > 0;
    if (right === valley) {
      uniforms.offset.value
        .subVectors(cam.position, origin)
        .multiplyScalar(1 / 1050);
      uniforms.progress.value = s;
    }
    return s < 817;
  };
  update.ready = cache.move(i);
  return update;
}
