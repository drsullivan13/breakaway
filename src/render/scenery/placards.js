import * as T from "three";
import { spectatorZone } from "../../stage/summit.js";

const chants = [
  ["ALLEZ", "17 !", "#f7e4be", "#212932", "#c52525"],
  ["AUPA", "!", "#f7f1e4", "#067751", "#db2829"],
  ["VIVE LE", "VÉLO", "#fad440", "#152645", "#152645"],
  ["VAMOS", "♥", "#ddc392", "#a22b23", "#b7201c"],
  ["ALLEZ", "VÉLOCE", "#fffbeb", "#17479b", "#d62826"],
  ["LÂCHE", "RIEN !", "#d7b682", "#202021", "#202021"],
];
export const placards = { value: null };
export const passing = { value: 0 };
export const animate = { value: 1 };

export function makeSigns() {
  if (placards.value) return;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192 * 3;
  const pen = canvas.getContext("2d");
  let seed = 93;
  const roll = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  chants.forEach(([top, bottom, card, ink, accent], i) => {
    pen.save();
    pen.translate(256 * (i % 2), 192 * Math.floor(i / 2));
    pen.beginPath();
    pen.rect(0, 0, 256, 192);
    pen.clip();
    pen.fillStyle = card;
    pen.fillRect(0, 0, 256, 192);
    for (let j = 0; j < 256; j += 3) {
      pen.fillStyle = "rgba(69,45,17," + roll() * 0.085 + ")";
      pen.fillRect(j, 0, 1, 192);
    }
    pen.lineWidth = 4;
    pen.strokeStyle = ink;
    pen.strokeRect(10, 10, 236, 172);
    for (const [j, line] of [top, bottom].entries()) {
      const advance = Math.min(63, 210 / line.length);
      pen.textAlign = "center";
      pen.fillStyle = j === 0 ? ink : accent;
      pen.font = "italic 900 " + (j ? 83 : 74) + "px Arial";
      for (const [k, letter] of [...line].entries()) {
        pen.save();
        pen.translate(
          128 + advance * (k - (line.length - 1) / 2),
          78 + j * 78 + roll() * 7,
        );
        pen.rotate((roll() - 0.5) * 0.16);
        pen.fillText(letter, 0, 0, advance * 0.98);
        pen.restore();
      }
    }
    pen.restore();
  });
  placards.value = new T.CanvasTexture(canvas);
  placards.value.colorSpace = T.SRGBColorSpace;
}

// Bottom of each stick sits among the spectators. Keep the entire board
// outside the fence even when it leans toward the approaching group.
export function addSigns(data, start, end, frame, shoulder) {
  const { pos, uv, wind, colors, indices } = data;
  const point = new T.Vector3();
  for (let s = start; s < end; s += 4) {
    const id = Math.floor(s / 32),
      side = id % 2 ? -1 : 1;
    if (s % 32 !== 20 || !spectatorZone(s) || s < 14480 || id % 4 === 0)
      continue;
    const gap = Math.min(...[15000, 37000, 65000].map((g) => Math.abs(s - g)));
    if (gap < 8 || [100, 200, 300, 500].some((d) => Math.abs(d - gap) < 6))
      continue;
    const matrix = frame(s);
    const tile = (id * 5 + Math.floor(id / 5)) % chants.length;
    const h = 2.31 + 0.14 * Math.sin(id * 37);
    const cant = 0.15 * Math.sin(id * 11);
    const x = side * (shoulder(s) + 0.81);
    for (const board of [false, true]) {
      const offset = pos.length / 3;
      for (let i = 0; i < 4; i++) {
        const u = i % 2,
          v = Math.floor(i / 2);
        const a = (u - 0.5) * (board ? 1.08 : 0.043);
        const b = board ? (v - 0.5) * 0.65 : -1.19 + v * 0.93;
        const dx = a * Math.cos(cant) - b * Math.sin(cant);
        point
          .set(
            x + 0.84 * dx,
            h + b * Math.cos(cant) + a * Math.sin(cant),
            side * 0.54 * dx + (board ? 0.025 : 0),
          )
          .applyMatrix4(matrix);
        pos.push(...point.toArray());
        colors.push(...(board ? [0.93, 0.91, 0.86] : [0.26, 0.15, 0.07]));
        wind.push(board ? 2 : 3, s, 0, 0);
        uv.push(
          ((tile % 2) + 0.017 + 0.966 * u) / 2,
          (2 - Math.floor(tile / 2) + 0.018 + 0.964 * v) / 3,
        );
      }
      indices.push(
        offset,
        offset + 1,
        offset + 2,
        offset + 2,
        offset + 1,
        offset + 3,
      );
    }
  }
}
