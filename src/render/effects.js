import * as T from "three";
import { uploadSpan } from "./instance-updates.js";

export const climate = { value: 0 };
const skyMap = { value: null };
function climateShader(material, code, stage = "#include <map_fragment>") {
  const prior = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = function (shader, renderer) {
    prior.call(this, shader, renderer);
    shader.uniforms.weather = climate;
    shader.uniforms.environmentSky = skyMap;
    shader.fragmentShader =
      "uniform float weather; uniform sampler2D environmentSky;\n" +
      shader.fragmentShader.replace(stage, stage + "\n" + code);
  };
  material.customProgramCacheKey = () => key + code;
}
export function surfaces(
  road,
  grass,
  rock,
  props,
  clouds,
  terrainWeather = false,
  trails,
) {
  skyMap.value = clouds;
  climateShader(
    road,
    `
 if(weather>.5){
  vec3 V=normalize(vViewPosition);
  vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
  float ripple=texture2D(map,vMapUv*vec2(.56,.21)).g;
  float pool=waterFilm;
  vec2 st=vec2(.5+atan(R.x,-R.z)/6.283185,.5+asin(max(0.,R.y))*.3183);
  vec3 sky=texture2D(environmentSky,st+vec2(.012,.05)*(ripple-.17)*(1.-.8*pool),mix(3.5,1.2,pool)).rgb;
  sky=mix(sky,vec3(.88,.94,1.)*dot(sky,vec3(.21,.72,.07)),.49);
  float fresnel=pow(1.-clamp(dot(normal,V),0.,1.),3.);
  // At grazing angles even a thin film catches skylight. Broken
  // aggregate diffuses the reflection outside the smooth wheel paths.
  float sheen=max(pool,.47*burnish);
  float film=(.22+.78*sheen)*(.17+.78*fresnel);
  outgoingLight=mix(outgoingLight*.49,sky*sky*.62,film);
    if(weather<1.5){
     vec2 screen=.5+.5*reflectionClip.xy/reflectionClip.w;
     screen+=vec2(grit,ripple-.09)*vec2(.012,.04)*(1.-.83*sheen);
     vec4 image=texture2D(wetRiders,screen);
     float amount=(.25+.57*sheen)*(.69+.31*fresnel);
     outgoingLight=outgoingLight*(1.-image.a*amount)+image.rgb*amount;
    }
  if(weather>1.5){
   float lane=roadLateral();
   // Slush breaks up on the shoulders of the compressed tracks.
   float drift=.29*(wear.g-.5)+.28*grainContrast;
   float tracks=smoothstep(.08,.6,abs(abs(lane)-1.41+drift)+ripple*.56+grit*.14);
   float snow=clamp(.18+.59*tracks+.23*smoothstep(2.,3.,abs(lane))+drift,0.,1.);
   ${
     trails
       ? `
   float distanceAlong=station-trackFocus;
   float wear=texture2D(tyreMarks,vec2(.5+lane/8.,station/128.)).r;
   float nearField=1.-smoothstep(32.,47.,abs(distanceAlong));
   float resolved=1.-smoothstep(.035,.14,fwidth(lane));
   snow*=1.-wear*nearField*resolved*.79;
   `
       : ""
   }
   outgoingLight=mix(outgoingLight,vec3(.73,.83,.96)*(.65+.55*ripple+grain*.33),snow);
  }
 }`,
    "#include <envmap_fragment>",
  );
  if (trails) {
    const prior = road.onBeforeCompile;
    road.onBeforeCompile = function (shader, renderer) {
      prior.call(this, shader, renderer);
      shader.uniforms.tyreMarks = trails.texture;
      shader.uniforms.trackFocus = trails.focus;
      shader.fragmentShader =
        "uniform sampler2D tyreMarks; uniform float trackFocus;\n" +
        shader.fragmentShader;
    };
  }
  // The survey shader shades its own snow. Retain the material fallback
  // for older views which do not have terrain coordinates.
  const solids = [props.slate, props.paving];
  if (!terrainWeather) solids.push(grass, rock);
  for (const m of solids) {
    climateShader(
      m,
      `
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,
      "#include <normal_fragment_begin>",
    );
  }
  for (const trees of [props.leaf0, props.grove, props.crown0].filter(Boolean))
    climateShader(
      trees,
      `if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));`,
    );
}
export function contact() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d"),
    fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "#fff");
  fade.addColorStop(0.38, "#ffffffb0");
  fade.addColorStop(1, "#ffffff00");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 128, 128);
  return new T.MeshBasicMaterial({
    map: new T.CanvasTexture(c),
    transparent: true,
    depthWrite: false,
    color: 0x0b1119,
    opacity: 0.71,
  });
}
// Ballistic spray emitted from the tyre contact patch, in metres and seconds.
export function spray(scene) {
  const pos = new T.BufferAttribute(new Float32Array(3 * 640), 3).setUsage(
    T.DynamicDrawUsage,
  );
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", pos);
  const strength = new T.BufferAttribute(new Uint8Array(pos.count), 1, true)
    .setUsage(T.DynamicDrawUsage);
  geo.setAttribute("sprayStrength", strength);
  const mat = new T.PointsMaterial({
    size: 0.025,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = "attribute float sprayStrength; varying float mist;\n" +
      shader.vertexShader.replace("gl_PointSize = size;", `
        mist = sprayStrength;
        // Fine mist spreads as it dissipates, with a bright wet core.
        gl_PointSize = size * (1.42 - .56 * mist);`);
    shader.fragmentShader = "varying float mist;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 vec2 d=gl_PointCoord-.5;
 float radius2=dot(d,d);
 diffuseColor.a*=mist*(.76*(1.-smoothstep(.0,.075,radius2))+.24*(1.-smoothstep(.012,.25,radius2)));
 #include <opaque_fragment>`,
      );
  };
  const points = new T.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);
  const random = Float32Array.from(
    { length: 1024 },
    (_, j) => Math.abs(Math.sin(29.351 * j) * 2187.113) % 1,
  );
  // Keep flights with their rider as the render order changes. Allocate
  // only on first wet visibility, with seven floats per launch.
  const flights = new WeakMap();
  let count = 0, phase = 0, station = 0, sense = 1, weather = 0, frame = 0;
  function reset(race) {
    count = 0;
    frame++;
    weather = race.weather;
    if (!weather) return;
    const snow = weather === 2;
    mat.size = snow ? 0.038 : 0.036;
    mat.opacity = snow ? 0.8 : 0.64;
    phase = race.time * 3;
    station = race.p.s;
    sense = race.rear ? -1 : 1;
  }
  // Consume the fitted bike transform before the rider leans. The visible
  // pass already prioritizes nearby wheels when the pack fills the buffer.
  function add(q, matrix, patch) {
    if (!weather || count === pos.count || q.v < 1.5 || q.finish) return;
    const gap = sense * (q.s - station);
    if (gap < -0.6 || gap > 18) return;
    const m = matrix.elements;
    const offset = patch?.rearX ?? 0, back = (patch?.rearZ ?? 0.51) + 0.04;
    const x = m[12] + offset * m[0] + back * m[8],
      y = m[13] + offset * m[1] + back * m[9],
      z = m[14] + offset * m[2] + back * m[10];
    const capacity = q.id ? 25 : 100;
    const n = Math.min(capacity, Math.floor(q.v * (q.id ? 2.6 : 10)), pos.count - count);
    let trail = flights.get(q);
    if (!trail) {
      trail = { data: new Float32Array(capacity * 7), frame: -1 };
      flights.set(q, trail);
    }
    const continuing = trail.frame === frame - 1 && trail.weather === weather &&
      phase >= trail.phase && phase - trail.phase < 1 && Math.abs(q.s - trail.station) < 14;
    const data = trail.data;
    const speed = Math.min(q.v, 18);
    const width = Math.min(2.65, speed * (weather === 2 ? .28 : .32));
    const ejection = Math.min(1, speed / 9);
    const seed = q.id * 29;
    for (let k = 0; k < n; k++) {
      const i = (k * 7 + seed) % 1020;
      const clock = phase + random[i];
      const cycle = Math.floor(clock);
      const age = (clock - cycle) / 3;
      const j = k * 7;
      if (!continuing || k >= trail.count || data[j] !== cycle) {
        // Backtrack to the release point between draws. Each droplet
        // retains part of the wheel's forward speed in world space.
        // Water pushed off the tread fans out low to the road. The
        // narrow plume caught by the wheel rises higher behind the tyre.
        const fan = Math.abs(2 * random[i + 2] - 1);
        const forward = q.v - speed * (0.16 + 0.46 * random[i + 1]);
        const spread = width * (random[i + 2] - 0.5);
        const lift = ejection * (1.65 + random[i + 3] * (2.4 - 1.6 * fan));
        const travel = age * q.v;
        data[j] = cycle;
        data[j + 1] = x + travel * m[8];
        data[j + 2] = y + travel * m[9];
        data[j + 3] = z + travel * m[10];
        data[j + 4] = spread * m[0] - forward * m[8];
        data[j + 5] = lift - forward * m[9];
        data[j + 6] = spread * m[2] - forward * m[10];
      }
      pos.setXYZ(
        count,
        data[j + 1] + age * data[j + 4],
        data[j + 2] + age * (data[j + 5] - 4.905 * age),
        data[j + 3] + age * data[j + 6],
      );
      const life = 1 - 3 * age;
      strength.array[count++] = 255 * life * (2 - life) * (0.5 + 0.5 * random[i + 4]);
    }
    trail.frame = frame;
    trail.weather = weather;
    trail.phase = phase;
    trail.station = q.s;
    trail.count = n;
  }
  function finish() {
    points.visible = count > 0;
    geo.setDrawRange(0, count);
    if (count) {
      uploadSpan(pos, 0, count);
      uploadSpan(strength, 0, count);
    }
  }
  return { reset, add, finish };
}
// Project the bike's local +Z (rearward) axis as a direction, w = 0.
// A stationary road point moves backwards by this vector for each metre
// ridden. The perspective divide contributes the radial term -clip.w.
export function trackingFlow(out, projectionView, rearward) {
  if (!projectionView) return out.set(0, 0, 1);
  const m = projectionView.elements;
  const { x, y, z } = rearward;
  return out.set(
    0.5 * (m[0] * x + m[4] * y + m[8] * z),
    0.5 * (m[1] * x + m[5] * y + m[9] * z),
    -(m[3] * x + m[7] * y + m[11] * z),
  );
}

