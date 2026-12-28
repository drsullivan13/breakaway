import { loadPavement } from "./road-surface.js";
import { knitLayer, insignia } from "./render/riders/racewear.js";
import { crown, crownMaterial } from "./treeline.js";
import { slates, pavingMaterial } from "./village.js";
import { treeEdges } from "./woodland.js";
import { fabricNormals, sleeveSheet } from "./render/riders/tailoring.js";
import { meadowMaterial } from "./roadside.js";
import * as T from "three";

import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
export const materials = {};
function plane(g, key, material, lo = 0, hi = 1) {
  const p = new T.PlaneGeometry();
  let uv = p.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, lo + (hi - lo) * uv.getX(i));
  g[key] = p;
  materials[key] = material;
}
import { teams, bib } from "./teams.js";
export { teams };
export function atlas(geometry, mat, canvas, w, h) {
  geometry.setAttribute(
    "tile",
    new T.InstancedBufferAttribute(new Float32Array(160), 1),
  );
  mat.map = new T.CanvasTexture(canvas);
  mat.map.colorSpace = T.SRGBColorSpace;
  mat.map.anisotropy = 4;
  mat.customProgramCacheKey = () => "atlas" + w + "x" + h;
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "attribute float tile;\n" +
      shader.vertexShader.replace(
        "#include <uv_vertex>",
        `
 #include <uv_vertex>
 vec2 cells=vec2(${w}.,${h}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`,
      );
  };
  return mat;
}
export function sleeves(g, low) {
  // Lathe UVs normally use ring index. Keep the trim in the same place
  // after adding a folded hem or dropping intermediate rings.
  const { uv, position } = g.sleeve.attributes;
  for (let i = 0; i < uv.count; i++)
    uv.setY(i, (position.getY(i) + 0.76) / 1.26);
  const material = atlas(
    g.sleeve,
    new T.MeshLambertMaterial(),
    sleeveSheet(teams),
    4,
    6,
  );
  if (low) material.map.anisotropy = 1;
  materials.sleeve = material;
}
function jersey(g, low) {
  const relief = fabricNormals();
  const knit = knitLayer(relief);
  const segments = low ? 24 : 40;
  let pos = [],
    idx = [],
    uv = [];
  const rows = [
    [0, 0.142, 0.098],
    [0.045, 0.163, 0.125],
    [0.088, 0.165, 0.122],
    [0.125, 0.166, 0.124],
    [0.154, 0.163, 0.124],
    [0.17, 0.16, 0.128],
    [0.176, 0.156, 0.12],
    [0.18, 0.154, 0.121],
    [0.23, 0.151, 0.125],
    [0.315, 0.169, 0.13],
    [0.38, 0.2, 0.134],
    [0.43, 0.211, 0.129],
    [0.473, 0.198, 0.107],
    [0.503, 0.147, 0.08],
    [0.52, 0.073, 0.064],
  ];
  rows.forEach(([y, w, d], i) => {
    for (let j = 0; j <= segments; j++) {
      let t = (j / segments - 0.5) * Math.PI * 2,
        k = pos.length / 3;
      // Seams across the rear pockets and the shoulder blades are part of
      // the silhouette, while the fine fabric pattern is drawn on the atlas.
      const rear = Math.max(0, Math.cos(t));
      // Three gathered pockets. Anchor the elastic to the vertical seams
      // and let the openings stand proud of the lumbar panel.
      const bay = Math.abs(t) < 1.32 ? Math.cos((t * Math.PI) / 0.88) ** 2 : 0;
      const lip = i === 5 ? 1 : i === 4 ? 0.36 : 0;
      const sag = bay * (i === 5 || i === 6 ? 0.006 : i === 4 ? 0.002 : 0);
      const bulge =
        bay *
        (0.007 * lip + 0.0025 * Math.max(0, 1 - Math.abs(y - 0.098) / 0.065));
      const seam = 0.002 * Math.cos(t * 7.14) * Math.max(0, 1 - y / 0.18);
      const spine =
        -0.012 * Math.exp(-t * t * 7) * Math.exp(-((y - 0.39) ** 2) * 90);
      const ripple =
        0.004 * Math.sin(53 * y + Math.abs(t) * 5) * Math.sin(y * 6);
      pos.push(
        Math.sin(t) * (w + bulge),
        y - sag,
        (d + bulge) * Math.cos(t) +
          0.027 * Math.sin(y * 6) +
          rear * (seam + spine + ripple),
      );
      uv.push(j / segments, y / 0.52);
      if (i && j)
        idx.push(
          k - segments - 2,
          k - segments - 1,
          k - 1,
          k - 1,
          k - segments - 1,
          k,
        );
    }
  });
  g.jersey = new T.BufferGeometry();
  g.jersey.userData.segments = segments;
  g.jersey.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.jersey.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.jersey.setIndex(idx);
  g.jersey.computeVertexNormals();
  let canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1536;
  const c = canvas.getContext("2d"),
    hex = (n) => "#" + n.toString(16).padStart(6, "0");
  teams.forEach(([name, main, trim], i) => {
    c.save();
    c.translate((i % 4) * 512, Math.floor(i / 4) * 256);
    c.beginPath();
    c.rect(0, 0, 512, 256);
    c.clip();
    c.fillStyle = hex(main);
    c.fillRect(0, 0, 512, 256);
    c.fillStyle = hex(trim);
    c.fillRect(0, 0, 512, 11);
    c.save();
    // Panel cuts and contrast colours are team-specific.
    for (const side of [-1, 1]) {
      c.save();
      c.translate(256, 0);
      c.scale(side, 1);
      c.beginPath();
      c.moveTo(107, 256);
      c.bezierCurveTo(81, 173, 155, 95, 37, 0);
      c.lineTo(169, 0);
      c.lineTo(214, 256);
      c.closePath();
      c.fill();
      c.lineWidth = 2;
      c.strokeStyle = "rgba(250,252,255,.65)";
      c.stroke();
      c.restore();
    }
    if (i % 4 === 1) {
      for (let j = 0; j < 5; j++) {
        c.beginPath();
        c.moveTo(123 + j * 17, 0);
        c.lineTo(218 + j * 9, 74);
        c.lineTo(132 + j * 17, 0);
        c.fill();
      }
    } else if (i % 4 === 2) {
      c.fillRect(0, 24, 512, 26);
      c.fillRect(0, 54, 512, 5);
    } else if (i % 4 === 3) {
      c.globalAlpha = 0.17;
      for (let y = 14; y < 236; y += 17)
        for (let x = 151; x < 386; x += 15) {
          c.beginPath();
          c.arc(x + Math.sin(y) * 5, y, 2 + y * 0.008, 0, 2 * Math.PI);
          c.fill();
        }
    }
    c.restore();
    c.fillRect(0, 236, 512, 20);
    c.save();
    if (i % 4 === 1) c.transform(1, -0.17, 0, 1, 0, 46);
    if (i % 4 === 2) c.transform(1, 0.12, 0, 1, 0, -30);
    c.fillRect(0, 148, 512, 9 + (i % 3) * 6);
    c.fillRect(0, 141, 512, 3);
    if (i % 4 === 3) {
      c.fillRect(0, 8, 512, 51);
      c.fillRect(0, 60, 512, 2);
    }
    c.restore();
    const grad = c.createLinearGradient(161, 0, 351, 0);
    grad.addColorStop(0, "rgba(0,0,18,.28)");
    grad.addColorStop(0.5, "rgba(3,3,3,0)");
    grad.addColorStop(1, "rgba(0,0,18,.28)");
    c.fillStyle = grad;
    c.fillRect(0, 0, 512, 256);
    const contrast = (value) =>
      (value >> 16) * 0.3 + ((value >> 8) & 255) * 0.59 + (value & 255) * 0.11 >
      143
        ? "#111423"
        : "#fffdf7";
    c.fillStyle = contrast(main);
    c.textAlign = "center";
    c.font = "italic 900 38px Arial";
    c.save();
    c.translate(256, 112);
    c.scale(153 / c.measureText(name).width, 1);
    c.fillText(name, 0, 0);
    c.restore();
    c.font = "bold 10px Arial";
    c.fillText("R A C I N G", 256, 125);
    // The front zipper falls on the atlas seam. Duplicate each half
    // across the padded border so the wordmark reads across the chest.
    for (const centre of [6, 506]) {
      c.save();
      c.translate(centre, 0);
      c.font = "italic 900 29px Arial";
      c.fillText(name, 0, 107, 124);
      c.font = "bold 10px Arial";
      c.fillText("C Y C L I S M E", 0, 121, 80);
      c.fillRect(-58, 70, 25, 4);
      c.fillRect(33, 70, 25, 4);
      c.fillStyle = "rgba(9,15,30,.43)";
      c.fillRect(-1.5, 11, 3, 226);
      c.fillStyle = "rgba(255,255,255,.36)";
      c.fillRect(1.5, 11, 1.5, 226);
      c.fillRect(-3, 22, 6, 11);
      c.restore();
    }
    insignia(c, i, c.fillStyle, hex(trim), contrast(trim));
    const pocket = c.createLinearGradient(0, 163, 0, 241);
    pocket.addColorStop(0, "#050d2600");
    pocket.addColorStop(0.07, "#05102666");
    pocket.addColorStop(0.13, "#ffffff24");
    pocket.addColorStop(1, "#080c292e");
    c.fillStyle = pocket;
    c.fillRect(147, 163, 218, 78);
    c.fillStyle = "rgba(0,0,0,.16)";
    c.fillRect(150, 168, 212, 3);
    for (const x of [221, 291]) c.fillRect(x, 168, 2, 70);
    c.fillStyle = "rgba(255,255,255,.2)";
    c.fillRect(150, 171, 212, 2);
    c.drawImage(knit, 0, 0);
    c.restore();
  });
  materials.jersey = atlas(
    g.jersey,
    new T.MeshStandardMaterial({ roughness: 0.8, side: T.DoubleSide }),
    canvas,
    4,
    6,
  );
  if (!low) {
    materials.jersey.normalMap = relief;
    materials.jersey.normalScale.set(0.85, 0.85);
  }
  const label = document.createElement("canvas");
  label.width = 2048;
  label.height = 11 * 88;
  const ctx = label.getContext("2d");
  ctx.textAlign = "center";
  ctx.font = "900 72px Arial";
  for (let id = 0; id < 176; id++) {
    let x = (id % 16) * 128,
      y = Math.floor(id / 16) * 88;
    ctx.fillStyle = "#faf8ee";
    ctx.fillRect(x, y, 128, 88);
    ctx.fillStyle = "#cd301b";
    ctx.fillRect(x, y, 128, 13);
    ctx.save();
    ctx.fillStyle = "white";
    ctx.font = "900 10px Arial";
    ctx.fillText("PYRÉNÉES", x + 64, y + 11);
    ctx.restore();
    ctx.fillStyle = "#333746";
    for (const dx of [7, 121])
      for (const dy of [6, 81]) {
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x + dx - 1.5, y + dy - 1.5, 3, 1.5);
        ctx.restore();
      }
    const paper = ctx.createLinearGradient(x, y, x + 65, y + 32);
    paper.addColorStop(0, "#20202938");
    paper.addColorStop(0.39, "#00000000");
    paper.addColorStop(0.47, "#21243a22");
    paper.addColorStop(0.6, "#00000000");
    ctx.fillStyle = paper;
    ctx.fillRect(x, y, 128, 88);
    ctx.fillStyle = "#101421";
    ctx.fillText(String(bib(id)), x + 64, y + 78, 114);
  }
  // Follow the back of the actual jersey, including its taper.
  for (const side of [1, -1]) {
    const geometry = new T.PlaneGeometry(1, 1, low ? 5 : 8, low ? 3 : 6);
    const a = geometry.attributes.position;
    for (let j = 0; j < a.count; j++) {
      let y = 0.101 + a.getY(j) * 0.095 + side * a.getX(j) * 0.008;
      const angle = side * 0.475 + a.getX(j) * 0.81;
      const k = rows.findIndex(([v]) => v >= y),
        p = rows[k - 1],
        q = rows[k],
        t = (y - p[0]) / (q[0] - p[0]);
      const w = p[1] + t * (q[1] - p[1]),
        d = p[2] + t * (q[2] - p[2]);
      // A small ridge between the pins keeps the race paper off the
      // pocket and adds a changing highlight as the rider rocks.
      const lift =
        0.0045 *
        Math.cos(a.getX(j) * Math.PI) *
        (0.6 + 0.4 * Math.sin(12 * a.getX(j) + 5 * a.getY(j)));
      a.setXYZ(
        j,
        (w + 0.006 + lift) * Math.sin(angle),
        y,
        (d + 0.007 + lift) * Math.cos(angle) + 0.027 * Math.sin(y * 6),
      );
    }
    geometry.computeVertexNormals();
    const key = side === 1 ? "number" : "numberLeft";
    g[key] = geometry;
    materials[key] = atlas(
      geometry,
      new T.MeshLambertMaterial(),
      label,
      16,
      11,
    );
  }
  materials.numberLeft.map = materials.number.map;
}
export async function assets(renderer, g, road, low) {
  const loader = new KTX2Loader()
    .setTranscoderPath("basis/")
    .setWorkerLimit(2)
    .detectSupport(renderer);
  // Begin the transcoder download concurrently with the textures. Per-file
  // fallbacks below handle a missing or unsupported transcoder.
  loader.init().catch(() => {});
  const load = async (n) => {
    try {
      return await loader.loadAsync(n + ".ktx2");
    } catch (e) {
      console.warn(e);
      return new T.TextureLoader().loadAsync(
        n + (n === "asphalt_02" ? ".jpg" : ".png"),
      );
    }
  };
  const maps = Promise.all([
    load("forest"),
    load("branches").catch(() => null),
    load("crowd"),
    load("supporters"),
    load("hamlet"),
    load("asphalt_02"),
    load("meadow"),
    load("railfans").catch(() => null),
    loadPavement(),
  ]);
  jersey(g, low);
  branding(g);
  routeSigns(g);
  const [forest, branches, crowd, supporters, wall, asphalt, meadow, railfans] =
    await maps;
  loader.dispose();
  for (let t of [
    forest,
    branches,
    crowd,
    supporters,
    wall,
    asphalt,
    meadow,
    railfans,
  ]) {
    if (!t) continue;
    if (t.isCompressedTexture) {
      t.repeat.y = -1;
      t.offset.y = 1;
    }
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
  }
  asphalt.wrapS = asphalt.wrapT = T.RepeatWrapping;
  road.map = asphalt;
  materials.meadow = meadowMaterial(meadow, low);
  let mat = new T.MeshBasicMaterial({
    map: forest,
    alphaTest: 0.33,
    side: T.DoubleSide,
    vertexColors: true,
  });
  if (branches) {
    branches.anisotropy = low ? 1 : 4;
    const foliage = crownMaterial(branches, low);
    for (let i = 0; i < 4; i++) {
      g["crown" + i] = crown(i, low);
      materials["crown" + i] = foliage;
    }
  }
  const edges = treeEdges;
  for (let i = 0; i < 4; i++) {
    plane(g, "leaf" + i, mat, edges[i] + 0.009, edges[i + 1] - 0.009);
    g["leaf" + i].setAttribute(
      "color",
      new T.Float32BufferAttribute(
        [0.98, 1, 0.98, 1, 1, 0.98, 0.32, 0.39, 0.45, 0.34, 0.4, 0.46],
        3,
      ),
    );
  }
  plane(
    g,
    "fans",
    new T.MeshBasicMaterial({
      map: crowd,
      alphaTest: 0.35,
      side: T.DoubleSide,
    }),
  );
  materials.supporters = materials.fans.clone();
  materials.supporters.map = supporters;
  materials.railfans = railfans && materials.fans.clone();
  if (railfans) materials.railfans.map = railfans;
  materials.wall = new T.MeshLambertMaterial({
    map: wall,
    side: T.DoubleSide,
    vertexColors: true,
  });
  materials.slate = slates();
  materials.paving = pavingMaterial(asphalt);
}

