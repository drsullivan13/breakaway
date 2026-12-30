import { pinSummits } from "./skyline.js";
import Martini from "@mapbox/martini";
const grids = new Map();
export function contour(heights, size) {
  if (!grids.has(size)) grids.set(size, new Martini(size));
  const tile = grids.get(size).createTile(heights);
  // Force subdivision at every boundary sample. Adjacent tiles can choose
  // different error tolerances while preserving exactly the same edge.
  for (let i = 0; i < size; i++) {
    tile.errors[i] =
      tile.errors[size * (size - 1) + i] =
      tile.errors[size * i] =
      tile.errors[size * i + size - 1] =
        Infinity;
  }
  pinSummits(tile);
  tile.update();
  return (tolerance) => {
    const { vertices, triangles } = tile.getMesh(tolerance);
    const indices = new Uint16Array(triangles.length);
    for (let j = 0; j < indices.length; j++) {
      const k = triangles[j] * 2;
      indices[j] = vertices[k] + vertices[k + 1] * size;
    }
    return indices;
  };
}

// Align the baked shadow grid with the IGN orthophoto's north-west corner.
export const reliefShader = `
uniform sampler2D reliefMap,cragMap,pastureMap,woodMap,cloudMap;
uniform float cloudTime;
// Shared across the road cuts, nearby terrain and the mountain mesh.
// Use survey metres so the drift pattern stays fixed through tile changes.
vec4 snowLayer(vec2 uv,float height,vec3 slope,float weatherValue){
  if(weatherValue<1.5)return vec4(0.);
  vec2 m=uv*vec2(57466.88,28733.44);
  vec2 bed=mat2(.8,.6,-.6,.8)*m;
  vec2 drift=texture2D(pastureMap,(bed+height*vec2(.19,-.14))/vec2(49.,19.)).rg-.502;
  float crust=texture2D(cragMap,(m+height*vec2(-.27,.39))/8.4).r-.502;
  vec3 n=normalize(slope);
  // Wind scours exposed slopes. The moving camera never changes coverage.
  float up=abs(n.y);
  float ledge=up+.31*drift.r+.19*drift.g+.14*crust+.055*n.x;
  float cover=smoothstep(.44,.82,ledge);
  float light=clamp(.93+.29*drift.r+.12*drift.g+.105*crust,.74,1.07);
  return vec4(vec3(.71,.79,.91)*light,cover);
}
// Intersect the sun ray with a cloud deck at 3450 m. Photo v runs north.
// Ease in beyond the roadside so nearby riders keep their own lighting.
vec3 mountainAir(vec3 colour, vec2 m, float h, float depth, float storm){
  if(storm>.5)return colour;
  vec2 q=m+(3450.-h)*vec2(-20.,-14.)/15.-vec2(5.,1.5)*cloudTime;
  float cover=texture2D(cloudMap,mat2(.8,.6,-.6,.8)*q/3760.).r;
  float shade=smoothstep(.43,.66,cover)*smoothstep(58.,265.,depth);
  // Keep cloud shadows cool, with warm exposed pasture between them.
  colour*=mix(vec3(1.055,1.015,.95),vec3(.37,.49,.68),shade);
  float path=max(0.,depth-45.);
  // Aerosols concentrate on the valley floor. Average the elevations
  // along the sight line so the effect follows the rider uphill.
  float clearAir=smoothstep(900.,2090.,.5*(cameraPosition.y+h));
  // A blue layer collects below the peaks. Keep the roadside bank
  // crisp and let the distant fog shader take over at the horizon.
  float valley=1.-smoothstep(80.,650.,h-cameraPosition.y);
  float mist=mix(.25,.105,clearAir)*path/(path+1860.);
  mist+=.205*valley*smoothstep(310.,2600.,path);
  // Forward scattering warms the sunward valley. Reconstruct horizontal
  // world coordinates from the aerial UV, shared by both terrain paths.
  vec2 ray=vec2(m.x+255.5*28.06,1023.5*28.06-m.y)-cameraPosition.xz;
  float facing=dot(ray,vec2(-.819,.573))*inversesqrt(max(dot(ray,ray),1.));
  float glow=smoothstep(.22,.99,facing)*valley;
  vec3 air=mix(vec3(.168,.292,.47),vec3(.78,.655,.494),glow);
  return mix(colour,air,mist*(1.+.28*glow));
}
// Forest crowns retain roughly their physical size. Mix a rotated second
// stand with the first to avoid visible rows from the plantation survey.
vec3 woodLight(vec2 m,float h,float up,float depth,float storm,vec3 aerial){
  float mask=smoothstep(125.,380.,depth)*(1.-smoothstep(2800.,4900.,depth))
    *(1.-smoothstep(1550.,1930.,h))*smoothstep(.46,.77,up);
  // Keep mip selection tied to the survey footprint. Evaluate derivatives
  // before skipping open terrain, including pixels on a forest boundary.
  vec2 p=vec2(m.x,-m.y)+h*vec2(-.35,.42);
  vec2 dx=dFdx(p),dy=dFdy(p);
  if(mask<=0. || storm>1.5)return vec3(1.);
  float light=dot(aerial,vec3(.213,.715,.072));
  float trees=(1.-smoothstep(.063,.179,light))*smoothstep(-.006,.013,aerial.g-aerial.r);
  if(trees<=0.)return vec3(1.);
  // Displace the two stands in opposite directions over hundreds of
  // metres. The offsets change slowly enough to retain individual crowns.
  vec2 bend=14.*sin(mat2(.013,.008,-.010,.016)*p);
  mat2 rotate=mat2(.6,-.8,.8,.6);
  const float small=exp2(-.62)/285.,large=exp2(-.48)/493.;
  float tops=textureGrad(woodMap,(p+bend)/285.,dx*small,dy*small).r-.502;
  float group=textureGrad(woodMap,rotate*(p-bend)/493.,rotate*dx*large,rotate*dy*large).r-.502;
  float detail=clamp(tops*1.87+group*1.48,-.64,1.12);
  vec3 crowns=vec3(1.01,1.13,.89)+detail*vec3(1.22,1.39,.61);
  // Separate cool, recessed evergreens from illuminated deciduous groups.
  crowns*=vec3(1.+.64*group,1.+.22*group,1.-.54*group);
  return mix(vec3(1.),crowns,mask*trees*(storm>.5?.52:1.));
}
vec3 pastureLight(vec2 m,float h,float up,float warp,float depth,float storm,vec3 aerial,float cliffBand){
  float mask=smoothstep(1320.,1610.,h)*smoothstep(17.,85.,depth)*(1.-smoothstep(2800.,4600.,depth));
  vec2 p=m+vec2(.09,-.08)*h;
  mat2 turn=mat2(.8,-.6,.6,.8);
  #ifdef FAST_TERRAIN
    // Both rock projections have already been filtered by cliffLight.
    // Reuse their contrast instead of reading a third fracture scan.
    if(mask<=0. || storm>1.5)return vec3(1.);
    vec2 broad=texture2D(pastureMap,p/418.,-.42).rg-.502;
    vec2 fine=texture2D(pastureMap,(turn*p+vec2(8.,-11.)*warp)/103.,-.32).rg-.502;
    float fracture=.52*(cliffBand-1.);
  #else
    // Take gradients before divergent land-cover tests. The camera only
    // chooses the mip, never the scale or location of a terrain feature.
    vec2 bed=mat2(.83,.56,-.56,.83)*m;
    vec2 strata=vec2(bed.x+.12*h,-h+.17*bed.y+.065*bed.x)/vec2(301.,153.);
    vec2 dx=dFdx(p),dy=dFdy(p);
    vec2 sx=dFdx(strata),sy=dFdy(strata);
    if(mask<=0. || storm>1.5)return vec3(1.);
    vec2 broad=textureGrad(pastureMap,p/418.,dx*(.75/418.),dy*(.75/418.)).rg-.502;
    vec2 fine=textureGrad(pastureMap,(turn*p+vec2(8.,-11.)*warp)/103.,turn*dx*(.80/103.),turn*dy*(.80/103.)).rg-.502;
    float fracture=textureGrad(cragMap,strata,sx*.75,sy*.75).r-.502;
  #endif
  float green=(aerial.g-aerial.b)/max(.04,aerial.g);
  float turf=smoothstep(.04,.4,green+.14*broad.r+.13*fine.r)
            *smoothstep(.58,.91,up+.08*broad.g);
  float exposure=smoothstep(.035,.34,1.-up+.42*broad.g-.25*broad.r+.32*fracture);
  float rock=exposure*smoothstep(-.17,.15,fracture+.43*fine.g);
  float dry=smoothstep(-.12,.21,broad.r+.42*fine.r-.31*broad.g);
  // Cooler, darker grass follows drainage lines. Keep exposed scree
  // pale against the pasture instead of tinting the whole slope yellow.
  float drainage=smoothstep(-.06,.24,-broad.g-.55*fine.g-.32*fracture);
  vec3 grass=mix(vec3(.51,.74,.62),vec3(.99,.95,.77),dry);
  grass*=mix(vec3(1.),vec3(.54,.72,.81),drainage);
  float light=mix(1.32*broad.g+1.14*fine.g,.91*broad.r+1.15*fine.r,turf);
  vec3 tint=mix(vec3(.85,.86,.89),grass,turf);
  tint=mix(tint,vec3(1.04,.98,1.22),.91*rock);
  light+=exposure*clamp(1.52*fracture+.66*fine.g,-.58,.65);
  return mix(vec3(1.),tint*clamp(1.+light,.27,2.05),mask*(storm>.5?.56:1.));
}
// Rotate both the survey normal and the texture axes into the same
// east/north frame. A projection loses weight as it turns edge-on.
float cliffLight(vec2 m,float h,vec3 normal,float warp,float storm){
  mat2 basis=mat2(.8,.6,-.6,.8);
  vec2 u=basis*m;
  vec2 n=basis*vec2(normal.x,-normal.z);
  vec3 w=vec3(n.y,n.x,normal.y);
  w*=w;
  w*=w;
  w/=max(.0001,w.x+w.y+w.z);
  // Keep the two vertical strata at different scales. A small offset
  // breaks up repeats without folding seams back across themselves.
  vec2 a=vec2(u.x,-h+.17*u.x)/vec2(325.,217.);
  vec2 b=vec2(u.y,-h-.12*u.y)/vec2(397.,250.);
  #ifdef FAST_TERRAIN
    // The Performance material already samples the overhead rock field.
    // Reuse it for shelves and keep the two vertical scans on steep faces.
    float shelf=.502+clamp(4.*warp,-.35,.35);
    float wallA=texture2D(cragMap,a,-.32).r;
    float wallB=texture2D(cragMap,b,-.32).r;
  #else
  vec2 c=mat2(.6,-.8,.8,.6)*m/311.;
  // Filter the projected footprint before perturbing it. The offset comes
  // from a different scan whose derivatives can erase entire rock bands.
  vec2 d=vec2(.20,-.14)*warp;
  const float bias=exp2(-.32);
  float wallA=textureGrad(cragMap,a+d,dFdx(a)*bias,dFdy(a)*bias).r;
  float wallB=textureGrad(cragMap,b-d,dFdx(b)*bias,dFdy(b)*bias).r;
  float shelf=textureGrad(cragMap,c+.5*d,dFdx(c)*bias,dFdy(c)*bias).r;
  #endif
  float cracks=dot(w,vec3(wallA,wallB,shelf))-.502;
  float rock=1.-smoothstep(.57,.95,normal.y+warp*.42);
  float exposed=smoothstep(1450.,2050.,h)*(1.-step(.5,storm));
  float strength=mix(.32,1.92,rock)*mix(1.,.48,step(.5,storm))*(1.+.38*exposed);
  return clamp(1.+strength*cracks,.38,1.68);
}

vec3 alpineLight(vec2 uv,float storm){
 float energy=texture2D(reliefMap,vec2(uv.x,1.-uv.y)).r*1.6;
 float sky=1.-smoothstep(.48,.97,energy);
 vec3 irradiance=vec3(energy)*mix(vec3(1.11,1.025,.89),vec3(.79,.94,1.22),sky);
 // Recover depth in shaded gullies from the baked sunlight field.
 vec3 daylight=irradiance*mix(vec3(1.16,1.075,.98),vec3(.56,.69,.88),sky);
 return mix(daylight,vec3(.7)+.28*irradiance,step(.5,storm));
}`;

