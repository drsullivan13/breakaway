import { addSigns, makeSigns, placards, passing, animate } from "./placards.js";
import { spectatorZone } from "../../stage/summit.js";
import * as T from "three";
export const flagClock = { value: 0 };
export const courseWind = { value: 0 };
const cloth = new T.MeshBasicMaterial({
  side: T.DoubleSide,
  vertexColors: true,
});
cloth.onBeforeCompile = (shader) => {
  makeSigns();
  shader.uniforms.signMap = placards;
  shader.uniforms.passing = passing;
  shader.uniforms.motion = animate;
  shader.fragmentShader =
    "varying vec3 card; uniform sampler2D signMap;\n" +
    shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `,
    );
  shader.uniforms.flagTime = flagClock;
  shader.uniforms.courseWind = courseWind;
  shader.vertexShader =
    "uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
 vec3 transformed=position;
 card=vec3(uv,0.);
 if(wind.x>1.5){
   card.z=step(wind.x,2.5);
   float approach=1.-smoothstep(5.,34.,abs(wind.y-passing-4.));
   transformed.y+=motion*approach*(.31+.091*sin(flagTime*5.4+wind.y));
 }else{
 float reach=uv.x;
 float phase=reach*8.5-flagTime*5.6+wind.y+uv.y*.65;
 float ripple=sin(phase)+.32*sin(phase*2.1-flagTime);
 transformed+=vec3(-.05*wind.x*cos(phase), .05*ripple,.17*ripple)*reach;
 // The pole anchor stays fixed when switching to an east or west wind.
 if(abs(courseWind)>.5){
   transformed.xz=wind.zw+vec2(1.47*courseWind,.18*ripple)*reach;
 }
 vColor.rgb*=.81+.17*cos(phase);
 }
 `,
    );
};
// Mixed roadside support with a local majority. Horizontal bands can
// use a different width, including the Spanish civil flag's 1:2:1.
const designs = [
  [false, 0x123eaa, 0xffffff, 0xe63440],
  [false, 0x10131a, 0xffd32c, 0xf02e34],
  [true, 0xb81b2a, 0xffc817, 0xb81b2a, [0, 0.25, 0.75, 1]],
  [false, 0x008c58, 0xffffff, 0xde2434],
  [true, 0xc62236, 0xffffff, 0x193b90],
  [true, 0x10131a, 0xd02128, 0xffc824],
];
const order = [0, 1, 0, 2, 0, 3, 0, 0, 4, 2, 0, 5, 0];
export function flagDesign(id) {
  return designs[order[id % order.length]];
}
// One draw for all flags in a section. The pole edge has zero displacement.
export function flags(batch, start, end, frame, shoulder) {
  const pos = [],
    uv = [],
    wind = [],
    colors = [],
    indices = [],
    p = new T.Vector3();

  for (let s = start; s < end; s += 4) {
    const id = Math.floor(s / 32);
    if (!spectatorZone(s) || s % 32 !== 4 * ((id * 7 + 3) % 5)) continue;
    const side = id % 2 ? 1 : -1;
    const matrix = frame(s);
    const x = side * (shoulder(s) + 0.48);
    const anchor = new T.Vector3(x, 0, 0).applyMatrix4(matrix);
    const h = 3.61 + 0.43 * Math.sin(id * 43);
    const design = flagDesign(id);
    const horizontal = design[0],
      rows = horizontal ? 2 : 4,
      columns = horizontal ? 12 : 6;
    const borders = design[4] || [0, 1 / 3, 2 / 3, 1];
    batch.shape("bar", 0xc2c6c7, x, h / 2, 0, 0.021, h, 0.021);
    for (let stripe = 0; stripe < 3; stripe++) {
      const tint = new T.Color(design[1 + stripe]);
      for (let j = 0; j <= columns; j++)
        for (let k = 0; k <= rows; k++) {
          const u = horizontal ? j / columns : (stripe + j / columns) / 3,
            v = horizontal
              ? borders[stripe] +
                ((borders[stripe + 1] - borders[stripe]) * k) / rows
              : k / rows,
            i = pos.length / 3;
          p.set(
            x + side * u * 1.47,
            h - 0.04 - 0.96 * v - 0.25 * u * u,
            0.36 * u + 0.09 * Math.sin(9 * u) * u,
          ).applyMatrix4(matrix);
          pos.push(p.x, p.y, p.z);
          uv.push(u, v);
          wind.push(side, id % 19, anchor.x, anchor.z);
          colors.push(tint.r, tint.g, tint.b);
          if (j && k)
            indices.push(i - rows - 2, i - 1, i, i - rows - 2, i, i - rows - 1);
        }
    }
  }
  addSigns({ pos, uv, wind, colors, indices }, start, end, frame, shoulder);
  if (!pos.length) return;
  const g = new T.BufferGeometry();
  for (const [key, data, size] of [
    ["position", pos, 3],
    ["uv", uv, 2],
    ["wind", wind, 4],
    ["color", colors, 3],
  ])
    g.setAttribute(key, new T.Float32BufferAttribute(data, size));
  g.setIndex(indices);
  batch.add(new T.Mesh(g, cloth));
}