export function branding(g) {
  const strip = document.createElement("canvas");
  strip.width = 1024;
  strip.height = 256;
  const c = strip.getContext("2d");
  c.fillStyle = "white";
  c.fillRect(0, 0, 1024, 256);
  c.fillStyle = "#15192b";
  c.font = "italic 900 117px Arial";
  c.textAlign = "center";
  c.fillText("BREAKAWAY", 512, 172);
  c.fillRect(0, 0, 1024, 12);
  c.fillRect(0, 244, 1024, 12);
  const tex = new T.CanvasTexture(strip);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  plane(g, "banner", new T.MeshLambertMaterial({ map: tex }));
  const board = document.createElement("canvas");
  board.width = 1024;
  board.height = 768;
  const ink = board.getContext("2d");
  [
    ["#ffd108", "#15192b", "BREAKAWAY"],
    ["#00616b", "#ffffff", "PYRÉNÉES"],
    ["#fffaf1", "#da1a34", "VÉLOCE"],
  ].forEach(([bg, fg, word], i) => {
    ink.fillStyle = bg;
    ink.fillRect(0, 0, 1024, 256);
    ink.fillStyle = fg;
    ink.textAlign = "center";
    ink.font = "italic 900 132px Arial";
    ink.fillText(word, 512, 177, 890);
    ink.fillStyle = "#232633";
    ink.fillRect(0, 0, 1024, 9);
    ink.fillRect(0, 247, 1024, 9);
    ink.fillRect(0, 0, 6, 256);
    // Vinyl tension creases, a hem, and paired eyelets along the rail.
    const falloff = ink.createLinearGradient(0, 0, 0, 256);
    for (const [t, a] of [
      [0, 0.3],
      [0.06, 0.12],
      [0.22, 0],
      [0.68, 0.04],
      [1, 0.42],
    ])
      falloff.addColorStop(t, "rgba(10,13,27," + a + ")");
    ink.fillStyle = falloff;
    ink.fillRect(0, 0, 1024, 256);
    for (const x of [17, 256, 512, 768, 1007])
      for (const y of [18, 238]) {
        ink.save();
        ink.translate(x, y);
        ink.scale(1, y === 18 ? 1 : -1);
        for (const sign of [-1, 1]) {
          const reach = sign * 68;
          const crease = ink.createLinearGradient(0, 0, reach, 78);
          crease.addColorStop(0, "#11152945");
          crease.addColorStop(1, "#11152900");
          ink.beginPath();
          ink.moveTo(0, 0);
          ink.quadraticCurveTo(reach * 0.15, 39, reach, 78);
          ink.quadraticCurveTo(reach * 0.32, 33, 0, 0);
          ink.fillStyle = crease;
          ink.fill();
          ink.strokeStyle = "#ffffff24";
          ink.lineWidth = 1.5;
          ink.stroke();
        }
        for (const [radius, tint] of [
          [6, "#4b4b50"],
          [5, "#c5c9cc"],
          [3.5, "#1c1c27"],
        ]) {
          ink.beginPath();
          ink.arc(0, 0, radius, 0, 2 * Math.PI);
          ink.fillStyle = tint;
          ink.fill();
        }
        ink.fillStyle = "#242433";
        ink.fillRect(-1.8, -18, 3.6, 19);
        ink.restore();
      }
    ink.translate(0, 256);
  });
  const print = new T.CanvasTexture(board);
  print.colorSpace = T.SRGBColorSpace;
  print.anisotropy = 4;
  materials.sponsor = new T.MeshLambertMaterial({
    map: print,
    side: T.DoubleSide,
    vertexColors: true,
  });
  materials.sponsor.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      "#include <map_fragment>\n if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);",
    );
  };
}

