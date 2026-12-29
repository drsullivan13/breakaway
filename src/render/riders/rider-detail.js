// Rank visible rivals using distance to the camera and proximity to the
// centre of the picture. A small bias keeps two abreast from swapping
// models on every pedal stroke. Never modify the race's simulation order.
export function detailSelection(capacity, range) {
  const rank = new Float32Array(capacity),
    riders = new Int16Array(capacity);
  const chosen = new Uint8Array(176);
  return function select(
    visible,
    player,
    helper,
    shoulder,
    aspect,
    sense = 1,
    view,
  ) {
    rank.fill(Infinity);
    riders.fill(-1);
    for (let i = 0; i < visible.length; i++) {
      const q = visible[i];
      if (q === player) continue;
      const held = chosen[q.id],
        gap = sense * (view ? view.gaps[q.id] : q.s - player.s);
      if (q !== helper && gap >= range + held * 0.65) continue;
      const side = q.x - player.x - shoulder * 0.45;
      const score =
        q === helper
          ? -Infinity
          : gap +
            (view ? view.body[q.id] : side * side * (aspect < 1 ? 1.3 : 0.56)) -
            held * 0.85;
      let j = capacity - 1;
      if (score >= rank[j]) continue;
      while (j > 0 && score < rank[j - 1]) {
        rank[j] = rank[j - 1];
        riders[j] = riders[j - 1];
        j--;
      }
      rank[j] = score;
      riders[j] = q.id;
    }
    chosen.fill(0);
    chosen[player.id] = 1;
    for (let i = 0; i < capacity && riders[i] >= 0; i++) chosen[riders[i]] = 1;
    return chosen;
  };
}

// Project a torso and a bicycle separately. A close pass can leave a
// shoulder at the edge while the entire drivetrain is below the picture.
// Scores share the selection code's distance units. Retain a small margin
// for sway and bicycle lean. All buffers are reused across frames.
export function riderProjection() {
  const body = new Float32Array(176),
    bike = new Float32Array(176);
  function penalty(x, y, w, rx, ry) {
    if (w <= 0) return Infinity;
    const ax = Math.abs(x),
      ay = Math.abs(y);
    if (ax >= w + rx || ay >= w + ry) return Infinity;
    const clipX = Math.max(0, (ax + rx - w) / (2 * rx));
    const clipY = Math.max(0, (ay + ry - w) / (2 * ry));
    return 1.35 * (ax / w) ** 2 + 6 * (clipX + clipY);
  }
  function project(id, center, projectionView, projection) {
    const e = projectionView.elements,
      p = projection.elements;
    const x = e[0] * center.x + e[4] * center.y + e[8] * center.z + e[12];
    const y = e[1] * center.x + e[5] * center.y + e[9] * center.z + e[13];
    const w = e[3] * center.x + e[7] * center.y + e[11] * center.z + e[15];
    // The supplied bounding centre is 80 cm above the road.
    body[id] = penalty(
      x + 0.34 * e[4],
      y + 0.34 * e[5],
      w + 0.34 * e[7],
      0.32 * p[0],
      0.54 * p[5],
    );
    bike[id] = penalty(
      x - 0.32 * e[4],
      y - 0.32 * e[5],
      w - 0.32 * e[7],
      0.21 * p[0],
      0.49 * p[5],
    );
  }
  return { body, bike, project, gaps: new Float64Array(176) };
}

// A wheel can drift across a distance threshold repeatedly while drafting.
// Keep each upgrade until a slightly wider gap opens. Index by bib so
// changes in race order cannot transfer a model to the next rider.
export const roadModel = 1, backNumber = 2, rearFace = 4;
export function riderFeatures(low) {
  const previous = new Uint8Array(176);
  const range = low ? 5 : 23;
  return function select(id, distance, detailed, rear) {
    const held = previous[id];
    let features = 0;
    if (detailed || distance <= range + (held & roadModel ? 0.65 : 0))
      features |= roadModel;
    if (distance < 15 + (held & backNumber ? 1 : 0)) features |= backNumber;
    if (rear && distance < 10 + (held & rearFace ? 0.75 : 0)) features |= rearFace;
    previous[id] = features;
    return features;
  };
}
