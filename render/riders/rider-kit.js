import { skyReflection } from "../sky-reflection.js";
import { cyclingShoe, shoeFinish } from "./cycling-shoe.js";
import { glove, glovePaint } from "./gloves.js";
import { facialSurface, lensReflection, portraitPaint } from "./portrait.js";
import { ventedShell, fieldHelmet, shellMask, helmetPaint } from "./helmet.js";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Parts are built once, in the local space of the rider's head or pedal.
export function raceKit(geo, materials, low, sky, weather) {
  geo.leftGlove = glove(-1, low);
  geo.rightGlove = glove(1, low);
  materials.leftGlove = materials.rightGlove = glovePaint();
  const n = low ? 8 : 16;
  const onyx = 0x181b26,
    foam = 0x0c0f19,
    slate = 0x434454,
    skin = 0xc38359;
  const paint = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 20,
    specular: 0x22222a,
  });
  const parts = [];
  function add(mesh, c) {
    const rgb = new T.Color(c),
      colors = new Float32Array(mesh.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) rgb.toArray(colors, i);
    mesh.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(mesh);
  }
  function finish(key, material = paint) {
    geo[key] = mergeGeometries(parts);
    materials[key] =
      key === "head" || key === "packHead"
        ? portraitPaint(geo[key], parts)
        : material;
    for (let item of parts) item.dispose();
    parts.length = 0;
  }
  function ball(c, x, y, z, a, b, d, angle = 0) {
    add(
      new T.SphereGeometry(1, n, Math.max(5, n / 2))
        .scale(a, b, d)
        .rotateX(angle)
        .translate(x, y, z),
      c,
    );
  }
  function strap(c, path, r) {
    add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p))),
        low ? 4 : 9,
        r,
        low ? 3 : 5,
      ),
      c,
    );
  }
  // Contour the chin, jaw and cheekbones independently of the cranium.
  // Both groups use the same visor profile and a narrow mirrored horizon.
  function face(compact, tint) {
    add(facialSurface(compact, low), tint);
    const cols = compact ? 10 : 22;
    const bands = [0.033, 0.026, 0.014, 0.005, -0.017, -0.024];
    const lens = new T.PlaneGeometry(1, 1, cols, bands.length - 1);
    const paints = [];
    for (const [i, y] of bands.entries()) {
      for (let j = 0; j <= cols; j++) {
        const a = 2.82 * (j / cols - 0.5),
          k = Math.abs(Math.sin(a));
        const lift =
          i > 2 ? 0.016 * Math.pow(k, 4) + 0.014 * Math.max(0, 1 - k * 5) : 0;
        lens.attributes.position.setXYZ(
          i * (cols + 1) + j,
          -0.096 * Math.sin(a),
          y + lift,
          -0.007 - 0.116 * Math.cos(a) + 0.05 * y + 4.8 * y * y,
        );
        // Use green as the coverage mask between the rims.
        paints.push(0, i === 0 || i === bands.length - 1 ? 0 : 1, 0);
      }
    }
    lens.computeVertexNormals();
    lens.setAttribute("color", new T.Float32BufferAttribute(paints, 3));
    lens.userData.region = 2;
    parts.push(lens);
  }
  face(false, skin);
  ball(0x3f2923, 0, 0.015, 0.035, 0.092, 0.091, 0.085);

  for (const side of [-1, 1]) {
    const x = side * 0.087;
    ball(skin, x, -0.021, 0.018, 0.016, 0.03, 0.019, -0.2);
    strap(
      onyx,
      [
        [x, 0.07, -0.039],
        [x, -0.022, -0.009],
        [x * 0.77, -0.071, 0.016],
        [x * 0.9, 0.069, 0.068],
      ],
      0.005,
    );
    strap(
      foam,
      [
        [x * 0.77, -0.071, 0.016],
        [x * 0.61, -0.095, -0.012],
        [x * 0.15, -0.113, -0.021],
      ],
      0.005,
    );
    strap(
      onyx,
      [
        [x, 0.019, -0.065],
        [x * 1.09, 0.019, -0.026],
        [x * 1.03, 0.005, 0.038],
      ],
      0.005,
    );
  }
  // Foam liner and retention dial.
  ball(foam, 0, 0.064, 0.012, 0.105, 0.086, 0.137, 0.18);
  ball(onyx, 0, 0.004, 0.115, 0.035, 0.015, 0.012);
  ball(slate, 0, 0.004, 0.126, 0.015, 0.012, 0.005);
  finish("head");
  // Rivals share a compact head assembly. Instance tint supplies skin tone.
  {
    const dome = (x, y, z, w, h, d, c) =>
      add(
        new T.SphereGeometry(1, low ? 6 : 8, low ? 4 : 5)
          .scale(w, h, d)
          .translate(x, y, z),
        c,
      );
    face(true, 0xffffff);
    dome(0, 0.006, 0.043, 0.09, 0.088, 0.077, 0x483037);
    dome(0, 0.065, 0.015, 0.104, 0.083, 0.135, 0x242535);
    dome(0, 0.005, 0.123, 0.03, 0.014, 0.009, 0x66687c);
    for (const side of [-1, 1]) {
      const x = 0.087 * side;
      dome(x, -0.024, 0.013, 0.013, 0.027, 0.018, 0xe6d5c8);
      parts.at(-1).userData.region = 3;
      for (const [a, b] of [
        [new T.Vector3(x, 0.05, -0.05), new T.Vector3(x * 0.88, -0.081, 0.005)],
        [new T.Vector3(x * 0.88, -0.081, 0.005), new T.Vector3(x, 0.05, 0.075)],
      ]) {
        const tube = new T.CylinderGeometry(
          0.005,
          0.005,
          a.distanceTo(b),
          4,
          1,
          true,
        );
        tube.applyQuaternion(
          new T.Quaternion().setFromUnitVectors(
            new T.Vector3(0, 1, 0),
            b.clone().sub(a).normalize(),
          ),
        );
        add(tube.translate(...a.lerp(b, 0.5).toArray()), 0x252431);
      }
    }
    finish("packHead");
  }
  geo.helmet = fieldHelmet(low);
  geo.shell = ventedShell(low);
  const mask = shellMask();
  materials.helmet = helmetPaint(geo.helmet, mask, false, low);
  materials.shell = helmetPaint(geo.shell, mask, true, low);
  if (sky) {
    for (const face of [materials.head, materials.packHead])
      skyReflection(face, sky, weather, lensReflection);
    // Only the close physical shells need a second, smooth lacquer lobe.
    if (!low)
      skyReflection(
        materials.shell,
        sky,
        weather,
        `
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `,
      );
  }
  geo.shoe = cyclingShoe(low);
  materials.shoe = shoeFinish();
}

