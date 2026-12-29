// Packed world bounds contain min x, y, z followed by max x, y, z.
export function outsideView(bounds, i, planes) {
  for (let j = 0; j < planes.length; j++) {
    const { normal: n, constant } = planes[j];
    // Furthest corner along the plane normal, plus 25 cm for float error.
    if (
      n.x * bounds[n.x < 0 ? i : i + 3] +
        n.y * bounds[n.y < 0 ? i + 1 : i + 4] +
        n.z * bounds[n.z < 0 ? i + 2 : i + 5] +
        constant <
      -0.25
    )
      return true;
  }
  return false;
}
