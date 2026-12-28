import * as T from "three";

// Longitudinal sections from brow to tail. The lower edge sweeps down
// behind the ear. The last section rolls under the rear exhaust ports.
const sections = [
  [-0.135, 0.038, 0.055, 0.02],
  [-0.114, 0.097, 0.046, 0.073],
  [-0.06, 0.116, 0.045, 0.114],
  [0.002, 0.119, 0.038, 0.136],
  [0.069, 0.115, 0.024, 0.138],
  [0.119, 0.105, 0.011, 0.116],
  [0.157, 0.081, 0.009, 0.082],
  [0.172, 0.056, 0.014, 0.046],
  [0.161, 0.046, 0.006, 0.028],
];

const gapAt = [0, 0.008, 0.077, 0.113, 0.124, 0.143, 0.158, 0.106, 0.035];

function indexed(xyz, colors, indices) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

// Round each channel lip inward. Dark sidewalls keep the vents legible
// against the sky and the rider's jersey at a low chase camera angle.
export function ventedShell(low) {
  const xyz = [],
    colors = [],
    indices = [],
    uv = [];
  const steps = low ? 2 : 4;
  for (let band = 0; band < 7; band++) {
    for (let i = 0; i < sections.length; i++) {
      const [z, w, y, h] = sections[i];
      const gap = gapAt[i];
      const left = band === 0 ? 0 : gap,
        right = band === 6 ? 0 : gap;
      for (let k = -1; k <= steps + 1; k++) {
        const inner = k < 0 || k > steps;
        const t = Math.min(1, Math.max(0, k / steps));
        const fraction = (band + left + t * (1 - left - right)) / 7;
        const a = (fraction - 0.5) * Math.PI;
        const depth = inner ? 0.013 : k === 0 || k === steps ? 0.002 : 0;
        const p = xyz.length / 3;
        xyz.push(
          Math.sin(a) * (w - depth),
          y + Math.cos(a) * (h - depth),
          z - (inner && i >= 5 ? 0.009 : 0),
        );
        const shade = inner
          ? 0.024
          : i === 8
            ? 0.18
            : k === 0 || k === steps
              ? 0.76
              : 1;
        colors.push(shade, shade, shade);
        uv.push(fraction, i / 8);
        if (i && k >= 0) {
          const prev = p - steps - 3;
          indices.push(prev - 1, p - 1, p, prev - 1, p, prev);
        }
      }
    }
  }
  const g = indexed(xyz, colors, indices);
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  return g;
}

// Follow the same brow, dome and exhaust as the close shell. Bake the
// recesses into the paint mask to keep a single strip across each arch.
export function fieldHelmet(low) {
  const n = low ? 6 : 8,
    rows = low ? [0, 1, 3, 4, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7];
  const xyz = [],
    colors = [],
    indices = [],
    uv = [];
  for (const i of rows) {
    const [z, w, y, h] = sections[i];
    for (let j = 0; j <= n; j++) {
      const u = j / n,
        a = Math.PI * (u - 0.5),
        v = xyz.length / 3;
      xyz.push(w * Math.sin(a), y + h * Math.cos(a), z);
      uv.push(u, i / 8);
      const light = j === 0 || j === n ? 0.38 : 1;
      colors.push(light, light, light);
      if (i && j) indices.push(v - n - 2, v - 1, v, v - n - 2, v, v - n - 1);
    }
  }
  // Close the ends and base. The liner has its own vertices for a hard
  // lower edge so the underside never tilts the crown normals.
  const first = xyz.length / 3;
  for (let row = 0; row < rows.length; row++) {
    const [z, w, y] = sections[rows[row]];
    for (const side of [-1, 1]) {
      xyz.push(side * w, y, z);
      uv.push(0, 0);
      colors.push(0.025, 0.025, 0.025);
    }
    const v = first + 2 * row;
    if (row) indices.push(v - 2, v - 1, v, v, v - 1, v + 1);
  }
  const end = (rows.length - 1) * (n + 1);
  for (let i = 1; i < n; i++)
    indices.push(0, i, i + 1, end, end + i + 1, end + i);
  const g = indexed(xyz, colors, indices);
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  return g;
}

// RGB channels weight the helmet base, team trim and white paint.
// A single mipmapped mask keeps the vents stable at race distance.
export function shellMask() {
  const size = 256,
    data = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const u = (i + 0.5) / size,
        v = (j + 0.5) / size;
      const band = u * 7,
        side = Math.abs(band - 3.5);
      const row = v * 8,
        k = Math.floor(row);
      const half = gapAt[k] + (row - k) * (gapAt[k + 1] - gapAt[k]);
      const edge = Math.abs(band - Math.round(band));
      const vent = band > 0.5 && band < 6.5 && edge < half;
      let r = 1,
        g = 0,
        b = 0;
      // Swept wing panels, a double pinstripe and a central tail insert.
      if (
        (side > 2.55 && v > 0.22 + 0.17 * (side - 2.55)) ||
        (side < 0.44 && v > 0.47 + side * 0.32) ||
        (side > 1.6 && v > 0.68 && v < 0.76)
      ) {
        r = 0;
        g = 1;
      }
      if (
        (side > 2.55 && side < 2.72 && v > 0.33 && v < 0.71) ||
        (side < 0.41 && v > 0.73 && v < 0.76)
      ) {
        r = 0;
        g = 0;
        b = 1;
      }
      const gain = vent ? 0.017 : edge < half + 0.048 && side < 3 ? 0.54 : 1;
      const offset = 4 * (j * size + i);
      data[offset] = Math.round(r * gain * 255);
      data[offset + 1] = Math.round(g * gain * 255);
      data[offset + 2] = Math.round(b * gain * 255);
      data[offset + 3] = 255;
    }
  const map = new T.DataTexture(data, size, size);
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}

export function helmetPaint(mesh, map, close, low) {
  mesh.setAttribute(
    "trim",
    new T.InstancedBufferAttribute(new Float32Array(160 * 3), 3).setUsage(
      T.DynamicDrawUsage,
    ),
  );
  const opts = {
    vertexColors: true,
    map,
    side: close ? T.DoubleSide : T.FrontSide,
  };
  const material =
    close && !low
      ? new T.MeshPhysicalMaterial({
          ...opts,
          roughness: 0.28,
          clearcoat: 1,
          clearcoatRoughness: 0.15,
        })
      : new T.MeshPhongMaterial({ ...opts, shininess: 40, specular: 0x373942 });
  material.onBeforeCompile = (shader) => {
    const varying = "varying vec3 shellTrim; varying vec3 shellLight;\n";
    shader.vertexShader =
      varying +
      "attribute vec3 trim;\n" +
      shader.vertexShader.replace(
        "#include <color_vertex>",
        `
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `,
      );
    shader.fragmentShader =
      varying +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `,
        )
        .replace("#include <color_fragment>", "");
  };
  return material;
}
