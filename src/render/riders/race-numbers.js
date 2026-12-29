import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bib } from "../../sim/teams.js";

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

// Fit each paper to the actual pocket triangles, including their sag and
// seams. Only the paper bulges between pins. Both meshes move as one.
export function pinnedNumbers(shell, low) {
  const { position, uv } = shell.attributes;
  const segments = shell.userData.segments;
  const stride = segments + 1;
  const point = new T.Vector3(),
    edge = new T.Vector3();
  const papers = [-1, 1].map((side) => {
    const geometry = new T.PlaneGeometry(1, 1, low ? 5 : 8, low ? 3 : 6);
    const a = geometry.attributes.position;
    for (let j = 0; j < a.count; j++) {
      const x = a.getX(j),
        y = a.getY(j);
      const v = (0.101 + y * 0.095 + side * x * 0.008) / 0.52;
      const angle = side * 0.475 + x * 0.81;
      const col = (0.5 + angle / (2 * Math.PI)) * segments;
      let k = Math.floor(col);
      while (uv.getY(k + stride) < v) k += stride;
      const u = col - Math.floor(col);
      const t = (v - uv.getY(k)) / (uv.getY(k + stride) - uv.getY(k));
      // The shared diagonal runs from lower right to upper left.
      const upper = u + t > 1;
      point
        .fromBufferAttribute(position, upper ? k + stride + 1 : k)
        .multiplyScalar(Math.abs(1 - u - t))
        .addScaledVector(
          edge.fromBufferAttribute(position, k + 1),
          upper ? 1 - t : u,
        )
        .addScaledVector(
          edge.fromBufferAttribute(position, k + stride),
          upper ? 1 - u : t,
        );
      const lift =
        0.003 +
        0.003 * Math.cos(x * Math.PI) * (0.6 + 0.4 * Math.sin(12 * x + 5 * y));
      a.setXYZ(
        j,
        point.x + lift * Math.sin(angle),
        point.y,
        point.z + lift * Math.cos(angle),
      );
    }
    geometry.computeVertexNormals();
    return geometry;
  });
  // Both sides share a jersey transform, rider ID and material.
  return mergeGeometries(papers);
}

export function raceNumbers(g, materials, low, atlas) {
  g.number = pinnedNumbers(g.jersey, low);
  materials.number = atlas(
    g.number,
    new T.MeshLambertMaterial(),
    numberSheet(),
    columns,
    rows,
  );
}
