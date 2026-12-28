import * as T from "three";

// Hand origin is the control point on the brake hood. Positive Z points
// back toward the wrist. The thumb wraps the inside of the lever body.
export function glove(side, low) {
  const xyz = [],
    colors = [],
    indices = [];
  const cuff = 0x101521,
    panel = 0x242936,
    stripe = 0xb0b9c2;
  function section(rings, segments) {
    const offset = xyz.length / 3;
    for (const [i, [x, y, z, w, h, paint]] of rings.entries()) {
      const col = paint === null ? new T.Color(0) : new T.Color(paint);
      for (let j = 0; j < segments; j++) {
        const a = (2 * Math.PI * j) / segments;
        xyz.push(side * (x + w * Math.cos(a)), y + h * Math.sin(a), z);
        colors.push(col.r, col.g, col.b);
        if (!i) continue;
        const v = offset + i * segments + j,
          next = offset + i * segments + ((j + 1) % segments);
        indices.push(
          v - segments,
          next - segments,
          v,
          v,
          next - segments,
          next,
        );
      }
    }
    const last = offset + (rings.length - 1) * segments;
    for (let k = 1; k < segments - 1; k++)
      indices.push(
        offset,
        offset + k + 1,
        offset + k,
        last,
        last + k,
        last + k + 1,
      );
  }
  section(
    [
      [0.012, -0.004, -0.052, 0.029, 0.013, cuff],
      [0.009, 0.004, -0.038, 0.041, 0.028, panel],
      [0.005, 0.011, -0.006, 0.042, 0.033, panel],
      [0.002, 0.016, 0.016, 0.035, 0.029, cuff],
      [0.002, 0.018, 0.022, 0.034, 0.029, stripe],
      [0.002, 0.019, 0.026, 0.033, 0.03, cuff],
      [0.001, 0.022, 0.041, 0.029, 0.028, cuff],
    ],
    low ? 6 : 8,
  );
  // Fingertips bend under the hood. The outer two close progressively
  // earlier, leaving the index finger in reach of the brake blade.
  for (let i = 0; i < 4; i++) {
    const x = 0.036 - i * 0.017;
    const z = -0.062 + 0.004 * i;
    section(
      [
        [x - 0.009, -0.034, z - 0.004, 0.005, 0.006, null],
        [x - 0.003, -0.021, z, 0.008, 0.014, null],
        [x, 0.001, z + 0.012, 0.009, 0.013, null],
        [x, 0.006, -0.033, 0.009, 0.014, null],
      ],
      low ? 4 : 5,
    );
  }
  section(
    [
      [-0.026, -0.024, -0.038, 0.007, 0.008, null],
      [-0.036, -0.013, -0.022, 0.011, 0.015, null],
      [-0.032, 0.005, 0.004, 0.014, 0.017, panel],
    ],
    low ? 4 : 6,
  );
  if (side < 0) indices.reverse();
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
export function glovePaint() {
  const m = new T.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <color_vertex>",
      "vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);",
    );
  };
  return m;
}
