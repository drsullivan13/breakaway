import { places, at, roadXZ, direction, section, verge, shoulder } from "../../race.js";

// Houses can sit on slopes outside the urban road mask. Include the
// largest 5.2 m scree envelope and a setback when indexing each plan.
const houses = new Map();
for (const group of Object.values(places.homes))
  for (const [, x, z, , w, d, yaw] of group) {
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      house = { x, z, w: w / 2, d: d / 2, c, s };
    const X = (Math.abs(c) * w) / 2 + (Math.abs(s) * d) / 2 + 7;
    const Z = (Math.abs(s) * w) / 2 + (Math.abs(c) * d) / 2 + 7;
    for (let a = Math.floor((x - X) / 32); a <= Math.floor((x + X) / 32); a++)
      for (
        let b = Math.floor((z - Z) / 32);
        b <= Math.floor((z + Z) / 32);
        b++
      ) {
        const k = a * 65536 + b;
        if (!houses.has(k)) houses.set(k, []);
        houses.get(k).push(house);
      }
  }
export function clearHouse(x, z, r) {
  const group = houses.get(Math.floor(x / 32) * 65536 + Math.floor(z / 32));
  if (!group) return true;
  for (const h of group) {
    const dx = x - h.x,
      dz = z - h.z;
    const u = Math.max(0, Math.abs(dx * h.c - dz * h.s) - h.w);
    const v = Math.max(0, Math.abs(dx * h.s + dz * h.c) - h.d);
    if (u * u + v * v < (r + 0.8) ** 2) return false;
  }
  return true;
}

// Index every lane once, including bends outside the active render chunks.
// A four metre interval puts a lane sample within two metres of a crossing.
const lanes = new Map();
for (let s = 0; s <= 65000; s += 4) {
  const x = at(s, 0),
    z = at(s, 1),
    key = Math.floor(x / 16) * 65536 + Math.floor(z / 16);
  if (!lanes.has(key)) lanes.set(key, []);
  lanes.get(key).push(x, z, s);
}
export function clearSlope(x, z, r) {
  if (!clearHouse(x, z, r)) return false;
  const a = Math.floor(x / 16),
    b = Math.floor(z / 16);
  for (let i = a - 1; i <= a + 1; i++)
    for (let j = b - 1; j <= b + 1; j++) {
      const line = lanes.get(i * 65536 + j);
      if (!line) continue;
      for (let k = 0; k < line.length; k += 3) {
        const dx = x - line[k],
          dz = z - line[k + 1];
        if (dx * dx + dz * dz < (7 + r) ** 2) return false;
      }
    }
  return true;
}

// Test the oriented scan bounds against the full paved width on every
// nearby road segment. The normalized scans fit in [-1,1] on each axis.
export function clearRock(matrix) {
  const m = matrix.elements,
    x = m[12],
    z = m[14];
  if (
    !clearHouse(
      x,
      z,
      Math.hypot(m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]),
    )
  )
    return false;
  const a = Math.floor(x / 16),
    b = Math.floor(z / 16);
  for (let i = a - 1; i <= a + 1; i++)
    for (let j = b - 1; j <= b + 1; j++) {
      const line = lanes.get(i * 65536 + j);
      if (!line) continue;
      for (let k = 0; k < line.length; k += 3) {
        let dx = x - line[k],
          dz = z - line[k + 1];
        if (dx * dx + dz * dz > 225) continue;
        for (let s = line[k + 2]; s < line[k + 2] + 4 && s < 65000; s += 2) {
          const nx = x - at(s + 2, 0),
            nz = z - at(s + 2, 1);
          const ax = dx - nx,
            az = dz - nz;
          const t = Math.min(
            1,
            Math.max(
              0,
              (dx * ax + dz * az) / Math.max(1e-9, ax * ax + az * az),
            ),
          );
          const u = dx - t * ax,
            v = dz - t * az;
          const distance = Math.hypot(u, v);
          const extent =
            Math.abs(u * m[0] + v * m[2]) +
            Math.abs(u * m[4] + v * m[6]) +
            Math.abs(u * m[8] + v * m[10]);
          if (
            distance * distance <=
            extent + distance * (Math.max(shoulder(s), shoulder(s + 2)) + 0.05)
          )
            return false;
          dx = nx;
          dz = nz;
        }
      }
    }
  return true;
}

