import * as T from "three";
import { flagClock, courseWind } from "./flags.js";
import { climate } from "./effects.js";

const perSide = (low) => (low ? 14 : 32);
const radius = (low) => (low ? 12 : 20);
function random(seed) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}

// Place roots on the exact two triangles of each two-metre verge cell.
// Each record carries origin, height, direction, sunlight and tip colour.
export function vergeSeeds(start, low) {
  const enabled = new Uint8Array(160),
    count = perSide(low);
  let rows;
  function allow(s, side) {
    enabled[s - start + (side > 0 ? 1 : 0)] = 1;
  }
  function scatter(side, begin, columns, pos, colors) {
    const index = side > 0 ? 1 : 0;
    for (let s = start; s < start + 160; s += 2) {
      const row = s - start + index;
      if (!enabled[row]) continue;
      const offset = ((s - begin) / 2) * columns;
      if ((offset + columns + 3) * 3 >= pos.length) continue;
      rows ??= new Float32Array(160 * count * 8);
      const rand = random(Math.imul(s + index + 43, 0x62a9d9ed));
      const patch = 0.5 + 0.5 * Math.sin(s * 0.52 + side * 1.8);
      for (let i = 0; i < count; i++) {
        const band = rand() < 0.48 ? 0 : rand() < 0.7 ? 1 : 2;
        // Leave a cut strip along the asphalt.
        const u = band ? rand() : 0.43 + 0.57 * rand(),
          v = rand();
        const a = offset + band,
          b = a + (u > v ? 1 : columns),
          c = a + columns + 1;
        const wa = 1 - Math.max(u, v),
          wb = Math.abs(u - v),
          wc = Math.min(u, v);
        const k = (row * count + i) * 8;
        for (let j = 0; j < 3; j++)
          rows[k + j] =
            pos[3 * a + j] * wa + pos[3 * b + j] * wb + pos[3 * c + j] * wc;
        const h =
          (band === 0 ? 0.085 + 0.065 * u : 0.16 + 0.12 * patch) *
          (0.56 + rand() * 0.96);
        const direction = rand() * Math.PI * 2;
        rows[k + 3] = h;
        rows[k + 4] = Math.cos(direction);
        rows[k + 5] = Math.sin(direction);
        rows[k + 6] =
          (colors[a * 3 + 1] * wa +
            colors[b * 3 + 1] * wb +
            colors[c * 3 + 1] * wc) *
          (0.76 + 0.48 * rand());
        rows[k + 7] = rand() * 0.55 + 0.26 * patch;
      }
    }
  }
  return {
    allow,
    scatter,
    get rows() {
      return rows;
    },
  };
}

// One instanced mesh for all active sections. Refresh only when the
// rider crosses a two-metre boundary or reverses the camera.
export function closeGrass(low) {
  const g = new T.InstancedBufferGeometry(),
    rand = random(20975);
  const positions = [],
    tints = [],
    indices = [];
  const blades = low ? 7 : 13;
  for (let i = 0; i < blades; i++) {
    const a = i * 2.39996,
      x = Math.cos(a),
      z = Math.sin(a);
    const r = 0.49 * Math.sqrt(rand()),
      h = 0.54 + 0.64 * rand(),
      bend = 0.14 + 0.39 * rand();
    const width = (low ? 0.047 : 0.035) * (0.72 + 0.55 * rand());
    const base = positions.length / 3,
      light = 0.69 + 0.48 * rand();
    function pair(t, w) {
      const d = r + (0.1 * t + 0.9 * t * t) * bend;
      for (const sign of [-1, 1]) {
        positions.push(x * d - z * sign * w, h * t, z * d + x * sign * w);
        tints.push(t, light * (sign < 0 ? 0.92 : 1.08));
      }
    }
    pair(0, width);
    pair(0.55, width * 0.65);
    positions.push(x * (r + bend), h, z * (r + bend));
    tints.push(1, light);
    indices.push(
      base,
      base + 1,
      base + 2,
      base + 2,
      base + 1,
      base + 3,
      base + 2,
      base + 3,
      base + 4,
    );
  }
  g.setIndex(indices);
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("leaf", new T.Float32BufferAttribute(tints, 2));
  const reach = radius(low),
    stride = 2 * perSide(low) * 8;
  const data = new T.InstancedInterleavedBuffer(
    new Float32Array(stride * (reach / 2 + 6)),
    8,
  );
  data.setUsage(T.DynamicDrawUsage);
  g.setAttribute("root", new T.InterleavedBufferAttribute(data, 4, 0));
  g.setAttribute("aspect", new T.InterleavedBufferAttribute(data, 4, 4));
  const material = new T.ShaderMaterial({
    uniforms: { weather: climate, clock: flagClock, wind: courseWind },
    side: T.DoubleSide,
    vertexShader: `
    attribute vec2 leaf;
    attribute vec4 root,aspect;
    uniform float weather,clock,wind;
    varying vec3 tone;
    void main(){
     vec4 anchor=modelViewMatrix*vec4(root.xyz,1.);
     float fade=1.-smoothstep(${low ? "8.,13." : "13.,21."},-anchor.z);
     vec3 p=position;
     p.xz=mat2(aspect.x,aspect.y,-aspect.y,aspect.x)*p.xz;
     float gust=sin(clock*1.82+dot(root.xz,vec2(.17,.073)));
     p.x+=(.095*gust+.21*wind)*leaf.x*leaf.x;
     p.y=p.y*fade-.095;
     vec3 green=mix(vec3(.075,.115,.027),vec3(.31,.29,.09),aspect.w);
     vec3 dry=mix(green,vec3(.47,.42,.19),.34*leaf.x);
     if(weather>1.5){dry=mix(dry,vec3(.72,.81,.91),.78*leaf.x);p.y*=.69;}
     else if(weather>.5)dry*=.64;
     tone=dry*aspect.z*leaf.y*(.19+1.09*leaf.x);
     gl_Position=projectionMatrix*(anchor+modelViewMatrix*vec4(p*root.w,0.));
    }`,
    fragmentShader: `
     varying vec3 tone;
     void main(){
       gl_FragColor=vec4(tone,1.);
       #include <colorspace_fragment>
     }`,
  });
  const mesh = new T.Mesh(g, material);
  mesh.frustumCulled = false;
  let last = -1,
    reverse;
  function update(chunks, s, rear) {
    const row = Math.floor(s / 2);
    if (row === last && reverse === rear) return;
    last = row;
    reverse = rear;
    const start = row - (rear ? reach / 2 : 5),
      end = row + (rear ? 5 : reach / 2);
    let used = 0;
    for (let i = Math.max(0, start); i <= end; i++) {
      const section = Math.floor(i / 80),
        source = chunks.get(section)?.grassRows;
      const offset = (i % 80) * stride;
      if (!source) continue;
      for (let k = offset; k < offset + stride; k += 8) {
        if (!source[k + 3]) continue;
        for (let j = 0; j < 8; j++) data.array[used++] = source[k + j];
      }
    }
    mesh.visible = used > 0;
    g.instanceCount = used / 8;
    if (used) {
      data.clearUpdateRanges();
      data.addUpdateRange(0, used);
      data.needsUpdate = true;
    }
  }
  return { mesh, update };
}
