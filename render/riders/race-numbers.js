import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bib } from "../../teams.js";

const columns = 16,
  rows = 11;
const width = 128,
  height = 88;

// The pins, folds and header are identical on every race number.
function paperTile() {
  const tile = document.createElement("canvas");
  tile.width = width;
  tile.height = height;
  const ctx = tile.getContext("2d");
  ctx.fillStyle = "#faf8ee";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#cd301b";
  ctx.fillRect(0, 0, width, 13);
  ctx.textAlign = "center";
  ctx.fillStyle = "white";
  ctx.font = "900 10px Arial";
  ctx.fillText("PYRÉNÉES", 64, 11);
  for (const x of [7, 121])
    for (const y of [6, 81]) {
      ctx.fillStyle = "#333746";
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x - 1.5, y - 1.5, 3, 1.5);
    }
  const paper = ctx.createLinearGradient(0, 0, 65, 32);
  paper.addColorStop(0, "#20202938");
  paper.addColorStop(0.39, "#00000000");
  paper.addColorStop(0.47, "#21243a22");
  paper.addColorStop(0.6, "#00000000");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);
  return tile;
}

function numberSheet() {
  const sheet = document.createElement("canvas");
  sheet.width = columns * width;
  sheet.height = rows * height;
  const ctx = sheet.getContext("2d");
  ctx.fillStyle = ctx.createPattern(paperTile(), "repeat");
  ctx.fillRect(0, 0, sheet.width, sheet.height);
  ctx.fillStyle = "#101421";
  ctx.textAlign = "center";
  ctx.font = "900 72px Arial";
  for (let id = 0; id < columns * rows; id++) {
    const x = (id % columns) * width,
      y = Math.floor(id / columns) * height;
    ctx.fillText(String(bib(id)), x + 64, y + 78, 114);
  }
  return sheet;
}

export function raceNumbers(g, materials, low, profile, atlas) {
  // Follow the back of the actual jersey, including its taper.
  const papers = [-1, 1].map((side) => {
    const geometry = new T.PlaneGeometry(1, 1, low ? 5 : 8, low ? 3 : 6);
    const a = geometry.attributes.position;
    for (let j = 0; j < a.count; j++) {
      const y = 0.101 + a.getY(j) * 0.095 + side * a.getX(j) * 0.008;
      const angle = side * 0.475 + a.getX(j) * 0.81;
      const k = profile.findIndex(([v]) => v >= y),
        p = profile[k - 1],
        q = profile[k],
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
    return geometry;
  });
  // Both sides share a jersey transform, rider ID and material.
  g.number = mergeGeometries(papers);
  materials.number = atlas(
    g.number,
    new T.MeshLambertMaterial(),
    numberSheet(),
    columns,
    rows,
  );
}