import * as T from "three";
// Decimate distant tiles, retaining every edge vertex so adjacent LODs meet.
const sparseIndices = new Map();
export function coarse(cols, stride) {
  const key = cols * 100 + stride;
  if (sparseIndices.has(key)) return sparseIndices.get(key);
  const list = [];
  for (let y = 0; y < cols - 1; y += stride)
    for (let x = 0; x < cols - 1; x += stride) {
      const i = y * cols + x,
        mid = i + (stride / 2) * (cols + 1);
      const ring = [];
      for (let j = 0; j < stride; j += x === 0 ? 1 : stride)
        ring.push(i + j * cols);
      for (let j = 0; j < stride; j += y + stride === cols - 1 ? 1 : stride)
        ring.push(i + stride * cols + j);
      for (let j = stride; j > 0; j -= x + stride === cols - 1 ? 1 : stride)
        ring.push(i + j * cols + stride);
      for (let j = stride; j > 0; j -= y === 0 ? 1 : stride) ring.push(i + j);
      for (let j = 0; j < ring.length; j++)
        list.push(mid, ring[j], ring[(j + 1) % ring.length]);
    }
  const result = new T.Uint16BufferAttribute(list, 1);
  sparseIndices.set(key, result);
  return result;
}

// The crag scan uses one channel. Turf and scree share a second texture
// and mip chain. Neutral fallback values leave the survey intact.
export const woodMap = () => detailMap("woodlight", 1, T.RedFormat);
export const cragMap = () => detailMap("crags", 1, T.RedFormat);
export const pastureMap = () => detailMap("pasture", 2, T.RGFormat);

