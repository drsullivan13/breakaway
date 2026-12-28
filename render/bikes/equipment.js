import { wheelRadius } from "../../gearing.js";
import { saddleRise, raceTyre } from "../../bike-fit.js";
import * as T from "three";
import { teamFinish } from "./rival-bike.js";
import { assembleBikeParts, bikeParts } from "./assembly.js";

// A distant wheel has no rotating markings. Weld its triangular
// cross-section around the rim and place a tread vertex at road height.
function bunchWheel(segments) {
  const pos = [], normals = [], indices = [];
  for (let i = 0; i < segments; i++) {
    const phase = i * 2 * Math.PI / segments;
    const y = -Math.cos(phase), z = -Math.sin(phase);
    const next = (i + 1) % segments;
    for (let j = 0; j < 3; j++) {
      const side = j - 1;
      const radius = wheelRadius - (side ? 0.042 : 0);
      pos.push(side * raceTyre, radius * y, radius * z);
      if (side) normals.push(side, 0, 0);
      else normals.push(0, y, z);
      const k = (j + 1) % 3;
      const a = i * 3, b = next * 3;
      indices.push(a + j, b + j, a + k, a + k, b + j, b + k);
    }
  }
  const wheel = new T.BufferGeometry();
  wheel.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  wheel.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  // Match the tube attributes for the shared frame assembly.
  wheel.setAttribute("uv", new T.BufferAttribute(new Float32Array(segments * 6), 2));
  wheel.setIndex(indices);
  return wheel;
}

