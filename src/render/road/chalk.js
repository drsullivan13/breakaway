import * as T from "three";

// The paint is sampled on the asphalt itself, so the writing follows the
// banking, tree shadows, wheel tracks and snow and cannot float above a bend.
const messages = [
  "ALLEZ",
  "17",
  "AUPA",
  "VÉLOCE",
  "VAMOS",
  "BRAVO",
  "COURAGE",
  "♥",
];
const marks = new Map();
for (const [summit, start] of [
  [15000, 0],
  [37000, 3],
  [65000, 5],
]) {
  const gaps = [
    12, 28, 46, 74, 112, 130, 162, 206, 238, 294, 348, 388, 458, 508, 594, 694,
    812, 924,
  ];
  gaps.forEach((gap, i) => {
    const row = i === 0 ? 0 : i === 1 ? 1 : (i * 5 + start) % 8;
    const offset =
      row === 1 || row === 7
        ? i % 2 === 1
          ? 1.34
          : -1.1
        : 0.32 * Math.sin(gap);
    const width = row === 1 || row === 7 ? 3.3 : 5.6;
    for (let j = -2; j <= 2; j++)
      marks.set(summit - gap + 2 * j, { row, offset, width, j });
  });
}
export function paintCoordinates(out, s, x) {
  const m = marks.get(s);
  if (!m) out.push(0, 0, 0);
  else
    out.push(
      0.5 + (x - m.offset) / m.width,
      1 - (m.row + 0.5 - m.j * 0.25) / 8,
      Math.abs(m.j) === 2 ? 0 : 1,
    );
}

// Marker strokes in a two by three grid. Each pass has small independent
// variations like a roller applied to an uneven road.
const glyphs = {
  A: "031023 0222",
  B: "0300102111221303 0111",
  C: "20000323",
  E: "20000323 0111",
  G: "200003232212",
  L: "000323",
  O: "100003232010",
  P: "0300202101",
  R: "0300202101 1123",
  S: "200001212303",
  U: "00032320",
  V: "001320",
  M: "0300112023",
  Z: "00200323",
  1: "011013 0323",
  7: "002003",
  "♥": "13010011202113",
};
export const chalk = { value: null };
export function makeChalk() {
  if (chalk.value) return;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const c = canvas.getContext("2d");
  let seed = 1729;
  const random = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  c.lineCap = "round";
  c.lineJoin = "round";
  messages.forEach((word, i) => {
    const ink = [
      "#fffcde",
      "#fbd322",
      "#f7f7e7",
      "#ffe04d",
      "#fff2c4",
      "#ffffff",
      "#fffcea",
      "#fb4051",
    ][i];
    const advance = Math.min(104, 446 / word.length);
    c.save();
    c.translate(256, 64 + 128 * i);
    c.transform(1, 0.035 * ((i % 3) - 1), -0.12, 1, 0, 0);
    [...word].forEach((ch, k) => {
      c.save();
      c.translate((k - (word.length - 1) / 2) * advance, (random() - 0.5) * 7);
      c.rotate((random() - 0.5) * 0.12);
      const paths = glyphs[ch === "É" ? "E" : ch].split(" ");
      for (let pass = 0; pass < 5; pass++) {
        c.lineWidth = pass === 0 ? 12 : 3 + random() * 6;
        c.globalAlpha = pass === 0 ? 0.68 : 0.39;
        c.strokeStyle = ink;
        for (const path of paths) {
          c.beginPath();
          for (let j = 0; j < path.length; j += 2) {
            const x = (+path[j] - 1) * advance * 0.315 + (random() - 0.5) * 6;
            const y = (+path[j + 1] - 1.5) * 22 + (random() - 0.5) * 5;
            c.lineTo(x, y);
          }
          c.stroke();
        }
        if (ch === "É") {
          c.beginPath();
          c.moveTo(-5, -42);
          c.lineTo(6, -53);
          c.stroke();
        }
      }
      c.restore();
    });
    c.restore();
  });
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 16000; i++) {
    c.globalAlpha = 0.24 + random() * 0.65;
    c.fillRect(
      random() * 512,
      random() * 1024,
      random() * 3 + 0.4,
      random() * 1.7 + 0.5,
    );
  }
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 2;
  chalk.value = t;
}
export const paintShader = `
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;