// Follow the exposed uphill side of the surveyed road. Each bed has a
// dominant strike and sheds progressively smaller fragments downhill.
export function scree(start, ground, low, emit) {
  if (at(start) < 1280) return;
  const centre = {};
  for (let s = start; s < Math.min(65000, start + 160); s += 8) {
    const id = section(s);
    if (verge[id + 5] === 1) continue;
    for (const side of [-1, 1]) {
      const k = id + (side > 0 ? 2 : 0);
      if (verge[k] >= 2 || verge[k + 1] < 15) continue;
      let seed = Math.imul(s + side, 0x9e3779b1) >>> 0;
      const rand = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      if (rand() > 0.61 + 0.24 * Math.sin(s * 0.073)) continue;
      roadXZ(s, centre);
      const elevation = at(s),
        dir = direction(s),
        cx = Math.cos(dir),
        cz = Math.sin(dir);
      const offset = 12 + rand() * 22,
        reach = 0.56 + rand() ** 2 * 1.7;
      const strike = dir + 0.25 + rand() * 0.42;
      for (let i = 0; i < (low ? 4 : 7); i++) {
        const size = i === 0 ? reach : reach * (0.12 + 0.66 * rand() ** 2);
        const u = side * (offset - (i === 0 ? 0 : rand() * 6)),
          v = i === 0 ? 0 : (rand() - 0.5) * 11;
        const x = centre.x + cx * u + cz * v,
          z = centre.z - cz * u + cx * v;
        const y = ground(x, z);
        if (y == null || y < elevation - 0.5 || !clearSlope(x, z, 2.3 * size))
          continue;
        const h = size * (0.47 + 0.55 * rand());
        emit(
          x,
          y - h * 0.24,
          z,
          size * 0.81,
          h,
          size * (1.06 + 0.49 * rand()),
          (rand() - 0.5) * 0.52,
          strike + rand() * 0.41,
          side * (0.1 + 0.44 * rand()),
          rand() > 0.5 ? 0xe1ebf1 : 0xc5cbc2,
        );
      }
    }
  }
}

// The two pasture channels contain shaded grass and rock scans. Project
// the material onto the terrain in metres, skewing uphill to retain scale
// on exposed faces. Fade to the regional survey with distance.
export const turfShader = `
vec3 alpineTurf(vec3 base,vec2 metres,float height,float up,float distanceToEye,float storm){
 float blend=smoothstep(1330.,1670.,height)*(1.-smoothstep(44.,155.,distanceToEye));
 if(blend<=0. || storm>1.5)return base;
 vec2 p=mat2(.8,.6,-.6,.8)*metres+vec2(.31,-.48)*height;
 vec2 bed=texture2D(pastureMap,p/37.,-.35).rg-.502;
 vec2 blade=texture2D(pastureMap,(mat2(.6,-.8,.8,.6)*metres+height*vec2(-.52,.31))/6.7,-.35).rg-.502;
 float bare=1.-smoothstep(.54,.91,up+.34*bed.r+.23*blade.r);
 float shade=mix(1.46*blade.r+1.12*bed.r,1.42*blade.g+1.33*bed.g,bare);
 vec3 turf=base*vec3(.88,1.09,.79);
 vec3 outcrop=mix(base,vec3(.16,.155,.145),.65);
 vec3 detail=mix(turf,outcrop,bare)*clamp(1.+shade,.29,1.87);
 return mix(base,detail,blend*(storm>.5?.7:.93));
}
`;

// A tile's own triangles see only one side of the border. Use the same
// centred elevation difference on either copy of each perimeter vertex.
export function edgeNormals(normal, u, v, cols, surface) {
  const step = 192 / (cols - 1);
  function edge(i, j) {
    const x = u * 192 + i * step,
      z = v * 192 + j * step;
    const left = surface(x - step, z),
      right = surface(x + step, z);
    const back = surface(x, z - step),
      front = surface(x, z + step);
    const dx = left == null || right == null ? 0 : left - right;
    const dz = back == null || front == null ? 0 : back - front;
    const scale = 1 / Math.hypot(dx, 2 * step, dz);
    normal.setXYZ(j * cols + i, dx * scale, 2 * step * scale, dz * scale);
  }
  for (let i = 0; i < cols; i++) {
    edge(i, 0);
    edge(i, cols - 1);
    if (i > 0 && i < cols - 1) {
      edge(0, i);
      edge(cols - 1, i);
    }
  }
}

