import { wheelRadius } from "../../gearing.js";
import { saddleRise, raceTyre } from "../../bike-fit.js";
import * as T from "three";
import { teamFinish } from "./rival-bike.js";
import { assembleBikeParts, bikeParts } from "./assembly.js";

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
  // Distant bicycles use a single instanced frame including fork and bars.
  const rear = [0, 0.344, 0.51],
    front = [0, 0.344, -0.51];
  for (const [a, b, r, paintColor = graphite] of [
    [rear, seat, 0.014, team],
    [rear, crank, 0.014],
    [seat, head, 0.023],
    [seat, crank, 0.025, team],
    [crank, head, 0.031, team],
    [seat, [0, 0.95 + saddleRise, 0.19], 0.02],
    [head, front, 0.019, team],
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
  geo.distantWheel = new T.TorusGeometry(
    low ? 0.317 : 0.316,
    0.028,
    3,
    low ? 9 : 12,
  ).rotateY(Math.PI / 2);
  geo.distantBall = new T.SphereGeometry(1, low ? 5 : 6, low ? 3 : 4);
}
