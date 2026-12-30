import * as T from "three";
import { flagClock, courseWind } from "./flags.js";

// Unit-height trees, scaled to each survey station. Every species shares
// one draw material. A single form is built once and instanced on the road.
export function crown(kind, low) {
  const fir = kind < 2,
    birch = kind === 2;
  let seed = 1359 + 733 * kind;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const p = [],
    c = [],
    growth = [],
    uv = [],
    idx = [];
  const vec = (x, y, z) => new T.Vector3(x, y, z);
  const point = (a, r, y) => vec(Math.cos(a) * r, y, Math.sin(a) * r);
  // Signed bytes store the maximum tip displacement and a branch key.
  // Roots and the main trunk have zero displacement. The two crossed
  // leaf sprays share one tip and the woody stem stops 67% along it.
  const tipDelta = vec(0, 0, 0);
  let branchKey = 0;
  function vertex(v, u, t, light, green = 1, reach = 0) {
    growth.push(
      Math.round(tipDelta.x * reach),
      Math.round(tipDelta.y * reach),
      Math.round(tipDelta.z * reach),
      branchKey,
    );
    p.push(v.x, v.y, v.z);
    uv.push(u, 1 - t);
    c.push(light, light * green, light * (green === 1 ? 1.04 : 0.85));
  }
  const bark = birch ? 0.75 : 0.5;
  function stem(a, b, radius, end, n) {
    const axis = b.clone().sub(a).normalize();
    const right = axis
      .clone()
      .cross(vec(0, 0, 1))
      .normalize();
    const front = axis.clone().cross(right);
    for (let j = 0; j <= n; j++) {
      const angle = (j / n) * 2 * Math.PI,
        normal = right
          .clone()
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(front, Math.sin(angle));
      const light =
        (birch ? 0.66 : 1.22) *
        (0.56 + 0.73 * Math.max(0, normal.x * 0.62 - normal.z * 0.78));
      const u = bark + 0.011 + (0.228 * j) / n,
        k = p.length / 3;
      vertex(a.clone().addScaledVector(normal, radius), u, 0.99, light * 0.71);
      vertex(b.clone().addScaledVector(normal, end), u, 0.52, light, 1, 0.67);
      if (j) idx.push(k - 2, k, k - 1, k, k + 1, k - 1);
    }
  }
  const base = vec(0, -0.015, 0),
    tip = vec(fir ? 0.012 : 0.048, fir ? 0.975 : 0.83, fir ? 0 : 0.014);
  stem(base, tip, birch ? 0.017 : 0.024, 0.004, low ? 5 : 8);
  // Branch sprays use two intersecting leaf surfaces pitched around the
  // actual growing axis. Neither surface crosses the whole tree.
  function fan(a, b, width, angle, tilt, tile, light) {
    const normal = b.clone().sub(a).normalize();
    const axis = point(angle + Math.PI * 0.5, width, 0).applyAxisAngle(
      normal,
      tilt,
    );
    const left = (tile % 2) * 0.5 + 0.008,
      right = left + 0.484;
    const top = tile === 2 ? 0.508 : 0.008,
      bottom = top + 0.484;
    const k = p.length / 3;
    const flip = rand() > 0.5;
    for (const [v, sgn, t, l] of [
      [a, -1, bottom, 0.56],
      [a, 1, bottom, 0.64],
      [b, -1, top, 1],
      [b, 1, top, 1.14],
    ]) {
      vertex(
        // A narrow attachment at the branch root opens a real gap
        // between neighbouring sprays. Arch the leaf tips downwards.
        v.clone().addScaledVector(axis, sgn * (v === a ? 0.58 : 1))
          .addScaledVector(normal, v === b ? -width * (sgn + 1) * 0.12 : 0),
        flip === (sgn === 1) ? left : right,
        t,
        light * l,
        fir ? 1.04 : 0.98,
        v === b ? 1 : 0,
      );
    }
    idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
  }
  const count = fir ? (low ? 36 : 55) : low ? 30 : 46;
  for (let i = 0; i < count; i++) {
    const t = (i + rand() * 0.77) / count;
    const angle = i * 2.39996 + rand() * 0.52;
    const h = fir
      ? (kind === 0 ? 0.135 : 0.265) + t * (kind === 0 ? 0.82 : 0.69)
      : 0.23 + t * 0.55;
    const start = base.clone().lerp(tip, h / tip.y);
    const extent =
      (0.8 + 0.29 * rand()) *
      (fir
        ? 0.5 * (1 - 0.91 * t)
        : 0.54 * Math.sqrt(1 - (t - 0.34) ** 2 * 1.7));
    const rise = fir
      ? 0.015 + 0.08 * rand() + 0.07 * t
      : 0.055 + 0.2 * rand() + 0.064 * t;
    const end = start
      .clone()
      .add(point(angle, extent, Math.min(1.014 - h, rise)));
    const length = start.distanceTo(end);
    branchKey = 1 + (i * 73) % 127;
    // Draw some tips in toward the trunk and vary their elevation.
    // Keep the maximum excursion proportional to the branch length.
    tipDelta.subVectors(start, end).multiplyScalar(0.32);
    tipDelta.y = length * (fir ? 0.085 : 0.14);
    tipDelta.multiplyScalar(127 / 0.25);
    // Break up repeated silhouettes without advancing the station seed.
    const spread = 1 + 0.23 * Math.sin(i * 7.82 + kind);
    const width = (fir ? 0.43 : 0.39) * length * (low ? 1.18 : 1) * spread;
    const tile = fir ? 0 : birch ? 1 : 2;
    const light =
      (fir ? 1.52 : 1.12) * (0.58 + 0.6 * t) * (0.84 + rand() * 0.4);
    if (i % (low ? 5 : 3) === 0)
      stem(
        start,
        start.clone().lerp(end, 0.67),
        fir ? 0.006 : 0.011,
        0.002,
        3, // Small interior stems are seen through two layers of leaves.
      );
    const lean = (rand() - 0.5) * 1.45;
    fan(start, end, width, angle, lean, tile, light);
    if (!low || i % 3 !== 0)
      fan(start, end, width * 0.9, angle, lean + 1.44, tile, light * 0.9);
  }
  const g = new T.BufferGeometry();
  for (const [key, arr, size] of [
    ["position", p, 3],
    ["uv", uv, 2],
    ["color", c, 3],
  ])
    g.setAttribute(key, new T.Float32BufferAttribute(arr, size));
  g.setAttribute("growth", new T.Int8BufferAttribute(growth, 4, true));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  // Three scales the sphere by tree height. The wider deciduous tips
  // can exceed their static sphere under combined growth and wind.
  if (!fir) g.boundingSphere.radius = Math.max(g.boundingSphere.radius, 0.8);
  return g;
}
export function crownMaterial(map, low) {
  const mat = new T.MeshBasicMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    alphaTest: 0.245,
  });

  // Use the radial direction in world space so rotating each instance
  // keeps sunlit leaves facing the same way across the entire hillside.
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "uniform float weather; attribute vec4 growth;\n" +
      shader.vertexShader.replace(
        "#include <color_vertex>",
        `
      #include <color_vertex>
      vec2 habit = fract(instanceMatrix[3].xz * vec2(.319,.237)) - .5;
      vec3 radial = mat3(instanceMatrix)*vec3(position.x,.06,position.z);
      vec3 sunDir = normalize(vec3(-20.,15.,14.));
      float sunlight = smoothstep(-.6,.93,dot(normalize(radial),sunDir));
      float sky = smoothstep(.05,.95,position.y);
      float direct = sunlight * (weather > .5 ? .42 : 1.);
      vColor.rgb *= vec3(.32,.38,.48) + vec3(.23,.23,.26)*sky
                      + vec3(1.26,1.11,.85)*direct;
      if (weather < 1.5 && (uv.x < .5 || uv.y > .5)) {
        // Let light through the thin outer leaves when looking toward
        // the sun. The branch bases and bark stay cool and occluded.
        vec3 ray = (instanceMatrix * vec4(position,1.)).xyz-cameraPosition;
        float through = smoothstep(.12,.94,dot(normalize(ray),sunDir));
        float thin = fract(uv.y*2.);
        // A shared branch key keeps both crossed sprays the same colour.
        // Use a cool interior, warmer new growth and a different balance
        // of old and young leaves on each tree.
        float age = fract(growth.w*7.13 + habit.x*2.7);
        float flush = thin*(.23+.77*age);
        vColor.rgb *= mix(vec3(.45,.59,.79),vec3(1.19,1.12,.81),flush);
        vColor.rgb *= 1.+.36*habit.y;
        float glow = through*thin*(.35+.65*sky)*(weather>.5?.14:1.);
        vColor.rgb *= vec3(1.+sunlight*.18,1.,1.03)
                    + vec3(1.18,.87,.23)*glow;
      }
    `,
      );
    // Vary each crown's spread and lean without moving the trunk base.
    // The change is fixed in tree space across camera moves and detail modes.
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      // The same tree and branch always resolve to the same two values.
      // Move the whole tip together, including both sides of each spray.
      vec2 shape = fract((habit.xy + habit.yx*.47) * (growth.w*19.+1.));
      transformed.xz += .25*growth.xz*shape.x;
      transformed.y += .25*growth.y*(shape.y*2.-1.);
      float crownHeight = smoothstep(.18,.94,position.y);
      transformed.xz *= 1. + habit*.37*crownHeight;
      transformed.xz += habit*.145*crownHeight*crownHeight;`,
    );
    // Displace only the outer ends of foliage cards. The same clock as the
    // flags stops with reduced motion. No extra texture reads or CPU updates.
    if (!low) {
      shader.uniforms.treeTime = flagClock;
      shader.uniforms.crosswind = courseWind;
      shader.vertexShader =
        "uniform float treeTime,crosswind;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
          #include <begin_vertex>
          if (uv.x < .5 || uv.y > .5) {
            float tip = smoothstep(.1,.98,fract(uv.y*2.));
            vec2 root = instanceMatrix[3].xz;
            float phase = dot(root,vec2(.17,.073));
            float gust = sin(treeTime*1.82+phase);
            // Branch keys keep each pair of leaf sprays together. Gusts
            // propagate through the stand while individual limbs lag.
            float ripple = sin(treeTime*4.24+phase+growth.w*17.);
            float bend = tip*(.6+position.y)*(.004*gust+.003*ripple+.006*crosswind);
            vColor.rgb*=1.+tip*.075*ripple*gust;
            // Project world wind onto the equally scaled horizontal tree axes.
            transformed.xz += bend*normalize(vec2(instanceMatrix[0].x,instanceMatrix[2].x));
          }
        `,
        );
    }
  };
  mat.customProgramCacheKey = () => (low ? "staticCrown" : "windCrown");
  return mat;
}

