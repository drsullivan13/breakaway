// Six lines either side of the centre. Each lane uses the same road survey
// but has its own corner radius and braking approach.
export const tracks = 6,
  spacing = 2.68 / tracks;

function brakeApproach(profile, allowance) {
  for (let i = profile.length - 2; i >= 0; i--)
    profile[i] = Math.min(
      profile[i],
      Math.sqrt(profile[i + 1] ** 2 + allowance),
    );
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
  const pitches = new Float32Array(count),
    bends = new Float32Array(count),
    windHead = new Float32Array(count),
    windSide = new Float32Array(count),
    curve = new Float32Array(count),
    tightTurn = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    const s = i * 5;
    const sweep = Math.abs(angle(direction(s + 7) - direction(s - 7)));
    curve[i] = Math.sqrt(65 / Math.max(0.055, sweep));
  }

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
    const run = Math.hypot(ahead.x - behind.x, ahead.z - behind.z);
    const turn = angle(ahead.yaw - behind.yaw);
    const distance = Math.max(1, run);
    pitches[i] = (ahead.height - behind.height) / distance;
    bends[i] = turn / distance;

    // Project the world wind onto the same heading used for curvature.
    const speed =
      5 * (0.55 + 0.45 * Math.max(0, Math.min(1, (here.height - 600) / 1300)));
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
  brakeApproach(curve, 33);

  // Check the grade and eligibility once per station. Reuse the base
  // array as the last lane after copying the others.
  const bendProfiles = Array.from({ length: 2 * tracks + 1 }, (_, lane) =>
    lane === 2 * tracks ? curve : curve.slice(),
  );
  for (let i = 0; i < count; i++) {
    const k = bends[i],
      s = i * 5;
    if (Math.abs(k) < 0.017 || grade(s) > -0.018 || roundabout(s)) continue;
    for (let lane = 0; lane < bendProfiles.length; lane++) {
      const profile = bendProfiles[lane];
      const safe = Math.sqrt(
        bendSpeedSquared(k, (lane - tracks) * spacing, 4.45),
      );
      // Reach corner speed one sample early and hold it through the apex.
      for (let j = Math.max(0, i - 1); j <= Math.min(i + 1, count - 1); j++)
        profile[j] = Math.min(profile[j], safe);
    }
  }
  for (const profile of bendProfiles) brakeApproach(profile, 27);
  return { pitches, bends, windHead, windSide, tightTurn, bendProfiles };
}