async function detailMap(name, channels, format) {
  const levels = [];
  try {
    const res = await fetch(name + ".mip");
    const bytes = new Uint8Array(await res.arrayBuffer());
    // Sum of squares from 512 down to 1. All levels share the download buffer.
    if (!res.ok || bytes.length !== (channels * (1024 * 1024 - 1)) / 3)
      throw Error("Invalid " + name + " map");
    let offset = 0;
    for (let width = 512; width >= 1; width /= 2) {
      const end = offset + width * width * channels;
      levels.push({ data: bytes.subarray(offset, end), width, height: width });
      offset = end;
    }
  } catch (err) {
    console.warn("Using neutral lighting for " + name, err);
    levels.push({
      data: new Uint8Array(channels).fill(128),
      width: 1,
      height: 1,
    });
  }
  const { data, width, height } = levels[0];
  const map = new T.DataTexture(data, width, height, format);
  map.unpackAlignment = 1;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.mipmaps = levels;
  map.generateMipmaps = false;
  map.needsUpdate = true;
  return map;
}

// One periodic field shared by all terrain levels. No texture download.
// Interpolate on a torus so a moving patch crosses the edge continuously.
export function cloudField() {
  const n = 128,
    field = new Float32Array(n * n);
  let seed = 45173;
  const ease = (x) => x * x * (3 - 2 * x);
  for (let size = 8, amp = 0.63; size <= 64; size *= 2, amp *= 0.56) {
    const values = Float32Array.from({ length: size * size }, () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296 - 0.5;
    });
    for (let y = 0; y < n; y++) {
      const fy = (y * size) / n,
        row = Math.floor(fy),
        t = ease(fy - row);
      const a = row * size,
        b = ((row + 1) % size) * size;
      for (let x = 0; x < n; x++) {
        const fx = (x * size) / n,
          i = Math.floor(fx),
          j = (i + 1) % size,
          u = ease(fx - i);
        const p = values[a + i] * (1 - u) + values[a + j] * u;
        const q = values[b + i] * (1 - u) + values[b + j] * u;
        field[y * n + x] += amp * (p * (1 - t) + q * t);
      }
    }
  }
  const pixels = Uint8ClampedArray.from(field, (v) => (v + 0.5) * 255);
  const map = new T.DataTexture(
    new Uint8Array(pixels.buffer),
    n,
    n,
    T.RedFormat,
  );
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Match mountainAir's cloud projection and repeat-filtering. The road,
// pack and buildings occupy one patch of daylight around the camera.
export function cloudCover(map, x, height, z, time) {
  const { data, width: size } = map.image;
  const altitude = (3450 - height) / 15;
  const east = x - 255.5 * 28.06 - altitude * 20 - 5 * time;
  const north = 1023.5 * 28.06 - z - altitude * 14 - 1.5 * time;
  const u = ((0.8 * east - 0.6 * north) * size) / 3760 - 0.5;
  const v = ((0.6 * east + 0.8 * north) * size) / 3760 - 0.5;
  const i = Math.floor(u), j = Math.floor(v);
  const mask = size - 1;
  const left = i & mask, right = (i + 1) & mask;
  const bottom = (j & mask) * size, top = ((j + 1) & mask) * size;
  const a = T.MathUtils.lerp(data[bottom + left], data[bottom + right], u - i);
  const b = T.MathUtils.lerp(data[top + left], data[top + right], u - i);
  return T.MathUtils.smoothstep(T.MathUtils.lerp(a,b,v-j) / 255, 0.43, 0.66);
}