// One indexed mesh per assembly, shared by every bike in the field.
export function equipment(geo, materials, low) {
  const team = 0xffffff;
  const graphite = 0x20242b,
    alloy = 0x888e94,
    rubber = 0x141316;
  const metal = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 39,
    specular: 0x4e535c,
  });
  const batch = bikeParts(low ? 4 : 6);
  const { parts, frontParts, paint, tube } = batch;
  function finish(key, finishMaterial, pieces = parts) {
    geo[key] = assembleBikeParts(pieces, finishMaterial ? team : null);
    materials[key] = finishMaterial ? teamFinish(finishMaterial) : metal;
  }
  const crank = [0, 0.32, 0.03],
    seat = [0, 0.79, 0.15],
    head = [0, 0.86, -0.39],
    stem = [0, 0.945, -0.533];
  for (const side of [-1, 1]) {
    const rear = [side * 0.062, 0.344, 0.51],
      front = [side * 0.046, 0.344, -0.51];
    tube(rear, seat, 0.009, team, 0.015);
    tube(rear, crank, 0.012, graphite, 0.023);
    batch.rotating = true;
    tube(front, head, 0.011, team, 0.024);
    tube(stem, [side * 0.208, 0.945, -0.533], 0.017, rubber);
    if (!low) {
      const x = side * 0.208;
      const bends = new T.CatmullRomCurve3([
        new T.Vector3(x, 0.945, -0.533),
        new T.Vector3(x, 0.922, -0.603),
        new T.Vector3(x, 0.85, -0.613),
        new T.Vector3(x, 0.795, -0.54),
        new T.Vector3(x, 0.79, -0.435),
      ]);
      paint(new T.TubeGeometry(bends, 7, 0.015, 4), rubber);
      tube([x, 0.911, -0.599], [x, 0.962, -0.62], 0.022, graphite, 0.014, 5);
      tube([x, 0.923, -0.617], [x, 0.825, -0.641], 0.008, alloy, 0.004, 4);
    }
    batch.rotating = false;
  }
  tube(crank, seat, 0.033, team, 0.024);
  tube(seat, [0, 0.93 + saddleRise, 0.19], 0.018, graphite);
  tube(seat, head, 0.02, graphite, 0.026);
  batch.rotating = true;
  tube(head, stem, 0.018, graphite);
  batch.rotating = false;
  finish("raceFork", metal, frontParts);
  // The bottle is instanced separately so it can leave the cage.
  paint(
    new T.SphereGeometry(1, 8, 4)
      .scale(0.085, 0.026, 0.14)
      .translate(0, 0.947 + saddleRise, 0.16),
    rubber,
  );
  if (!low) {
    // Cassette, chain, front chainring and derailleur.
    tube([0.053, 0.344, 0.51], [0.075, 0.344, 0.51], 0.063, alloy, 0.029, 14);
    tube([0.063, 0.32, 0.03], [0.078, 0.32, 0.03], 0.097, graphite, 0.097, 20);
    tube([0.072, 0.416, 0.03], [0.064, 0.399, 0.51], 0.004, alloy);
    tube([0.072, 0.224, 0.03], [0.064, 0.234, 0.5], 0.004, alloy);
    tube([0.064, 0.234, 0.5], [0.064, 0.344, 0.51], 0.014, graphite);
  }
  tube(crank, head, 0.039, team, 0.029);
  tube([0, 0.666, -0.176], [0, 0.674, -0.182], 0.018, team);
  finish("frameset", metal);
  // Both wheels share the frame transform at distance. Keep the stays
  // and fork on either side of the tyres as the close model recedes.
  const rim = bunchWheel(low ? 10 : 12);
  for (const z of [-0.51, 0.51]) {
    paint(rim.clone().translate(0, wheelRadius, z), rubber);
    const half = z < 0 ? 0.046 : 0.062;
    tube([-half, wheelRadius, z], [half, wheelRadius, z], 0.017, alloy, 0.017, 3);
  }
  for (const side of [-1, 1]) {
    const rear = [side * 0.062, wheelRadius, 0.51];
    tube(rear, [side * 0.014, seat[1], seat[2]], 0.01, team, 0.014, 3);
    tube(rear, [side * 0.024, crank[1], crank[2]], 0.012, graphite, 0.017, 3);
    tube([side * 0.046, wheelRadius, -0.51],
      [side * 0.021, head[1], head[2]], 0.011, team, 0.018, 3);
  }
  for (const [a, b, r, paintColor = graphite] of [
    [seat, head, 0.023],
    [seat, crank, 0.025, team],
    [crank, head, 0.031, team],
    [seat, [0, 0.95 + saddleRise, 0.19], 0.02],
    [head, stem, 0.02],
    [[-0.22, 0.95, -0.55], [0.22, 0.95, -0.55], 0.018],
  ])
    tube(a, b, r, paintColor, r, 3);
  finish("bunchFrame", new T.MeshLambertMaterial({ vertexColors: true }));
  // Wheel axis is local X. Rim stripe and spokes rotate together.
  const segments = low ? 16 : 28;
  paint(
    new T.TorusGeometry(wheelRadius - raceTyre, raceTyre, low ? 4 : 6, segments).rotateY(
      Math.PI / 2,
    ),
    rubber,
  );
  const tyreIndices = parts[0].index.count;
  if (!low) {
    // A deep carbon rim has a visible side wall. Taper toward the spoke bed.
    for (const sign of [-1, 1]) {
      tube(
        [sign * 0.008, 0, 0],
        [sign * 0.013, 0, 0],
        0.278,
        0x333743,
        0.316,
        segments,
      );
      // The outside of a tapered rim faces away from the hub.
      const wall = parts.at(-1),
        indices = wall.index.array;
      for (let i = 0; i < indices.length; i += 3) {
        const first = indices[i];
        indices[i] = indices[i + 1];
        indices[i + 1] = first;
      }
      wall.computeVertexNormals();
    }
  }
  tube([-0.05, 0, 0], [0.05, 0, 0], 0.017, alloy);
  finish("raceWheel");
  geo.raceWheel.userData.shadowIndices = tyreIndices;
  geo.distantBall = new T.SphereGeometry(1, low ? 5 : 6, low ? 3 : 4);
}