// Tailored seat panel. The cross sections narrow at the saddle and
// flatten toward the waist where they pass under the jersey.
export function bibPanel(geo, materials, low, teams, atlas) {
  const rings = [
    [-0.108, 0.052, 0.055, -0.01],
    [-0.091, 0.113, 0.095, -0.005],
    [-0.068, 0.143, 0.108, -0.006],
    [-0.033, 0.162, 0.124, -0.001],
    [0.008, 0.17, 0.127, 0.002],
    [0.046, 0.163, 0.119, -0.003],
    [0.083, 0.156, 0.105, -0.012],
    [0.113, 0.145, 0.089, -0.028],
    [0.124, 0.127, 0.063, -0.034],
  ];
  const pos = [],
    uv = [],
    idx = [],
    n = low ? 14 : 28;
  for (let j = 0; j < rings.length; j++) {
    const [y, w, d, shift] = rings[j];
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        theta = (t - 0.5) * Math.PI * 2;
      const x = Math.sin(theta),
        z = Math.cos(theta);
      const fold = 0.014 * Math.exp(-x * x * 35) * Math.max(0, z);
      const k = pos.length / 3;
      pos.push(x * w, y, shift + d * z - fold);
      uv.push(t, (y + 0.108) / 0.232);
      if (j && i) idx.push(k - n - 2, k - n - 1, k - 1, k - 1, k - n - 1, k);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const sheet = document.createElement("canvas");
  const tile = low ? 256 : 512;
  sheet.width = 4 * tile;
  sheet.height = (6 * tile) / 4;
  const ctx = sheet.getContext("2d");
  teams.forEach(([name, main, trim], i) => {
    ctx.save();
    ctx.translate((i % 4) * tile, (Math.floor(i / 4) * tile) / 4);
    ctx.scale(tile / 1024, tile / 1024);
    ctx.beginPath();
    ctx.rect(0, 0, 1024, 256);
    ctx.clip();
    ctx.fillStyle = "#242739";
    ctx.fillRect(0, 0, 1024, 256);
    for (const sign of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(512 + sign * 62, 256);
      ctx.bezierCurveTo(
        512 + sign * 145,
        164,
        512 + sign * 87,
        70,
        512 + sign * 78,
        0,
      );
      ctx.lineTo(512 + sign * 222, 0);
      ctx.lineTo(512 + sign * 230, 256);
      ctx.closePath();
      ctx.fillStyle = "#32374c";
      ctx.fill();
      ctx.strokeStyle = "#151928";
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#53576a";
      ctx.stroke();
      // Woven side panel, reflective bars and the team's piped seam.
      const x = 512 + sign * 124;
      ctx.fillStyle = "#" + main.toString(16).padStart(6, "0");
      ctx.fillRect(x - 21, 112, 42, 8);
      ctx.fillStyle = "#dae2e7";
      ctx.fillRect(x - 13, 125, 26, 4);
      ctx.beginPath();
      ctx.moveTo(512 + sign * 165, 0);
      ctx.quadraticCurveTo(512 + sign * 213, 98, 512 + sign * 178, 250);
      ctx.lineWidth = 9;
      ctx.strokeStyle = "#" + trim.toString(16).padStart(6, "0");
      ctx.stroke();
      const fold = ctx.createRadialGradient(
        512 + sign * 59,
        130,
        4,
        512 + sign * 59,
        130,
        103,
      );
      fold.addColorStop(0, "#c6d5ff18");
      fold.addColorStop(0.6, "#a2acdc07");
      fold.addColorStop(1, "#0b102400");
      ctx.fillStyle = fold;
      ctx.fillRect(300, 0, 424, 256);
    }
    ctx.strokeStyle = "#121626";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(512, 136);
    ctx.lineTo(512, 256);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#efeff4";
    ctx.font = "italic 900 36px Arial";
    ctx.fillText(name, 512, 109, 158);
    ctx.fillStyle = "#" + main.toString(16).padStart(6, "0");
    ctx.fillRect(470, 115, 84, 4);
    const shade = ctx.createLinearGradient(0, 0, 0, 256);
    shade.addColorStop(0, "#0a0f27bd");
    shade.addColorStop(0.32, "#00000000");
    shade.addColorStop(0.63, "#00000000");
    shade.addColorStop(0.93, "#070916bc");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 1024, 256);
    ctx.restore();
  });
  materials.bibPanel = atlas(
    g,
    new T.MeshPhongMaterial({
      shininess: 13,
      specular: 0x171820,
    }),
    sheet,
    4,
    6,
  );
  if (low) materials.bibPanel.map.anisotropy = 1;
  geo.bibPanel = g;
}

// Shared shoe for nearby opponents. Heel cup, sole and upper use one draw.
export function packShoe(geo, materials, low = false) {
  geo.packShoe = cyclingShoe(low, true);
  materials.packShoe = shoeFinish();
}