// Only the signs in the current stretch are uploaded to the GPU.
function routeSigns(g) {
  for (const [key, title, subtitle] of [
    ["gate15000", "PEYRAGUDES", "1 645 M   /   PYRÉNÉES"],
    ["gate37000", "VAL LOURON-AZET", "1 580 M   /   PYRÉNÉES"],
    ["gate65000", "COL DU PORTET", "ARRIVÉE    /    2 215 M"],
    ["gate64000", "DERNIER KILOMÈTRE", "COL DU PORTET    /    1 KM"],
    ...[5000, 3000, 1000, 500, 300, 200, 100].map((d) => [
      "sign" + d,
      d >= 1000 ? d / 1000 + " KM" : d + " M",
      "SOMMET",
    ]),
  ]) {
    const gate = key.startsWith("gate");
    const c = document.createElement("canvas"),
      ctx = c.getContext("2d");
    c.width = gate ? 1024 : 256;
    c.height = gate ? 160 : 192;
    const w = c.width,
      h = c.height;
    const red = key === "gate64000";
    ctx.fillStyle = red ? "#bd122b" : "#ffcf00";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = red ? "white" : "#101829";
    ctx.font = gate ? "italic 900 80px Arial" : "900 82px Arial";
    ctx.textAlign = "center";
    ctx.fillText(title, w / 2, gate ? 85 : 104, w * 0.84);
    ctx.fillStyle = "#111727";
    ctx.fillRect(0, h * 0.66, w, h * 0.34);
    ctx.fillStyle = "#ffffff";
    ctx.font = gate ? "bold 35px Arial" : "bold 31px Arial";
    ctx.fillText(subtitle, w / 2, h - 14);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    plane(g, key, new T.MeshBasicMaterial({ map: tex }));
  }
}

