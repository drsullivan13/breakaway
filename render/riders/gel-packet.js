import * as T from "three";

// A foil pouch with heat-sealed edges and a narrow tear tab. The profile
// is one indexed surface shared by all of the player's packets.
export function gelPacket(geo, materials) {
  const rings = [
    [-0.054, 0.021, 0.0006, 0x34323d],
    [-0.05, 0.021, 0.001, 0xffffff],
    [-0.045, 0.021, 0.004, 0xf04316],
    [-0.023, 0.021, 0.006, 0xe13709],
    [-0.019, 0.021, 0.006, 0xffefc7],
    [-0.012, 0.021, 0.006, 0xfff6e9],
    [-0.01, 0.021, 0.006, 0x222532],
    [0.013, 0.021, 0.0055, 0x151b27],
    [0.015, 0.021, 0.005, 0xfefdde],
    [0.02, 0.021, 0.0048, 0xffcc16],
    [0.034, 0.021, 0.0035, 0xff4f12],
    [0.039, 0.021, 0.0012, 0xff4216],
    [0.042, 0.012, 0.001, 0xffffff],
    [0.045, 0.012, 0.001, 0x323441],
    [0.047, 0.014, 0.0008, 0xf9450d],
    [0.054, 0.014, 0.0006, 0xff672a],
  ];
  const pos = [],
    colors = [],
    index = [];
  const edge = [
    [-1, 0],
    [-0.85, -0.65],
    [0, -1],
    [0.85, -0.65],
    [1, 0],
    [0.85, 0.65],
    [0, 1],
    [-0.85, 0.65],
  ];
  for (const [y, w, d, paint] of rings) {
    const c = new T.Color(paint);
    for (const [i, [x, z]] of edge.entries()) {
      const j = pos.length / 3,
        k = i === 7 ? j - 7 : j + 1;
      pos.push(w * x, y, d * z + 0.00085 * Math.sin(135 * y + x * 3));
      colors.push(c.r, c.g, c.b);
      if (j >= 8) index.push(j - 8, j, k - 8, k - 8, j, k);
    }
  }
  const g = (geo.gelPacket = new T.BufferGeometry());
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  materials.gelPacket = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 47,
    specular: 0x535059,
  });
}

const turn = new T.Euler(),
  frame = new T.Quaternion(),
  orient = new T.Quaternion(),
  local = new T.Quaternion();
const point = new T.Vector3();
const angles = [0.55, 0.854, 1.157];
const height = [0.036, 0.044, 0.039];

// Nutrition takes effect immediately. Keep a queued packet visible until
// the glove actually reaches it. Empty wrappers are pushed below the rim.
export function packedGels(player, gels, shape, body) {
  const n = gels + Number(player.nextFeed?.drink === false);
  for (let slot = 0; slot < n; slot++) gelAnchor(body, slot, 0, shape);
}
export function gelAnchor(body, slot, pull, shape) {
  const a = angles[slot];
  frame.setFromEuler(turn.set(body.pitch, body.twist, body.roll, "ZXY"));
  const length = height[slot] + pull * (0.108 - height[slot]);
  point
    .set(
      0.161 * Math.sin(a),
      0.17 * body.torso + length * 0.5 - 0.004,
      0.131 * Math.cos(a) + 0.023,
    )
    .applyQuaternion(frame);
  point.x += body.sway;
  point.y += 1.063 + body.lift;
  point.z += 0.166 - body.shift;
  orient
    .copy(frame)
    .multiply(local.setFromEuler(turn.set(0.08, a, -0.06 * (slot - 1), "XYZ")));
  if (shape) showGel(shape, point, 0, 0, length / 0.108);
  return point;
}
export function showGel(shape, center, travel, empty, visible) {
  orient.slerp(local.setFromEuler(turn.set(1.42, 0, 0, "XYZ")), travel);
  turn.setFromQuaternion(orient, "XYZ");
  shape(
    "gelPacket",
    0xffffff,
    center.x,
    center.y,
    center.z,
    1,
    visible * (1 - 0.36 * empty),
    1 - 0.77 * empty,
    turn.x,
    turn.y,
    turn.z,
  );
}
export function gelLength(slot, travel) {
  return travel + ((1 - travel) * height[slot]) / 0.108;
}
