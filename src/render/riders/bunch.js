import { garmentNormals } from "./tailoring.js";
import { riderLimit } from "../visibility.js";
import * as T from "three";

// Share the same fabric atlas and silhouette landmarks as the close mesh.
// Keep a separate instance buffer since the two batches have different riders.
export function bunchKit(g, materials, low) {
  const front = g.jersey,
    stride = front.userData.segments + 1,
    n = 8;
  const pos = [],
    uv = [],
    index = [];
  // Use the pocket base. Connecting the raised lip directly to the waist
  // stretches the coarse panel through the pinned race numbers.
  for (const ring of [0, 1, 4, 8, 11, 13, 14]) {
    for (let j = 0; j <= n; j++) {
      const src = ring * stride + (j * (stride - 1)) / n;
      const k = pos.length / 3;
      pos.push(
        ...front.attributes.position.array.subarray(3 * src, 3 * src + 3),
      );
      uv.push(...front.attributes.uv.array.subarray(2 * src, 2 * src + 2));
      if (j && ring)
        index.push(k - n - 2, k - n - 1, k - 1, k - 1, k - n - 1, k);
    }
  }
  const back = (g.bunchJersey = new T.BufferGeometry());
  back.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  back.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  back.setAttribute("tile", front.attributes.tile.clone());
  back.setIndex(index);
  garmentNormals(back, n + 1, n);
  const cloth = (materials.bunchJersey = new T.MeshLambertMaterial({
    map: materials.jersey.map,
  }));
  cloth.onBeforeCompile = materials.jersey.onBeforeCompile;
  cloth.customProgramCacheKey = materials.jersey.customProgramCacheKey;

  bunchLimbs(g, materials, low);
}

export function bunchLimbs(g, materials, low) {
  // The zero swatch receives the individual rider's skin tone. Bake clothing
  // and glove colours into the same geometry to keep one draw per limb type.
  const finish = new T.MeshLambertMaterial({ vertexColors: true });
  finish.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <color_vertex>",
      "vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);",
    );
  };
  const shorts = 0x252838,
    glove = 0x191b29,
    sock = 0xecece8;
  function limb(key, rings, sides = low ? 5 : 6) {
    const xyz = [],
      colors = [],
      tris = [];
    // Duplicate boundary vertices for crisp colour changes without a
    // second mesh or degenerate triangles between coincident rings.
    let previous;
    for (const [t, r, c] of rings) {
      const col = new T.Color(c);
      for (let j = 0; j < sides; j++) {
        const phi = (j * 2 * Math.PI) / sides;
        const i = xyz.length / 3,
          next = j === sides - 1 ? i - j : i + 1;
        xyz.push(Math.sin(phi) * r, t - 0.5, Math.cos(phi) * r);
        colors.push(col.r, col.g, col.b);
        if (i >= sides && t !== previous)
          tris.push(i - sides, next - sides, i, i, next - sides, next);
      }
      previous = t;
    }
    const geom = (g[key] = new T.BufferGeometry());
    geom.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    geom.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geom.setIndex(tris);
    geom.computeVertexNormals();
    materials[key] = finish;
  }
  // Match the close shorts. A negative red channel marks the team band
  // in the static mesh. Both legs share a single team colour entry.
  const band = new T.Color(-1, 0, 0);
  limb("bunchThigh", [
    [-0.14, 0.013, shorts],
    [-0.04, 0.085, shorts],
    [0.14, 0.1, shorts],
    [0.59, 0.084, shorts],
    [0.59, 0.084, band],
    [0.65, 0.08, band],
    [0.65, 0.08, 0],
    [1, 0.062, 0],
    [1.12, 0.004, 0],
  ]);
  g.bunchThigh.setAttribute(
    "trim",
    new T.InstancedBufferAttribute(new Float32Array(riderLimit * 3), 3, false, 2)
      .setUsage(T.DynamicDrawUsage),
  );
  const thigh = (materials.bunchThigh = finish.clone());
  thigh.onBeforeCompile = (shader) => {
    shader.vertexShader = "attribute vec3 trim;\n" + shader.vertexShader.replace(
      "#include <color_vertex>",
      `vec3 fabric = color.r < 0.0 ? trim : color;
       vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : fabric, 1.0);`,
    );
  };
  limb("bunchCalf", [
    [-0.08, 0.027, 0],
    [0.05, 0.057, 0],
    [0.31, 0.064, 0],
    [0.56, 0.047, 0],
    [0.575, 0.048, sock],
    [0.94, 0.033, sock],
    [1.08, 0.036, sock],
  ]);
  limb(
    "bunchArm",
    [
      [-0.12, 0.031, 0],
      [0.08, 0.05, 0],
      [0.82, 0.032, 0],
      [0.87, 0.038, glove],
      [1.1, 0.044, glove],
    ],
    4,
  );
  g.bunchSleeve = new T.CylinderGeometry(0.052, 0.075, 1, 6, 1, true);
}
