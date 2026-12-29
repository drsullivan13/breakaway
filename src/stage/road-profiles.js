// Six lines either side of the centre. Each lane uses the same road survey
// but has its own corner radius and braking approach.
export const tracks = 6,
  spacing = 2.68 / tracks;

export function windSpeed(height) {
  return 5 * (0.55 + 0.45 * Math.max(0, Math.min(1, (height - 600) / 1300)));
}

function brakeApproach(profile, allowance, distances) {
  for (let i = profile.length - 2; i >= 0; i--)
    profile[i] = Math.min(
      profile[i],
      Math.sqrt(profile[i + 1] ** 2 + allowance * Math.min(1, (distances[i + 1] - distances[i]) / 5)),
    );
}

// Both the braking sweep and the descent line use integer headings
// within 48 m of each station. Keep just that moving window, including
// both ends, in double precision until the final profiles are written.
function turnProfiles(curve, descentLines, direction, angle) {
  const size = 128; // Power of two covering the 97 m window.
  const metres = new Int32Array(size).fill(-size);
  const yaw = new Float64Array(size);
  function heading(s) {
    const slot = s & (size - 1);
    if (metres[slot] !== s) {
      metres[slot] = s;
      yaw[slot] = direction(s);
    }
    return yaw[slot];
  }
  // Positive heading changes turn left. Integrate over 24 m to reject
  // survey noise and look one bend ahead and behind for entry and exit.
  function arc(s) {
    const turn = angle(heading(s + 12) - heading(s - 12));
    return Math.max(-1.25, Math.min(1.25, turn));
  }
  for (let i = 0; i < curve.length; i++) {
    const s = i * 5;
    const sweep = Math.abs(angle(heading(s + 7) - heading(s - 7)));
    curve[i] = Math.sqrt(65 / Math.max(0.055, sweep));
    const line = 0.75 * (arc(s - 36) + arc(s + 36)) - 1.1 * arc(s);
    descentLines[i] = Math.max(-1, Math.min(1, line));
  }
}

export function roadProfiles({
  length,
  at,
  direction,
  angle,
  grade,
  roundabout,
  bendSpeedSquared,
}) {
  const count = length / 5 + 1;
  const roadDistances = new Float64Array(count);
  const pitches = new Float32Array(count),
    bends = new Float32Array(count),
    windHead = new Float32Array(count),
    windSide = new Float32Array(count),
    curve = new Float32Array(count),
    tightTurn = new Uint8Array(count);
  const descentLines = new Float32Array(count);
  turnProfiles(curve, descentLines, direction, angle);

  // Keep three neighbouring samples in double precision. The first and
  // last samples repeat at the ends of the stage.
  function read(point, s) {
    point.x = at(s, 0);
    point.z = at(s, 1);
    point.height = at(s);
    point.yaw = direction(s);
    point.island = roundabout(s);
  }
  let behind = {},
    here = {},
    ahead = {};
  read(here, 0);
  Object.assign(behind, here);
  for (let i = 0; i < count; i++) {
    const s = i * 5;
    if (s < length) read(ahead, s + 5);
    else Object.assign(ahead, here);
    // Route stations pin official summit distances. Measure the actual
    // 3D centreline once for tyre travel, braking and distance readouts.
    if (i) roadDistances[i] = roadDistances[i - 1] + Math.hypot(
      here.x - behind.x, here.z - behind.z, here.height - behind.height,
    );
    const run = Math.hypot(ahead.x - behind.x, ahead.z - behind.z);
    const turn = angle(ahead.yaw - behind.yaw);
    const distance = Math.max(1, run);
    pitches[i] = (ahead.height - behind.height) / distance;
    bends[i] = turn / distance;

    // Project the world wind onto the same heading used for curvature.
    const speed = windSpeed(here.height);
    windHead[i] = Math.sin(here.yaw) * speed;
    windSide[i] = Math.cos(here.yaw) * speed;

    // A wide sweep can cancel opposite bends at the roundabout.
    // Apply this local radius to each neighbouring roundabout sample.
    if (behind.island || here.island || ahead.island) {
      const limit = Math.sqrt(4 / Math.max(0.01, Math.abs(turn) / run));
      if (behind.island) curve[i - 1] = Math.min(curve[i - 1], limit);
      if (here.island) curve[i] = Math.min(curve[i], limit);
      if (ahead.island) curve[i + 1] = Math.min(curve[i + 1], limit);
    }
    const reuse = behind;
    behind = here;
    here = ahead;
    ahead = reuse;
  }

  // Flag tight turns before smoothing their braking approaches.
  for (let i = 0; i < count; i++)
    if (curve[i] < 13) tightTurn.fill(1, Math.max(0, i - 30), i + 6);
  brakeApproach(curve, 33, roadDistances);

  // Check the grade and eligibility once per station. Reuse the base
  // array as the last lane after copying the others.
  const bendProfiles = Array.from({ length: 2 * tracks + 1 }, (_, lane) =>
    lane === 2 * tracks ? curve : curve.slice(),
  );
  for (let i = 0; i < count; i++) {
    const k = bends[i],
      s = i * 5;
    if (Math.abs(k) < 0.017 || grade(s) > -0.018 || roundabout(s)) continue;
    // The most compressed hairpins can have under three metres
    // between stations. Leave at least 3.5 m to settle before the apex.
    const entry = Math.max(0, i - (roadDistances[i] - roadDistances[i - 1] < 3.5 ? 2 : 1));
    for (let lane = 0; lane < bendProfiles.length; lane++) {
      const profile = bendProfiles[lane];
      const safe = Math.sqrt(
        bendSpeedSquared(k, (lane - tracks) * spacing, 4.45),
      );
      for (let j = entry; j <= Math.min(i + 1, count - 1); j++)
        profile[j] = Math.min(profile[j], safe);
    }
  }
  for (const profile of bendProfiles) brakeApproach(profile, 27, roadDistances);
  return {
    roadDistances,
    pitches,
    bends,
    windHead,
    windSide,
    tightTurn,
    bendProfiles,
    descentLines,
  };
}

// One speed for a shared station, otherwise all 13 in lateral order.
// The sentinel lets the last interval use the same lookup as the first.
export function stageProfiles(options) {
  const { bendProfiles, ...profiles } = roadProfiles(options);
  const first = bendProfiles[0], lanes = bendProfiles.length;
  let limitRows = new Uint16Array(first.length + 1);
  let count = 0;
  for (let j = 0; j < first.length; j++) {
    limitRows[j] = count;
    count++;
    for (let i = 1; i < lanes; i++) {
      if (bendProfiles[i][j] === first[j]) continue;
      count += lanes - 1;
      break;
    }
    if (count > 65535 && limitRows.BYTES_PER_ELEMENT === 2)
      limitRows = Uint32Array.from(limitRows);
  }
  limitRows[first.length] = count;
  const limits = new Float32Array(count);
  for (let j = 0; j < first.length; j++) {
    const start = limitRows[j], end = limitRows[j + 1];
    for (let k = start; k < end; k++) limits[k] = bendProfiles[k - start][j];
  }
  return { ...profiles, limits, limitRows };
}
