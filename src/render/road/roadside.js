import { plantRocks } from "../terrain/plant-rocks.js";
import { stageTexture } from "../stage-texture.js";
import * as T from "three";
import { flagClock, courseWind } from "../scenery/flags.js";
import { climate } from "../effects.js";

// Three distinct scans. Only the selected detail level is expanded on the GPU.
export async function granite(geo, materials, soft) {
  const [data, map] = await Promise.all([
    fetch("granite.bin").then((r) => r.arrayBuffer()),
    stageTexture("granite", soft),
  ]);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = soft ? 1 : 4;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  materials.stone = new T.MeshLambertMaterial({ map });
  // Project in world metres. Simplifying a scan can collapse UV islands
  // into a streak, especially where the road cuts across a cliff.
  materials.stone.onBeforeCompile = (shader) => {
    shader.uniforms.rockWeather = climate;
    shader.vertexShader =
      "varying vec4 rockPosition;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      rockPosition=vec4((instanceMatrix*vec4(position,1.)).xyz*.63,position.y);
    `,
      );
    shader.fragmentShader =
      "uniform float rockWeather; varying vec4 rockPosition;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      vec3 faceNormal=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec3 wt=abs(faceNormal);
      wt*=wt;
      wt*=wt;
      wt/=max(.001,wt.x+wt.y+wt.z);
      vec3 face=texture2D(map,rockPosition.zy).rgb*wt.x
        +texture2D(map,rockPosition.xz).rgb*wt.y
        +texture2D(map,rockPosition.xy).rgb*wt.z;
      float ambient=.48+.52*smoothstep(-.24,.57,rockPosition.w);
      float grain=texture2D(map,rockPosition.xz*3.+rockPosition.y*.8).g;
      vec3 stone=face*vec3(.69,.94,1.23)*(.77+2.5*grain);
      // Reuse the rock scan to break up lichen around the buried edge.
      float moss=1.-smoothstep(.23,.72,rockPosition.w+2.6*(grain-.12)+.13*faceNormal.y);
      stone=mix(stone,vec3(.83,.93,.42)*(.036+grain),.68*moss);
      if(rockWeather>.5)stone*=.64;
      if(rockWeather>1.5)stone=mix(stone,vec3(.79,.86,.94),
        smoothstep(.29,.68,faceNormal.y+grain*.65));
      diffuseColor.rgb*=stone*ambient;
    `,
      );
  };
  const sizes = new Uint32Array(data);
  let pos = 0;
  for (let i = 0; i < 6; i++) {
    const count = sizes[pos++],
      length = sizes[pos++];
    if (i >= 3 === soft || i === 4) {
      const g = new T.BufferGeometry();
      const v = new T.InterleavedBuffer(
        new Float32Array(data, pos * 4, count * 6),
        6,
      );
      g.setAttribute("position", new T.InterleavedBufferAttribute(v, 3, 0));
      g.setAttribute("normal", new T.InterleavedBufferAttribute(v, 3, 3));
      g.setIndex(
        new T.BufferAttribute(
          new Uint16Array(data, (pos + count * 6) * 4, length),
          1,
        ),
      );
      if (i === 4 && !soft) {
        geo.scree = g;
        materials.scree = materials.stone;
      } else geo["scan" + (i % 3)] = g;
      materials["scan" + (i % 3)] = materials.stone;
    }
    pos += count * 6 + length / 2;
  }
}