// On a steep bank, a metre on the overhead photograph may cover many
// metres of visible wall. Use elevation for the vertical texture coordinate.
export const bankShader = `
float bankShadow(vec4 coord,float depth,float storm){
  vec2 edge=abs(coord.xy/coord.w-.5);
  float margin=1.-smoothstep(.31,.49,max(edge.x,edge.y));
  float contrast=storm>.5?.56:1.;
  return contrast*margin*(1.-smoothstep(10.,23.,depth));
}
vec3 cutFace(sampler2D stoneTexture, vec3 base, vec2 groundUV, float height, vec3 bankNormal, float depth, float storm){
  vec3 world=vec3(groundUV.x*9., height, groundUV.y*9.);
  // Project diagonally across the terrain grid. At a sharp corner the
  // averaged vertex normal alone can select a plane edge-on to the face.
  vec3 face=cross(dFdx(world),dFdy(world));
  face*=inversesqrt(max(1e-16,dot(face,face)));
  float up=abs(bankNormal.y);
  float steep=1.-smoothstep(.69,.954,mix(up,abs(face.y),.47));
  float fade=steep*(1.-smoothstep(28.,80.,depth));
  vec2 uv=mat2(.707107,.707107,-.707107,.707107)*world.xz;
  vec2 a=vec2(uv.x,world.y+.16*uv.x)/8.;
  vec2 b=vec2(uv.y,world.y-.22*uv.y)/7.;
  vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);
  if(fade<=0.)return base;
  // Project the fracture scan in the same vertical planes as the stone.
  // One projection dominates on a sheer wall. Explicit gradients keep
  // the grain stable as the camera passes between adjacent triangles.
  vec2 axis=mat2(.707107,.707107,-.707107,.707107)*bankNormal.xz;
  vec2 actual=vec2(face.x-face.z,face.x+face.z);
  vec2 weight=(axis*axis+.08)*min(vec2(1.),actual*actual*2.5);
  float side=smoothstep(.04,.96,weight.x/max(.0001,weight.x+weight.y));
  vec3 band=mix(textureGrad(stoneTexture,a,ax,ay).rgb,
                textureGrad(stoneTexture,b,bx,by).rgb,side);
  float layer=mix(textureGrad(cragMap,a*.43,ax*.43,ay*.43).r,
                  textureGrad(cragMap,b*.52,bx*.52,by*.52).r,side)-.502;
  float split=smoothstep(-.21,.17,layer+.9*(band.g-.074));
  float seam=1.-smoothstep(-.34,-.09,layer);
  vec3 stone=mix(vec3(.084,.085,.091),vec3(.24,.22,.19),split);
  stone*=clamp(.93+1.32*layer+4.2*(band.g-.074),.26,1.83);
  // Broken bedding planes follow the rock, including where projection
  // weights change. Filter the narrow sunlit lip before it goes subpixel.
  float bed=height*.94+dot(world.xz,vec2(.16,-.24));
  float crack=fract(bed+layer*.94+.53*band.g);
  float sharp=1.-smoothstep(.028,.16,max(abs(ay.y),abs(by.y))*8.);
  float recess=1.-smoothstep(.012,.13,min(crack,1.-crack));
  float lip=1.-smoothstep(.0,.13,abs(crack-.16));
  float fracture=(.46*lip-.68*recess)*sharp;
  stone*=max(.27,1.+fracture-.48*seam);
  // Moss takes hold in damp seams on upward-facing ledges.
  float moss=smoothstep(.18,.57,up)*smoothstep(.018,.23,band.g-layer)
             *(1.-smoothstep(1350.,1910.,height));
  stone=mix(stone,stone*vec3(.60,.88,.39),moss);
  stone*=1.+.4*clamp((band.g-.074)*6.,-.65,.85);
  // Snow is applied by the terrain shader after the bare stone blend.
  float exposed=smoothstep(.08,.76,steep+layer*.59);
  return mix(base,stone,fade*(.52+.44*exposed));
}`;