// High detail copies the opaque scene to an RGBA texture before presentation.
// Use its alpha channel for scenery coverage. Depth testing and MSAA then
// resolve the rider silhouette along with its colour. The lens restores
// opaque alpha before the browser composites the canvas.
const masked = new WeakSet();
export function protectRider(material) {
  motionMask(material, "rider", "0.");
}

// gl_FragCoord.w is reciprocal camera depth in the perspective race view.
// Reserve the top fifth of alpha for scenery, above 3/4 MSAA coverage.
// Preserve full foreground motion within 9 m and drop it by 120 m.
export function sceneryMotion(material) {
  motionMask(material, "scenery", ".8+.2*clamp((9.*gl_FragCoord.w-.075)/.925,0.,1.)");
}

function motionMask(material, name, alpha) {
  if (material.transparent || masked.has(material)) return;
  masked.add(material);
  const prior = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-" + name + "-mask";
  material.onBeforeCompile = function (shader, renderer) {
    prior.call(this, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <dithering_fragment>",
      `#include <dithering_fragment>\ngl_FragColor.a=${alpha};`,
    );
  };
}

// One display-space pass. Keep the rider sharp and restrict motion to the passing road at the bottom.
export function lens(renderer, soft) {
  if (soft) {
    renderer.domElement.style.filter = "contrast(1.04) saturate(1.06)";
    return () => {};
  }
  let frame;
  const uniforms = {
    frame: { value: null },
    speed: { value: 0 },
    flow: { value: new T.Vector3() },
    weather: climate,
  };
  const shader = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader:
      "varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 st;uniform sampler2D frame;uniform float speed,weather;uniform vec3 flow;
 // Reject samples landing on a rider, including partially covered edges.
 vec3 scenery(vec2 uv,vec3 fallback){
  vec4 tap=texture2D(frame,uv);
  return mix(fallback,tap.rgb,smoothstep(.75,.8,tap.a));
 }
 void main(){
 vec2 r=st-vec2(.5,.54);
 vec4 centre=texture2D(frame,st);
 vec3 c=centre.rgb;
 // Leave the horizon, roadside and spectators sharp at every speed.
 float outer=(1.-smoothstep(.06,.28,st.y))*smoothstep(.1,.34,abs(r.x));
 float motion=clamp(5.*centre.a-4.,0.,1.);
 vec2 offset=outer*speed*motion*clamp(flow.xy+(st-.5)*flow.z,vec2(-.55),vec2(.55))*.004;
 if(dot(offset,offset)>.00015*.00015){
  c=(c*2.+scenery(st+offset,c)+scenery(st-offset,c)
     +scenery(st+offset*2.,c)+scenery(st-offset*2.,c))/6.;
 }
 // Grade the resolved colour once. Anchor black and white so bright
 // helmet vents and the number panels retain their edge contrast.
 float luma=dot(c,vec3(.213,.715,.072));
 float day=1.-step(.5,weather);
 // Keep the kit colours intact. Cool the toe and warm sunlit stone
 // before the vignette, using the existing resolve and rider mask.
 float landscape=day*smoothstep(.75,.8,centre.a);
 c=mix(vec3(luma),c,1.065-.105*landscape);
 vec3 light=mix(vec3(-.12,-.048,.075),vec3(.23,.10,-.105),smoothstep(.19,.68,luma));
 c+=landscape*light*c*(1.-c);
 c+=c*(1.-c)*(.46*(luma-.36)+vec3(-.04,.014,.105)*(1.-luma)
     +day*vec3(.125,.035,-.15)*luma);
 c*=1.-.15*dot(r,r);
 gl_FragColor=vec4(c,1.);
 }`,
  });
  const pass = new T.Mesh(new T.PlaneGeometry(2, 2), shader),
    camera = new T.Camera();
  pass.frustumCulled = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  return (speed, projectionView, rearward) => {
    trackingFlow(uniforms.flow.value, projectionView, rearward);
    const { width: w, height: h } = renderer.domElement;
    if (!frame || frame.image.width !== w || frame.image.height !== h) {
      frame?.dispose();
      frame = uniforms.frame.value = new T.FramebufferTexture(w, h);
      frame.magFilter = frame.minFilter = T.LinearFilter;
    }
    uniforms.speed.value = reduced.matches ? 0 : speed;
    renderer.copyFramebufferToTexture(frame);
    renderer.render(pass, camera);
  };
}