export function meadowMaterial(map, low = false) {
  map.anisotropy = 1;
  const m = new T.MeshBasicMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    alphaTest: 0.26,
  });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.weather = climate;
    shader.vertexShader =
      "varying vec2 blade;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nblade=fract(uv*vec2(4.,2.));",
      );
    if (!low) {
      shader.uniforms.grassTime = flagClock;
      shader.uniforms.grassWind = courseWind;
      shader.vertexShader =
        "uniform float grassTime,grassWind;\n" +
        shader.vertexShader.replace(
          "blade=fract(uv*vec2(4.,2.));",
          `blade=fract(uv*vec2(4.,2.));
          if (blade.y > .5) {
            float phase=dot(position.xz,vec2(.17,.073));
            float gust=sin(grassTime*1.82+phase);
            float ripple=sin(grassTime*4.24+phase+position.z*1.19);
            transformed.x += .022*gust+.011*ripple+.048*grassWind;
          }`,
        );
    }
    shader.fragmentShader =
      "uniform float weather; varying vec2 blade;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
  #include <map_fragment>
  // At grazing angles the alpha mip chain averages transparent black
  // into the tuft. Recover the lit blade edges before fading the patch.
  float fringe=(1.-diffuseColor.a)*smoothstep(4.,15.,vFogDepth);
  diffuseColor.rgb=diffuseColor.rgb*(1.+0.72*fringe)+vec3(.022,.028,.015)*fringe;
  // Break up the straight, opaque lower corners of the atlas cards.
  float edge=abs(2.*blade.x-1.);
  float root=.105+.27*edge*edge+.064*sin(97.*blade.x+5.*blade.y);
  diffuseColor.rgb*=.46+.54*smoothstep(.16,.59,blade.y);
  diffuseColor.a*=smoothstep(root,root+.15,blade.y)*(1.-smoothstep(.75,1.,edge));
  diffuseColor.a*=1.-smoothstep(32.,65.,vFogDepth);
  if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.78,.89),smoothstep(.02,.15,diffuseColor.g));
  else if(weather>.5)diffuseColor.rgb*=.72;
  `,
      );
  };
  m.customProgramCacheKey = () => (low ? "staticMeadow" : "windMeadow");
  return m;
}

// Bake tufts into one indexed strip per road chunk. Each pair of metres
// gets its own draw range so plants behind the rider cost no vertex work.
export function understory(start, soft, shade) {
  // Keep the first 10 cm mown. High mode also needs the maximum
  // displacement of the vertex shader's gust, ripple and crosswind.
  const gust = soft ? 0 : 0.022 + 0.011 + 0.048;
  const margin = 0.1 + gust;
  let reach = 0, rocks;
  let seed = start + 47381;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const vertices = [],
    colors = [],
    uv = [],
    ranges = [],
    roots = [],
    pt = new T.Vector3();
  function add(frame, s, side, edge, cover, slope, terrain, clearance) {
    const count = soft ? 5 : 10;
    const richness =
      0.65 + 0.25 * Math.sin(0.185 * s + side) + 0.1 * Math.sin(0.047 * s);
    // Group the outer tufts around patches of exposed soil. Both lower
    // corners follow the rendered triangles even where the bank drops away.
    const extra = terrain ? Math.round(richness * (soft ? 5 : 11)) : 0;
    const hillside =
      clearance && slope > 0.14 ? Math.round(richness * (soft ? 8 : 21)) : 0;
    const patch = 9 + 5 * (1 + Math.sin(0.17 * s + side));
    let saved;
    for (let j = 0; j < count + extra + hillside; j++) {
      const far = j >= count + extra;
      if (j === count + extra) {
        saved = seed;
        seed = Math.imul(s + side, 0x73bd1d);
      }

      const outer = j >= count;
      const along = rand() * 2 - 1;
      const out = far
        ? patch + rand() * 7
        : outer
          ? 3.12 + rand() * rand() * 5.8
          : j === 0
            ? 0.12 + 0.18 * rand()
            : 0.42 + rand() * rand() * 2.3;
      const scrub = out > 0.63 && (cover >= 2 || (outer && rand() < 0.22));
      let tuft = far
        ? rand() < 0.75
          ? 0
          : 1
        : j === 0
          ? 0
          : rand() < 0.36
            ? 1
            : rand() < 0.13
              ? rand() < 0.6
                ? 4
                : 5
              : scrub
                ? [2, 3, 6, 7][Math.floor(rand() * 4)]
                : 0;
      // Short, cut shoulders transition into patches of taller, mixed growth.
      const clearing = 0.5 + 0.5 * Math.sin(0.41 * s + 1.7 * side + 0.93 * out);
      if ((tuft === 4 || tuft === 5) && clearing < 0.57) tuft = 0;
      const h =
        (outer
          ? 1
          : (0.66 + 0.34 * clearing) * Math.min(1, 0.56 + 0.48 * out)) *
        (tuft === 4 ? 0.74 : 1) *
        (0.41 + rand() * 0.58) *
        (j === 0 ? 0.48 : scrub ? 1.65 : 1) *
        (0.52 + richness) *
        (far ? 0.64 : 1);
      const w = Math.min(1.34 * h, 0.2 + 1.78 * out);
      const y = -0.05 - 0.055 * Math.max(0, out - 0.36) ** 2 - h * 0.1;
      const angle = rand() * 1.88 - 0.94,
        dx = Math.cos(angle) * w * 0.5,
        dz = Math.sin(angle) * w * 0.5;
      // Reserve the full half-width, plus room for the road to curve
      // toward either corner between survey rows. The 0.35 allowance
      // per metre of reach is tuned against the stage's asphalt mesh.
      const setback = outer
        ? out
        : Math.max(out, dx + margin + 0.35 * (Math.abs(along) + Math.abs(dz)));
      const x = side * (edge + setback);
      let left, right;
      if (outer) {
        pt.set(x - dx, 0, along - dz).applyMatrix4(frame);
        if (far && !clearance(pt.x, pt.z, w)) continue;
        left = terrain(pt.x, pt.z);
        pt.set(x + dx, 0, along + dz).applyMatrix4(frame);
        right = terrain(pt.x, pt.z);
        if (left == null || right == null || Math.abs(left - right) > h * 0.85)
          continue;
      }
      const u = (tuft % 4) * 0.25,
        v = tuft < 4 ? 0.5 : 0;
      const tint =
        (1.35 + rand() * 0.79) *
        (cover >= 2 ? 0.9 : 1.14) *
        (tuft === 1 ? 0.53 : tuft === 4 ? 0.38 : tuft === 5 ? 0.76 : 1);
      // Sample once at each end of the patch, in road coordinates.
      const shadowL = shade && !outer ? shade(s - along + dz, x - dx) : 0;
      const shadowR = shade && !outer ? shade(s - along - dz, x + dx) : 0;
      const base = vertices.length / 3;
      if (!outer) roots.push(base * 3, side, s);
      for (let k = 0; k < 4; k++) {
        const sign = k % 2 ? 1 : -1,
          up = k >= 2 ? 1 : 0;
        pt.set(
          x + sign * dx,
          y + up * h,
          along + sign * dz,
        ).applyMatrix4(frame);
        if (outer) pt.y = (sign < 0 ? left : right) + (up - 0.19) * h;
        vertices.push(pt.x, pt.y, pt.z);
        const shadow = sign < 0 ? shadowL : shadowR;
        const light = tint * (up ? 1.24 : 0.46) * (soft ? 1.22 : 1);
        colors.push(
          light * (slope > 0.2 ? 1.1 : 1) * (1 - 0.58 * shadow),
          light * (1 - 0.49 * shadow),
          light * 0.96 * (1 - 0.32 * shadow),
        );
        uv.push(u + (sign > 0 ? 0.247 : 0.003), v + (up ? 0.493 : 0.007));
      }
      const tilt = outer ? 0 : Math.max(Math.abs(frame.elements[4]), Math.abs(frame.elements[6]));
      reach = Math.max(reach, w * 0.5 + h * tilt);
    }
    if (saved !== undefined) seed = saved;
  }
  function groundRoots(side, heightAt, ground) {
    const shadeAt = ground && new Float32Array(ground.pos.length / 3);
    for (let i = 0; i < roots.length; i += 3) {
      if (roots[i + 1] !== side) continue;
      const a = roots[i],
        s = roots[i + 2],
        h = vertices[a + 7] - vertices[a + 1];
      // Project broad root shadows onto the existing shoulder vertices.
      // Take the strongest contribution so overlapping plants don't go black.
      if (ground) {
        const { pos, columns, begin } = ground;
        const x = (vertices[a] + vertices[a + 3]) * 0.5;
        const z = (vertices[a + 2] + vertices[a + 5]) * 0.5;
        const radius = 0.62 + Math.min(1.18, h) * 0.94;
        const row = (s - begin) / 2;
        const strength = Math.min(0.56, 0.68 * h);
        for (let k = row - 1; k <= row + 1; k++) {
          if (k <= 0 || (k + 1) * columns >= shadeAt.length) continue;
          for (let j = k * columns; j < (k + 1) * columns; j++) {
            const dx = pos[3 * j] - x,
              dz = pos[3 * j + 2] - z;
            const falloff = 1 - (dx * dx + dz * dz) / (radius * radius);
            if (falloff > 0)
              shadeAt[j] = Math.max(shadeAt[j], strength * falloff * falloff);
          }
        }
      }
      for (let j = a; j <= a + 3; j += 3) {
        const y = heightAt(s, vertices[j], vertices[j + 2]);
        if (y == null) continue;
        vertices[j + 1] = y - 0.18 * h;
        vertices[j + 7] = y + 0.82 * h;
      }
    }
    if (ground)
      for (let i = 0; i < shadeAt.length; i++) {
        ground.colors[i * 3] *= 1 - shadeAt[i];
        ground.colors[i * 3 + 1] *= 1 - 0.89 * shadeAt[i];
        ground.colors[i * 3 + 2] *= 1 - 0.77 * shadeAt[i];
      }
  }
  // Rocks are placed after both shoulders have been fitted.
  function excludeRock(world) {
    if (vertices.length) (rocks ??= plantRocks(reach, gust)).add(world);
  }
  function finish(batch, mat) {
    if (!vertices.length) return;
    ranges.push(vertices.length);
    // At most 42 cards per side per row, across 80 rows. Gather the
    // survivors once and write their attributes straight to GPU buffers.
    const cards = new Uint16Array(vertices.length / 12);
    let kept = 0, row = 0;
    for (let i = 0; i <= vertices.length; i += 12) {
      // Several empty rows can share the same offset.
      while (ranges[row] === i) ranges[row++] = kept * 6;
      if (i < vertices.length && !rocks?.blocked(vertices, i))
        cards[kept++] = i / 12;
    }
    if (!kept) return;
    const faces = new Uint16Array(kept * 6);
    const position = new Float32Array(kept * 12);
    const tint = new Float32Array(kept * 12);
    const tex = new Float32Array(kept * 8);
    for (let i = 0; i < kept; i++) {
      const from = cards[i];
      for (let j = 0; j < 12; j++) {
        position[i * 12 + j] = vertices[from * 12 + j];
        tint[i * 12 + j] = colors[from * 12 + j];
      }
      for (let j = 0; j < 8; j++) tex[i * 8 + j] = uv[from * 8 + j];
      const k = i * 6, base = i * 4;
      faces[k] = base;
      faces[k + 1] = faces[k + 4] = base + 1;
      faces[k + 2] = faces[k + 3] = base + 2;
      faces[k + 5] = base + 3;
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(position, 3));
    g.setAttribute("color", new T.BufferAttribute(tint, 3));
    g.setAttribute("uv", new T.BufferAttribute(tex, 2));
    g.setIndex(new T.BufferAttribute(faces, 1));
    const m = new T.Mesh(g, mat);
    batch.updatePlants = plantVisibility(m, ranges, start, soft ? 40 : 66);
    batch.add(m);
  }
  return { add, finish, groundRoots, excludeRock, mark: () => ranges.push(vertices.length) };
}

// Keep only the mesh and row offsets alive during the ride.
function plantVisibility(m, ranges, start, range) {
  return (s, rear = false) => {
    const a = Math.max(0, Math.floor((s - start - (rear ? range : 7)) / 2));
    const b = Math.min(
      ranges.length - 1,
      Math.ceil((s - start + (rear ? 7 : range)) / 2),
    );
    m.visible = b > a && ranges[b] > ranges[a];
    if (m.visible) m.geometry.setDrawRange(ranges[a], ranges[b] - ranges[a]);
  };
}

// W-section galvanised steel. Section coordinates are in metres, measured
// out from the asphalt. The leading and trailing profiles meet across chunks.
const steel = new T.MeshPhongMaterial({
  side: T.DoubleSide,
  color: 0xa2a8ab,
  specular: 0x525969,
  shininess: 27,
  vertexColors: true,
  flatShading: true,
});
steel.onBeforeCompile = (shader) => {
  shader.uniforms.weather = climate;
  shader.vertexShader =
    "varying vec2 panel;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\npanel=uv;",
    );
  shader.fragmentShader =
    "uniform float weather; varying vec2 panel;\n" +
    shader.fragmentShader.replace(
      "#include <color_fragment>",
      `
    #include <color_fragment>
    float d=abs(mod(panel.x+2.,4.)-2.);
    float line=1.-smoothstep(.005,.018,d);
    float studs=length(vec2(d-.065,abs(panel.y-.658)-.072));
    float wear=sin(panel.y*127.+.34*sin(3.*panel.x))*sin(panel.x*19.);
    diffuseColor.rgb*=1.-.4*line+.056*wear-.41*(1.-smoothstep(.009,.019,studs));
    if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),smoothstep(.76,.81,panel.y));
    else if(weather>.5) diffuseColor.rgb*=.71;
  `,
    );
};
const beam = [
  [0.21, 0.49, 0.52],
  [0.115, 0.56, 0.92],
  [0.115, 0.595, 1],
  [0.19, 0.655, 0.54],
  [0.115, 0.72, 0.88],
  [0.115, 0.757, 1],
  [0.205, 0.82, 1.24],
  [0.22, 0.82, 1.32],
];
export function rails() {
  const pos = [],
    colors = [],
    uv = [],
    indices = [],
    pt = new T.Vector3();
  function add(side, s, frame, edge, join) {
    for (let j = 0; j < beam.length; j++) {
      const [x, y, t] = beam[j],
        k = pos.length / 3;
      pt.set((edge + x) * side, y, 0).applyMatrix4(frame);
      pos.push(pt.x, pt.y, pt.z);
      colors.push(t, t, t);
      uv.push(s, y);
      if (join && j) {
        const a = k - beam.length;
        indices.push(a - 1, a, k, k, k - 1, a - 1);
      }
    }
  }
  function finish(batch) {
    if (!indices.length) return;
    const g = new T.BufferGeometry();
    for (const [name, data, size] of [
      ["position", pos, 3],
      ["uv", uv, 2],
      ["color", colors, 3],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(data, size));
    g.setIndex(indices);
    g.computeVertexNormals();
    const m = new T.Mesh(g, steel);
    m.receiveShadow = true;
    m.castShadow = true;
    batch.add(m);
  }
  return { add, finish };
}