// Small French cycling milestones, generated as their road chunks load.
export function climbBoard(g, station, summit, altitude, rise) {
  const key = "borne" + station;
  if (g[key]) return key;
  const c = document.createElement("canvas");
  c.width = 192;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fffdf3";
  ctx.fillRect(0, 0, 192, 256);
  ctx.fillStyle = "#ffcb12";
  ctx.fillRect(0, 0, 192, 51);
  ctx.fillStyle = "#162131";
  ctx.textAlign = "center";
  ctx.font = "bold 25px Arial";
  ctx.fillText(
    summit === 15000
      ? "PEYRAGUDES"
      : summit === 37000
        ? "LOURON-AZET"
        : "COL DU PORTET",
    96,
    35,
    177,
  );
  ctx.font = "bold 44px Arial";
  ctx.fillText((summit - station) / 1000 + " km", 96, 98);
  ctx.font = "bold 20px Arial";
  ctx.fillText("PROCHAIN KM", 96, 135);
  ctx.font = "bold 51px Arial";
  ctx.fillText((rise / 10).toFixed(1).replace(".", ",") + " %", 96, 190, 175);
  ctx.fillRect(0, 210, 192, 46);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 26px Arial";
  ctx.fillText("Alt. " + Math.round(altitude) + " m", 96, 242);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  plane(g, key, new T.MeshBasicMaterial({ map }));
  return key;
}
