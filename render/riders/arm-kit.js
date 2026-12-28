import * as T from "three";

// Profiles run from the proximal joint to the distal joint, in local metres.
const profiles = {
  sleeve: [
    [-0.26, 0.011],
    [-0.2, 0.045],
    [-0.12, 0.059],
    [0, 0.068],
    [0.19, 0.071],
    [0.32, 0.067],
    [0.55, 0.062],
    [0.82, 0.059],
    [0.93, 0.056],
    [0.97, 0.057],
    [1, 0.056],
    [1, 0.036],
  ],
  cuff: [
    [0, 0.087],
    [1, 0.0825],
  ],
  arm: [
    [0, 0.044],
    [0.2, 0.048],
    [0.58, 0.04],
    [0.92, 0.029],
    [1, 0.026],
  ],
};

export function armKit(geo, materials, low) {
  for (const [key, profile] of Object.entries(profiles)) {
    const rings =
      low && profile.length > 4
        ? profile.filter((_, i) => i % 2 === 0 || i === profile.length - 1)
        : profile;
    const sides = low ? (key === "sleeve" ? 10 : 6) : 12;
    geo[key] = new T.LatheGeometry(
      rings.map(([y, r]) => new T.Vector2(r, y - 0.5)),
      sides,
    );
  }
  // Soften the wrist transition into the glove and the inner elbow.
  const armPos = geo.arm.attributes.position;
  const tones = new Float32Array(armPos.count * 3);
  for (let i = 0; i < armPos.count; i++) {
    const h = armPos.getY(i) + 0.5;
    const value = 0.66 + 0.4 * Math.sin(Math.PI * (0.12 + 0.88 * h));
    tones.fill(value, i * 3, i * 3 + 3);
  }
  geo.arm.setAttribute("color", new T.BufferAttribute(tones, 3));
  materials.arm = new T.MeshLambertMaterial({ vertexColors: true });
}