// Distant groves only need the rectangle, independent of the shape of
// the nearby crown. Keep the same padding for both levels of detail.
const treeEdges = [0, 0.208, 0.472, 0.697, 1];
export const leafRects = treeEdges.slice(1).map((right, i) => [
  treeEdges[i] + 0.009, right - 0.009,
]);

// Fold the atlas around a protruding crown. The trunk stays on its survey
// point. Trim transparent corners to reduce alpha-tested overdraw.
export function leafShell(kind) {
  const [left, right] = leafRects[kind];
  const fir = kind < 2;
  const pos = [], uv = [], color = [], indices = [];
  const foot = fir ? 0 : 0.34;
  const waist = fir ? 0 : 0.27;
  const points = [
    [0.48, 0.61, 0.26, 0.89],
    [foot, 0, 0, 0.31], [1 - foot, 0, 0, 0.31],
    [1, waist, -0.06, 0.43], [1, 0.84, 0.02, 0.81],
    [0.84, 1, 0.04, 1.08], [0.21, 1, -0.04, 0.98],
    [0, 0.82, -0.08, 0.83], [0, waist, 0.03, 0.41],
  ];
  if (fir) {
    points.pop();
    points.splice(3, 1);
  }
  for (const [x, y, depth, light] of points) {
    pos.push(x - 0.5, y - 0.5, depth);
    uv.push(left + (right - left) * x, y);
    color.push(light, light, light * (1.3 - 0.31 * y));
  }
  for (let i = 1; i < points.length; i++)
    indices.push(0, i, i + 1 === points.length ? 1 : i + 1);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new T.Float32BufferAttribute(color, 3));
  g.setIndex(indices);
  return g;
}

