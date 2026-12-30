import * as T from "three";
import { climate } from "../effects.js";

// Use stage coordinates for both the limestone grain and the fractures.
// Their height gradients perturb the same lighting normal that receives
// shadows, without sampling a separate normal map.
export function cliffMaterial(map, fractures) {
  const material = new T.MeshLambertMaterial({
    map,
    side: T.DoubleSide,
    vertexColors: true,
    flatShading: true,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.cragMap = fractures;
    shader.uniforms.rockWeather = climate;
    shader.fragmentShader =
      `
      uniform sampler2D cragMap;
      uniform float rockWeather;
    ` +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
      vec2 strata=mat2(1.16,.43,-.34,1.83)*vMapUv;
      float fault=texture2D(cragMap,strata*.52).r-.502;
      vec3 grain=texture2D(map,vMapUv*2.8).rgb;
      float split=texture2D(cragMap,strata+vec2(.13,.6)*fault).r-.502;
      float joint=smoothstep(-.24,.12,split+.57*fault);
      float heightField=.038*fault+.021*split+.009*grain.g;
      vec3 rock=mix(vec3(.057,.061,.069),vec3(.254,.248,.23),joint);
      rock*=clamp(.54+grain.g*3.8+1.15*fault,.32,1.72);
      float damp=1.-smoothstep(.01,.24,vMapUv.y+fault*.43);
      rock=mix(rock,rock*vec3(.37,.66,.27),damp);
      diffuseColor.rgb*=rock*mix(1.,.58,step(.5,rockWeather));
    `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      vec3 tu=cross(dy,normal),tv=cross(normal,dx);
      float det=dot(dx,tu);
      vec3 slope=(tu*dFdx(heightField)+tv*dFdy(heightField))*sign(det);
      normal=normalize(normal-clamp(slope/max(abs(det),1.e-6),vec3(-.32),vec3(.32)));
    `,
        );
  };
  return material;
}

// D618. The visible limits of the cutting come from the roadside photos.
// Interpolate across chunk seams in stage metres, not chunk-local coordinates.
export function cutting(batch, start, frame, edge, material, soft) {
  const lo = Math.max(start, 512),
    hi = Math.min(start + 160, 816);
  if (lo >= hi) return;
  const pos = [],
    idx = [],
    uv = [],
    colors = [],
    p = new T.Vector3();
  const steps = soft ? 6 : 12;
  for (let s = lo; s <= hi; s += soft ? 2 : 1) {
    const transform = frame(s);
    const width = edge(s);
    const envelope =
      T.MathUtils.smoothstep(s, 512, 578) *
      (1 - T.MathUtils.smoothstep(s, 757, 816));
    const h =
      1.1 +
      envelope * (9 + 1.5 * Math.sin(s * 0.142) + 0.6 * Math.cos(s * 0.61));
    // The lower beds jut out from the wall, with a setback at their
    // upper lip. Evaluate the bank's long waves once for the whole column.
    const baseOffset = width + 1.82 + 0.21 * Math.sin(s * 0.07);
    const shelf = 0.36 + 0.12 * Math.sin(s * 0.16);
    const overhang = envelope * (0.38 + 0.24 * Math.sin(s * 0.41));
    for (let j = 0; j <= steps; j++) {
      const u = j / steps,
        y = -0.76 + h * u;
      const stratum = s + 0.55 * y;
      const fault =
        0.38 * Math.sin(stratum * 1.18) +
        0.6 * Math.sin(stratum * 0.42) +
        0.13 * Math.cos(s * 6.72 + y * 3) +
        0.24 * Math.tanh(3 * Math.sin(2.31 * y + s * 0.65));
      const x =
        baseOffset +
        u * u * 3.6 +
        fault * (0.54 + u * 0.34) +
        overhang * T.MathUtils.smoothstep(u, shelf, shelf + 0.12);
      p.set(x, y, 0).applyMatrix4(transform);
      const k = pos.length / 3;
      pos.push(p.x, p.y, p.z);
      uv.push((s + 0.26 * y) / 6.7, y / 6);
      const light =
        (0.84 + 0.24 * Math.sin(stratum * 1.18)) *
        (0.44 + 0.56 * T.MathUtils.smoothstep(y, -0.45, 1.1));
      colors.push(
        light * 0.94,
        light * (0.99 + u * 0.08),
        light * (1.07 - 0.1 * u),
      );
      if (s > lo && j) {
        const a = k - steps - 1;
        idx.push(a - 1, a, k, k, k - 1, a - 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", pos, 3],
    ["uv", uv, 2],
    ["color", colors, 3],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, size));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.Mesh(g, material);
  m.receiveShadow = true;
  m.castShadow = !soft;
  batch.add(m);
}