export function roadsideLeafLight(material) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <color_vertex>",
      `#include <color_vertex>
      #ifdef USE_INSTANCING
        vec2 across = normalize(instanceMatrix[0].xz);
        vec2 radial = across*position.x + normalize(instanceMatrix[2].xz)*position.z;
        float sun = dot(radial,vec2(-.819,.573));
        float standTint = fract(dot(instanceMatrix[3].xz,vec2(.083,.031)))-.5;
        float top = uv.y;
        vColor.rgb *= mix(vec3(.52,.67,.96),vec3(.99,1.02,.94),top)
          + vec3(.98,.81,.39)*sun*(.33+.67*top)
          + vec3(.36,.20,-.19)*standTint;
      #endif`,
    );
  };
}

// One crossed silhouette per surveyed tree, including village plots.
// Rotate the upper ends around the trunk, keeping the root, atlas flip
// and 12-index layout used by gardenWindow. The perpendicular axis costs
// no extra trigonometry or temporary vectors.
export function groveBuilder(sun) {
  const positions = [], indices = [], uv = [], colors = [];
  const horizontal = Math.hypot(sun[0], sun[2]);
  function add(x, y, z, radius, height, angle, kind, flip, light, twist, sign = 1) {
    const edges = leafRects[kind];
    let dx = radius * Math.cos(angle), dz = radius * Math.sin(angle);
    for (let plane = 0; plane < 2; plane++) {
      const first = positions.length / 3;
      const exposure = (dx * sun[0] + dz * sun[2]) / (radius * horizontal);
      for (let j = 0; j < 4; j++) {
        const side = j % 2 ? 1 : -1;
        const curl = j < 2 ? twist * side : 0;
        positions.push(x + dx * side - dz * curl, y + (j < 2 ? height : 0),
          z + dz * side + dx * curl);
        uv.push(edges[(j & 1) ^ flip], j < 2 ? 1 : 0);
        const intensity = (j < 2 ? 1 : 0.27) * light;
        const sunlit = exposure * side * (j < 2 ? 1 : 0.25);
        colors.push(
          (0.85 + 0.44 * sunlit) * intensity,
          (1 + 0.32 * sunlit) * intensity,
          (0.92 + 0.09 * sunlit) * intensity,
        );
      }
      indices.push(first, first + 2, first + 1, first + 1, first + 2, first + 3);
      const next = -dz * sign;
      dz = dx * sign;
      dx = next;
    }
  }
  return { add, positions, indices, uv, colors };
}

// Every grove quad has two vertices per row. Thin out the cropped sides
// using the leaves' own contrast so the edge stays fixed to the tree.
export function groveEdges(material) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying float groveSide;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`,
      );
    shader.fragmentShader =
      "varying float groveSide;\n" +
      shader.fragmentShader.replace(
        "#include <alphatest_fragment>",
        `float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`,
      );
  };
}
