import { precipitation } from "./render/precipitation.js";
import { groundCover } from "./render/terrain/ground-cover.js";
import { bendSigns, chevrons } from "./render/road/bend-signs.js";
import { markingAt, pavementVertex, scanOrigin } from "./render/road/road-markings.js";
import { carbonTyre, raceTyre } from "./sim/bike-fit.js";
import { delineatorAt, edgeShift, pavementCentre, pavementShift, urban } from "./stage/road-layout.js";
import { cutMountains } from "./render/terrain/mountain-cut.js";
import { cameraOffset } from "./render/camera/camera-road.js";
import { armKit } from "./render/riders/arm-kit.js";
import { clearMeadow } from "./stage/road-clearance.js";
import { regularGrid, mountainGrid } from "./render/terrain/terrain-grid.js";
import { terrainRange } from "./render/terrain/terrain-range.js";
import { forkYaw, steeringRig } from "./render/bikes/steering.js";
import { frameFinish } from "./render/bikes/frame-finish.js";
import { stageTexture } from "./render/stage-texture.js";
import { kitDepth } from "./render/riders/rider-depth.js";
import { barrier } from "./render/road/barrier.js";
import { gelPacket, packedGels } from "./render/riders/gel-packet.js";
import { gardenTrees, loadGardens, gardenWindow } from "./render/scenery/gardens.js";
import { loadCrests, refineCrests } from "./render/terrain/crests.js";
import { wheelRadius } from "./sim/gearing.js";
import { spokeLayer } from "./render/bikes/wheel-spokes.js";
import { cameraTraffic, chaseRearLimit, chaseClearance, chaseSteering, trackingCamera, riderHeading, chaseHeading, chaseAim } from "./render/camera/tracking-camera.js";
import { sampleRoadPose, alignRoadPose, sectionFrames } from "./sim/road-pose.js";
import { coastFinisher, finishRoad, joinTrack, roadEnd } from "./stage/finish-road.js";
import { bikeSelection } from "./render/bikes/rival-bike.js";
import { resizeSectionInstances, uploadSpan } from "./render/instance-updates.js";
import { setKitIndex, setTrim, setRiderColor } from "./render/riders/rider-color.js";
import { riderLight } from "./render/riders/rider-light.js";
import { audienceMesh, crowdMaterial, railGroup } from "./render/scenery/spectators.js";
import { frontGrid } from "./stage/start-grid.js";
import { groveEdges } from "./render/scenery/treeline.js";
import { sleeveRotation } from "./render/riders/tailoring.js";
import { fabricFinish, limbFinish } from "./render/riders/racewear.js";
import { armSurface } from "./render/riders/rider-arm.js";
import { closeGrass, vergeSeeds } from "./render/road/verge-grass.js";
import { surfaceContact } from "./render/bikes/surface-contact.js";
import { fitWheels, tyreShadow } from "./render/bikes/wheel-contact.js";
import { roadStrip, vergeHeight } from "./stage/verge-height.js";
import { road as stageRoad } from "./race.js";
import {
  routeCells,
  alignFaces,
  blendShader,
  crestDistance,
  offsets,
  middleDistance,
  farDistance,
} from "./render/terrain/mountain-blend.js";
import { skyline } from "./render/terrain/skyline.js";
import { roadSurface, pavementField, pavementNormal } from "./render/road/road-surface.js";
import {
  bankShader,
  scree,
  turfShader,
  edgeNormals,
  clearSlope,
  clearRock,
} from "./render/terrain/hillside.js";
import {
  insertRider,
  riderInRange,
  riderLimit,
  rockSelection,
  rockSource,
  screeLayer,
  shadowRange,
} from "./render/visibility.js";
import { reflections } from "./render/riders/rider-reflection.js";
import { riderShadows } from "./render/riders/rider-shadow.js";
import { passing, animate } from "./render/scenery/placards.js";
import { paintCoordinates, makeChalk } from "./render/road/chalk.js";
import { resort, island } from "./render/scenery/resort.js";
import { streets } from "./render/road/street.js";
import { elbowCue } from "./sim/relay.js";
import { loadSurvey } from "./render/terrain/survey.js";
import { detailSelection, riderProjection, riderFeatures, roadModel, backNumber, rearFace } from "./render/riders/rider-detail.js";
import { bankGround, bankGeometry, rockHeight } from "./render/road/road-bank.js";
import { createValley, valleyShader } from "./render/terrain/valley.js";
import { cutting, cliffMaterial } from "./render/road/cutting.js";
import { balance, brakeHand, grip, gripPitch, topGrip } from "./render/riders/cycling-motion.js";
import { flagClock, courseWind, flags } from "./render/scenery/flags.js";
import { spectatorZone } from "./stage/summit.js";
import { buildVillage, delineator, lampAt, pavement, streetLamp } from "./render/scenery/village.js";
import {
  coarse,
  contour,
  reliefShader,
  cloudField, cloudCover,
  cragMap,
  woodMap,
  pastureMap,
} from "./render/terrain/alpine.js";
import { bunchKit } from "./render/riders/bunch.js";
import { treeAt, terrainHeight, sunVector } from "./render/scenery/woodland.js";
import { canopyWindow, loadCanopy, lightAsphalt } from "./render/terrain/canopy.js";
import { createRidges, ridgeShader } from "./render/terrain/ridge.js";
import { sectionVisibility } from "./render/section-visibility.js";
import { resolutionBudget, roadAhead } from "./render/frame-budget.js";
import { ribbon, skyMaterial } from "./render/pace-materials.js";
import { granite, understory, rails } from "./render/road/roadside.js";
import {
  feedHand,
  feedingGlove,
  passHand,
  passGlance,
  stowPosture,
  cageLean,
  feedPose,
  bendElbow,
  closePass,
} from "./render/riders/rider-motion.js";
import { legSurface, pedalStroke, legBuffer } from "./render/riders/rider-leg.js";
import { raceKit, bibPanel, packShoe } from "./render/riders/rider-kit.js";
import { chainOffset, driveRatio } from "./render/bikes/drivetrain.js";
import { buildBike } from "./render/bikes/player-bike.js";
import { equipment } from "./render/bikes/equipment.js";
import { fogDensity, mistColor, terrainFog } from "./render/terrain/fog.js";
import { terrainMaterial } from "./render/terrain/terrain-material.js";
import { snowTracks } from "./render/road/snow-tracks.js";
import {
  climate,
  contact,
  lens,
  protectRider,
  sceneryMotion,
  spray,
  surfaces,
} from "./render/effects.js";
import { photoStart } from "./render/terrain/panorama.js";
import {
  atlas,
  sleeves,
  climbBoard,
  materials,
  assets,
  teams,
} from "./render/assets.js";
import * as T from "three";
import {
  at,
  courseMetres,
  markings,
  roundabout,
  roadSlope,
  rollBend,
  direction,
  angle,
  clamp,
  places,
  verge,
  section,
  shoulder,
} from "./race.js";
const V = T.Vector3,
  PI = Math.PI,
  black = 0x151827,
  white = 0xf5f5ee,
  yellow = 0xffcf00;
const kits = teams.map((t) => t[1]);
const base = new T.Object3D(),
  // Instance parts only need a composed matrix. Independent transforms avoid
  // Object3D synchronizing an unused Euler every time we orient a rod or fork.
  partPosition = new V(),
  partScale = new V(),
  partRotation = new T.Quaternion(),
  wheelRoll = new T.Quaternion(),
  partEuler = new T.Euler(),
  partMatrix = new T.Matrix4(),
  matrix = new T.Matrix4(),
  color = new T.Color(),
  up = new V(0, 1, 0),
  tmp = new V();
const sceneryPose = new Float64Array(4);
function place(s, x = 0, lean = 0, heading = 0) {
  if (s > 65000) return finishRoad(base, s - 65000, x, lean, heading);
  sampleRoadPose(sceneryPose, 0, s, x);
  alignRoadPose(base, sceneryPose, 0, s, heading, roadSlope(s), lean);
  base.updateMatrix();
}
function roadFrame(s) {
  place(s);
  return base.matrix;
}
const geo = {
  box: new T.BoxGeometry(),
  shadow: new T.PlaneGeometry(2, 2).rotateX(-PI / 2),
};
const paint = new T.MeshLambertMaterial(),
  shade = contact();
// Three allocates the entire instance buffer on first use. Budget a pair
// per visible rider unless a part is shared by several body or bike pieces.
const riderCopies = {
  bunchFrame: 1, // includes both fixed wheels
  number: 1, // both papers share the same jersey transform
  bar: 7, // two cranks, upper arms, handlebar drops and one neck
  ball: 6, // elbows, hands, head and glasses
  distantBall: 5, // saddle area, shoes, head and glasses
  shadow: 5, // body, frame, wheel contacts and supporting foot
  bidon: 4, // cages, drinking and handoff
};
class Batch extends T.Group {
  constructor(kind) {
    super();
    this.riders = kind === "riders";
    this.parts = {};
  }
  reset() {
    for (let m of this.children) {
      m.count = 0;
      if (m.sunCount !== undefined) m.sunCount = 0;
    }
  }
  finish() {
    for (let m of this.children) {
      if (!m.isInstancedMesh) continue;
      if (m.sunCount !== undefined) m.castShadow = m.sunCount > 0;
      if (!m.count) continue;
      if (!this.riders) {
        resizeSectionInstances(m, m.count);
        m.computeBoundingSphere();
        if (m.material === materials.stone || m.material === materials.crown0)
          m.selectRocks = rockSelection(m);
        m.frustumCulled = true;
        // The first draw already uploads the full, finalized section.
        // Later visibility changes enqueue their own ranges in rockSelection.
        continue;
      }
      uploadSpan(m.instanceMatrix, 0, m.count);
    }
  }
  prepareRiderMaterial(material) {
    this.lighting?.attach(material);
    if (!soft) protectRider(material);
  }
  // Scratch transform. Each instance copies it before the next part moves.
  transform() {
    partMatrix.compose(partPosition, partRotation, partScale);
    return matrix.multiplyMatrices(base.matrix, partMatrix);
  }
  addPart(k, c, world = this.transform()) {
    let m = this.parts[k];
    if (!m) {
      const capacity = this.riders
        ? riderLimit * (riderCopies[k] ?? 2)
        : 16;
      m = this.parts[k] = new T.InstancedMesh(
        geo[k],
        materials[k] || (k === "shadow" ? shade : paint),
        capacity,
      );
      if (this.riders && k !== "shadow") {
        if (m.material === paint) m.material = this.riderPaint ??= paint.clone();
        this.prepareRiderMaterial(m.material);
      }
      m.count = 0;
      // Race numbers sit on an opaque jersey. Their paper edges and the
      // spokes of rival wheels are finer than one texel on the sun map.
      m.castShadow =
        k !== "gelPacket" &&
        k !== "driveChain" &&
        k !== "cassette" &&
        k !== "leftGlove" &&
        k !== "rightGlove" &&
        k !== "shadow" &&
        k !== "number";
      const shadowCount = m.geometry.userData.shadowIndices;
      if (!soft && this.riders && m.castShadow) shadowRange(m);
      else if (shadowCount) {
        m.onBeforeShadow = () => m.geometry.setDrawRange(0, shadowCount);
        m.onAfterShadow = () => m.geometry.setDrawRange(0, Infinity);
      }
      m.receiveShadow = k !== "shadow";
      m.frustumCulled = false;
      this.add(m);
    } else if (!this.riders && m.count === m.instanceMatrix.count) {
      resizeSectionInstances(m, m.count * 2);
    }
    m.setMatrixAt(m.count, world);
    const { trim, bib, tile } = m.geometry.attributes;
    if (trim) setTrim(trim, m.count, this.trim);
    if (bib) setKitIndex(bib, m.count, this.riderId);
    if (tile) setKitIndex(tile, m.count, c);
    const tint = tile ? white : c;
    if (this.riders) setRiderColor(m, m.count++, tint);
    else m.setColorAt(m.count++, color.set(tint));
    if (this.inSun && m.sunCount !== undefined) m.sunCount = m.count;
    return world;
  }
  wheels(r, carbon, tint) {
    const key = carbon ? "carbonWheel" : "raceWheel";
    const half = -0.5 * (r.wheelAngle ?? r.s / wheelRadius);
    wheelRoll.set(Math.sin(half), 0, 0, Math.cos(half));
    partScale.setScalar(1);
    partPosition.set(0, wheelRadius, -0.51);
    bars.orient(partRotation.copy(wheelRoll));
    this.spokes.add(this.addPart(key, tint), r.v, carbon);
    partPosition.z = 0.51;
    partRotation.copy(wheelRoll);
    this.spokes.add(this.addPart(key, tint), r.v, carbon);
  }
  shape(k, c, x, y, z, w, h, d, a = 0, b = 0, l = 0, release = 0) {
    partScale.set(w, h, d);
    if (k === "carbonFork" || k === "raceFork") {
      partPosition.copy(bars.offset);
      partRotation.copy(bars.rotation);
    } else {
      partPosition.set(x, y, z);
      const glove = k === "leftGlove" || k === "rightGlove";
      if (a === 0 && b === 0 && l === 0 && !glove) {
        // No local rotation. Scale the bike axes and move the origin once.
        partPosition.applyMatrix4(base.matrix);
        matrix.copy(base.matrix).scale(partScale).setPosition(partPosition);
        return this.addPart(k, c, matrix);
      }
      const order = k === "jersey" || k === "bunchJersey" ? "ZXY" : "XYZ";
      partRotation.setFromEuler(partEuler.set(a, b, l, order));
      if (glove) bars.orient(partRotation, release);
    }
    return this.addPart(k, c);
  }
  rod(c, a, b, r, key = "bar") {
    tmp.subVectors(b, a);
    let h = tmp.length();
    partPosition.lerpVectors(a, b, 0.5);
    partScale.set(r, h, r);
    tmp.divideScalar(h || 1);
    if (key === "sleeve") sleeveRotation(partRotation, tmp);
    else partRotation.setFromUnitVectors(up, tmp);
    this.addPart(key, c);
  }
}
// Both riders use the same road-aligned transfer pose, even when their
// bikes lean in opposite directions. No per-frame handoff allocations.
const transfer = { point: new V(), orientation: new T.Quaternion() };
const localTransfer = new T.Quaternion();
function handoff(race, { mission, helper }) {
  if (!mission?.elapsed || !helper || race.p.feed) return null;
  const { p } = race;
  place((helper.s + p.s) * 0.5, (helper.x + p.x) * 0.5);
  transfer.point.set(0, 1.294, 0.018).applyMatrix4(base.matrix);
  transfer.orientation.copy(base.quaternion);
  transfer.helper = helper;
  transfer.side = mission.side;
  transfer.u = mission.elapsed / mission.duration;
  return transfer;
}
// The limb meshes, shadow pass and instance batches copy coordinates
// synchronously. Reuse the same joints for the next side and rider.
const bars = steeringRig();
const strokeLeft = legBuffer(),
  strokeRight = legBuffer(),
  crank = new V(0, 0.32, 0.03),
  jointA = new V(),
  jointB = new V(),
  armRoot = new V(),
  armBend = new V(),
  wrist = new V(),
  handoffPoint = new V();
function rider(batch, r, race, legs, arms, exchange, detailed, cast, turn, poses, direct, traffic) {
  const manual = direct && r === race.p;
  const squeeze = detailed ? brakeHand(r, race) : 0;
  batch.riderId = r.id;
  const s = r.finishStation ?? r.s,
    t = r.phase,
    c = kits[r.team % kits.length],
    skin = [0xc38359, 0xf1ae81, 0x945533, 0xd99567][r.id % 4],
    bike = teams[r.team][r.id % 2 ? 1 : 2];
  const gap = traffic.gaps[r.id];
  const distance = Math.abs(gap);
  const curvature = r === race.p
    ? turn.curve
    : r.coastBend ?? rollBend(s, r.x, r.v, r.id, traffic.origin + gap);
  // Align the wheels with actual travel while a rider changes line.
  const heading = r === race.p
    ? turn.heading
    : r.coastHeading ?? riderHeading(r);

  const giving = r === exchange?.helper;
  const handSide =
    exchange && (giving || !r.id) ? exchange.side * (giving ? -1 : 1) : 0;
  const glance = handSide ? Math.sin(Math.PI * exchange.u) : 0;
  const pose = feedPose(r);
  const reach = pose?.reach || 0;
  const breadth = r.id ? 0.925 + ((r.id * 37) % 15) * 0.01 : 1;
  const reachScale = r.id ? 0.955 + ((r.id * 11) % 10) * 0.01 : 1;

  const stowing =
    handSide && !giving && race.bottles < 2 ? stowPosture(exchange.u) : 0;
  const tuck =
    (r.posture ?? (r.tuck ? 1 : 0)) * (1 - reach) * (1 - stowing) +
    cageLean(race.bottles) * stowing +
    (pose?.lean ?? 0);
  // Keep both hands on the bars during the shoulder check. Feeding
  // and a handoff take priority over looking around.
  const lean = r === race.p ? turn.lean : clamp(Math.atan((curvature * r.v * r.v) / 9.81), -0.48, 0.48);
  const check = r.id
    ? handSide || pose
      ? 0
      : passGlance(r, race.time, lean, tuck)
    : checkTurn * (1 - reach) * (1 - glance) * (1 - 0.55 * tuck);
  const slot = r.id * 4;
  alignRoadPose(base, poses, slot, s, heading);
  // Reuse the same fitted transform for the decals, frame and spray.
  const surface = r === race.p ? batch.surface : null;
  fitWheels(base, s, batch.roadSections, surface);
  if (surface) batch.impact = surface.update(race, pavementField.value?.image.data);
  const body = balance(
    r,
    tuck,
    Math.max(reach, stowing, glance),
    reachScale,
    race.time,
    check,
    lean,
    surface && animate.value ? surface.front.pulse : 0,
    manual,
    surface && animate.value ? surface.rear.pulse : 0,
  );
  const {
    sway,
    lift,
    shift,
    pitch: tilt,
    roll: counter,
    twist,
    torso,
    headX,
  } = body;
  const sy = body.sy + 0.036,
    sz = body.sz;
  const bikeRoll = lean + body.rock + (r.bank || 0) + (r.windLean || 0);
  const across = Math.sin(bikeRoll);
  const features = batch.features(r.id, distance, detailed, race.rear);
  const distant = !(features & roadModel);
  base.updateMatrix();
  // Capture travel after both tyres meet the road, before the frame
  // leans. The shared base matrix is overwritten by the next rider.
  if (surface && batch.rearward) batch.rearward.setFromMatrixColumn(base.matrix, 2);
  const closeBike = r.id === batch.closeBike;
  const reflect = batch.mirror && distance < 15;
  const turning = !distant || cast || reflect;
  const upright = turning ? Math.cos(bikeRoll) : 1;
  if (turning) bars.turn(forkYaw(r, curvature), across, upright);
  // Draw the contact shadows in the fitted road plane before banking.
  const torsoX = (body.sx + sway) * 0.5 - 1.08 * across;
  batch.shape("shadow", white, torsoX, 0.03, (sz + body.z) * 0.5, 0.49, 1, 1.1);
  if (!distant) {
    batch.shape("shadow", white, -0.34 * across, 0.016, 0, 0.17, 1, 0.89);
    const tube = !r.id || closeBike ? carbonTyre : raceTyre;
    const patch = bars.contact(across, upright, tube);
    if (race.weather) batch.spray.add(r, base.matrix, patch);
    batch.addPart("shadow", white, tyreShadow(
      matrix, base.matrix, patch.x, patch.z, patch.yaw, -0.51, surface?.front,
    ));
    batch.addPart("shadow", white, tyreShadow(
      matrix, base.matrix, patch.rearX, patch.rearZ, 0, 0.51, surface?.rear,
    ));
    // Translate along the road normal. Keep the unbanked matrix for the foot.
    const m = base.matrix.elements;
    base.position.x += m[4] * patch.lift;
    base.position.y += m[5] * patch.lift;
    base.position.z += m[6] * patch.lift;
    base.rotation.set(base.rotation.x + patch.pitch, base.rotation.y, bikeRoll);
  }
  if (body.free > 0 && !distant) {
    const width = 0.098 * body.free * body.free;
    batch.shape(
      "shadow",
      white,
      0.25 * body.support,
      0.036,
      -0.14 + Math.min(body.travel, 0.21),
      width,
      1,
      1.55 * width,
    );
  }
  if (distant) {
    if (race.weather) batch.spray.add(r, base.matrix);
    base.rotation.z = bikeRoll;
  }
  base.updateMatrix();
  const { shape, rod, ball } = batch;
  if (!r.id) packedGels(r, race.gels, shape, body);
  if (reflect) {
    batch.mirror.select(
      base.rotation.z,
      c,
      skin,
      distance,
      cast,
    );
    cast = batch.mirror;
  }
  if (cast) cast.bike(base.matrix, bars, body);

  if (!distant) {
    shape(
      !r.id || closeBike ? "carbonFork" : "raceFork",
      r.id ? bike : 0xffcc05,
      0,
      0,
      0,
      1,
      1,
      1,
    );
  }
  if (distant) {
    batch.addPart("bunchFrame", bike, base.matrix);
  } else if (!r.id || closeBike) {
    if (closeBike) {
      geo.rivalFrame.userData.setGear(r.gear);
      batch.addPart("rivalFrame", bike, base.matrix);
    } else {
      geo.carbonFrame.userData.setGear(r.gear);
      batch.addPart("carbonFrame", white, base.matrix);
      materials.driveChain.map.offset.x =
        r.links == null ? chainOffset(t) : r.links / 2;
      batch.addPart("driveChain", white, base.matrix);
      batch.parts.driveChain.geometry = geo.driveChain.userData.select(r.gear);
    }
    shape(
      "cassette",
      white,
      0,
      wheelRadius,
      0.51,
      1,
      1,
      1,
      -(r.cassetteAngle ?? t * driveRatio),
    );
    shape("crankset", white, 0, 0.32, 0.03, 1, 1, 1, PI - t);
    batch.wheels(r, true, closeBike ? bike : 0xffcc05);
  } else {
    batch.addPart("frameset", bike, base.matrix);
    batch.wheels(r, false, white);
  }
  if (distant)
    shape(
      "distantBall",
      black,
      sway,
      1.024 + lift,
      0.158 - shift,
      0.176,
      0.125,
      0.14,
    );
  else
    shape(
      "bibPanel",
      r.team,
      sway,
      1.034 + lift,
      0.158 - shift,
      1,
      1,
      1,
      body.hipPitch,
      body.hipYaw,
      body.hipRoll,
    );

  const jersey = shape(
    distant || (soft && !detailed) ? "bunchJersey" : "jersey",
    r.team,
    sway,
    1.063 + lift,
    0.166 - shift,
    breadth,
    torso,
    1,
    tilt,
    twist,
    counter,
  );
  if (features & backNumber) batch.addPart("number", r.id, jersey);
  batch.trim = c;
  for (let side of [-1, 1]) {
    const leg = pedalStroke(
      t,
      side,
      lift,
      shift,
      sway,
      body.kneeOpen,
      body,
      side < 0 ? strokeLeft : strokeRight,
    );
    const { hip, knee, ankle, pedal, shoe, pitch: shoePitch } = leg;
    crank.x = side * 0.077;
    if (cast) {
      cast.limb(hip, knee, 0.081);
      cast.limb(knee, ankle, 0.053, true);
      cast.limb(ankle, shoe, 0.052);
      cast.limb(crank, pedal, 0.019);
    }
    if (detailed) legs.add(base.matrix, leg, side, skin, c);
    else {
      rod(skin, hip, knee, 1, "bunchThigh");
      rod(skin, knee, ankle, 1, "bunchCalf");
    }
    if (distant)
      shape(
        "distantBall",
        white,
        shoe.x,
        shoe.y + 0.025,
        shoe.z + 0.021,
        0.052,
        0.049,
        0.137,
        shoePitch,
      );
    else
      shape(
        r.id ? "packShoe" : "shoe",
        white,
        shoe.x,
        shoe.y,
        shoe.z,
        1,
        1,
        1,
        shoePitch,
      );
    if (shoe !== pedal && !distant)
      shape("box", black, pedal.x, pedal.y, pedal.z, 0.067, 0.016, 0.083);
    if (r.id && !closeBike && !distant) rod(black, crank, pedal, 0.017);
    const half = side * 0.175 * breadth;
    const shoulder = armRoot.set(
        body.sx + body.rightX * half,
        body.sy + body.rightY * half,
        body.sz + body.rightZ * half,
      ),
      elbow = armBend,
      tops = r.tops || 0,
      hand = grip(
        wrist,
        side,
        tops
          ? -tops
          : (r.posture ?? (r.tuck ? 1 : 0)) * (1 - reach) * (1 - glance),
      );
    // Measure grip in bar space before steering or reaching for supplies.
    const gripDrop = detailed && !tops ? clamp((0.958 - hand.y) / 0.117, 0, 1) : 0;
    if (!distant) bars.point(hand);
    if (side === 1 && (!r.id || pose)) {
      feedHand(
        hand,
        pose,
        r.id ? 0 : race.bottles,
        shape,
        r.id ? sy - 0.018 : sy,
        sz,
        headX,
        body.headRoll,
        body,
        r.id ? -0.11 : -0.09,
      );
    }
    if (side === 1 && r.id && !distant && !pose?.drink)
      shape("bidon", white, 0, 0.558, -0.128, 1, 1, 1, -0.85);
    if (handSide === side) {
      const point = handoffPoint
        .copy(exchange.point)
        .applyMatrix4(matrix.copy(base.matrix).invert());
      localTransfer.copy(base.quaternion).invert().multiply(exchange.orientation);
      passHand(hand, point, exchange.u, side, giving, race.bottles, shape, localTransfer);
    }
    const flick = elbowCue(
      race.pacerExit?.id === r.id ? race.pacerExit : race.relay,
      r.id,
      side,
      race.time,
    );
    bendElbow(
      shoulder,
      hand,
      side,
      elbow,
      handSide === side ? glance : 0,
      flick,
      side === 1 ? reach : 0,
      body.footLoad,
      body.barPull,
      batch.closeArms[2 * r.id + (side > 0 ? 1 : 0)],
    );
    if (cast) {
      cast.limb(shoulder, elbow, 0.052);
      cast.limb(elbow, hand, 0.041, true);
    }
    if (distant) {
      rod(c, shoulder, elbow, breadth, "bunchSleeve");
      rod(skin, elbow, hand, 1, "bunchArm");
      continue;
    }

    const sleeve = jointA.lerpVectors(shoulder, elbow, 0.74);
    rod(r.team, shoulder, sleeve, breadth, "sleeve");
    if (detailed) arms.add(base.matrix, shoulder, elbow, hand, skin, breadth);
    else {
      rod(skin, shoulder, elbow, 0.048);
      ball(skin, elbow.x, elbow.y, elbow.z, 0.047, 0.047, 0.047);
      rod(skin, elbow, hand, 1, "arm");
    }
    if (detailed) {
      const holding = handSide === side ? glance : side === 1 ? reach : 0;
      const top = topGrip(side, tops) * (1 - holding);
      const drop = gripDrop * (1 - holding);
      const palm = pose?.drink ? 0 : holding;
      const glovePitch = gripPitch(top, drop, holding, squeeze),
        gloveYaw = side * (0.2 * palm + 0.24 * top),
        gloveRoll = side * (0.18 * drop + 1.14 * palm);
      const gloveAngles =
        side === 1 && reach
          ? feedingGlove(hand, elbow, reach, glovePitch, gloveYaw, gloveRoll, pose.drink)
          : null;
      shape(
        side === 1 ? "rightGlove" : "leftGlove",
        skin,
        hand.x,
        hand.y,
        hand.z,
        1,
        1,
        1,
        gloveAngles?.x ?? glovePitch,
        gloveAngles?.y ?? gloveYaw,
        gloveAngles?.z ?? gloveRoll,
        holding,
      );
    } else ball(black, hand.x, hand.y, hand.z, 0.05, 0.047, 0.065);
    if (r.id && !closeBike && soft)
      rod(
        black,
        bars.point(jointA.set(side * 0.208, 0.958, -0.579)),
        bars.point(jointB.set(side * 0.208, 0.82, -0.51)),
        0.019,
      );
  }
  const headTilt = -0.14 * tuck + 0.42 * body.rise + 0.15 * (pose?.sip || 0);
  const hy = sy + 0.081,
    hz = sz - 0.122;
  const helmet = r.team % 5 === 2 ? white : r.team % 5 === 4 ? bike : c;
  batch.trim = helmet === teams[r.team][2] ? c : teams[r.team][2];
  if (distant) {
    shape(
      "distantBall",
      skin,
      headX,
      hy - 0.05,
      hz + 0.031,
      0.094,
      0.122,
      0.121,
      -0.53,
    );
    if (race.rear)
      shape(
        "distantBall",
        0x1a344e,
        headX,
        hy - 0.023,
        hz - 0.063,
        0.098,
        0.034,
        0.061,
        -0.14,
      );
    shape(
      "helmet",
      helmet,
      headX,
      hy - 0.018,
      hz,
      1,
      1,
      1,
      -0.11 + headTilt,
      0,
      body.headRoll,
    );
    return;
  }
  // Manual gaze is already in bike coordinates. The bunch and assisted
  // player use the course preview and can glance toward a passing line.
  let yaw = body.turnYaw;
  if (!manual) {
    const look = clamp(
      angle(direction(s + 8) - poses[slot + 3]) * 0.62,
      -0.39,
      0.39,
    );
    const drift = r.id ? 0.027 * Math.sin(t * 0.47 + r.id) : steerLean * 1.8;
    yaw = (look * (1 - Math.abs(check)) + drift) * (1 - reach);
  }
  yaw += (1.3 * check - 0.52 * handSide * glance) * (1 - reach);
  rod(
    skin,
    jointA.set(body.sx, sy - 0.064, sz + 0.02),
    jointB.set(headX, hy - 0.03, hz + 0.046),
    0.067,
  );
  const shell = detailed ? "shell" : "helmet";
  const face = !r.id
    ? "head"
    : detailed || pose || (features & rearFace)
      ? "packHead"
      : null;
  if (!face) {
    ball(skin, headX, hy - 0.035, hz, 0.092, 0.103, 0.106, -0.35);
    if (race.rear)
      ball(0x1a344e, headX, hy - 0.023, hz - 0.063, 0.098, 0.034, 0.061, -0.14);
  }
  const head = shape(
    face ?? shell,
    face ? (r.id ? skin : white) : helmet,
    headX,
    hy - (r.id ? 0.018 : 0),
    hz,
    1,
    1,
    1,
    (r.id ? -0.11 : -0.09) + headTilt,
    yaw,
    body.headRoll,
  );
  if (face) batch.addPart(shell, helmet, head);
}
let checkTurn = 0,
  soft = false,
  steerLean = 0;
const texture = async (name) => {
  const t = await stageTexture(name, soft);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = soft ? 1 : 4;
  return t;
};
let shadeWindow;
const asphalt = new T.MeshPhongMaterial({
  specular: 0x34302e,
  shininess: 11,
  color: 0xb3afad,
  side: T.DoubleSide,
});
asphalt.onBeforeCompile = (shader) => {
  lightAsphalt(shader, shadeWindow.map);
  shader.uniforms.pavementField = pavementField;
  shader.fragmentShader =
    "uniform sampler2D pavementField;\n" +
    shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      pavementNormal,
    ).replace(
      "#include <lights_phong_fragment>",
      `#include <lights_phong_fragment>
      material.specularShininess*=mix(.74,1.64,max(burnish,waterFilm));`,
    );
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <map_fragment>",
    roadSurface("map", "vMapUv", "diffuseColor.rgb"),
  );
};
const grass = new T.MeshLambertMaterial({
  vertexColors: true,
  color: 0xbac881,
  side: T.DoubleSide,
});
const rock = new T.MeshLambertMaterial({
  vertexColors: true,
  side: T.DoubleSide,
});
function mesh(pos, indices, uv, mat, colors) {
  let g = new T.BufferGeometry();
  for (let [k, a, n] of [
    ["position", pos, 3],
    ["uv", uv, 2],
    ["color", colors, 3],
  ])
    if (a) g.setAttribute(k, new T.Float32BufferAttribute(a, n));
  g.setIndex(indices);
  g.computeVertexNormals();
  let m = new T.Mesh(g, mat);
  m.receiveShadow = mat === asphalt || mat === grass || mat === rock;
  return m;
}
let groundAtBank, surface, grassLOD, dryRoad, dryGrass;
// Static trees share one atlas draw per terrain tile. Each trunk is anchored to the local height field.
function woodland(pts = [], ox, oz, gardens = []) {
  const positions = [],
    indices = [],
    uv = [],
    colors = [];
  const sunLength = Math.hypot(sunVector[0], sunVector[2]);
  for (let i = 0; i < pts.length; i += soft ? 6 : 3) {
    let x = ox + pts[i],
      z = oz + pts[i + 1],
      seed = ((((x * 73856093) ^ (z * 19349663)) >>> 0) % 997) / 997;
    let y = surface(x, z) - 2.6;
    let type = pts[i + 2],
      variant = Math.floor(seed * (type === 0 ? 4 : 2)) + (type === 2 ? 2 : 0);
    const variation = (seed * 73.63) % 1;
    let h = 11 + variation * 10,
      w = h * ((variant < 2 ? 0.235 : 0.31) + 0.1 * ((seed * 149.73) % 1));
    let edges = geo["leaf" + variant].attributes.uv;
    for (let angle of [seed * 3, seed * 3 + 1.571]) {
      let dx = w * Math.cos(angle),
        dz = w * Math.sin(angle),
        first = positions.length / 3;
      // Bake one continuous light gradient across both crossing crowns.
      const exposure = (dx * sunVector[0] + dz * sunVector[2]) / (w * sunLength);
      for (let j = 0; j < 4; j++) {
        let side = j % 2 ? 1 : -1;
        positions.push(x + dx * side, y + (j < 2 ? h : 0), z + dz * side);
        uv.push(edges.getX(variation < 0.5 ? j ^ 1 : j), edges.getY(j));
        let intensity = (j < 2 ? 0.84 : 0.23) * (0.73 + seed * 0.27);
        const sunlit = exposure * side * (j < 2 ? 1 : 0.25);
        colors.push(
          (0.85 + 0.32 * sunlit) * intensity,
          (1 + 0.23 * sunlit) * intensity,
          (0.92 + 0.08 * sunlit) * intensity,
        );
      }
      indices.push(
        first,
        first + 2,
        first + 1,
        first + 1,
        first + 2,
        first + 3,
      );
    }
  }
  // Keep the surveyed village trees in the existing woodland batch.
  // The signed axis and atlas flip also drive the offline shadow bake.
  for (const t of gardens) {
    const edges = geo["leaf" + t.kind].attributes.uv;
    for (const theta of [t.turn, t.turn + Math.PI / 2]) {
      const dx = Math.cos(theta) * t.width * 0.5,
        dz = -Math.sin(theta) * t.width * 0.5;
      const first = positions.length / 3;
      for (let j = 0; j < 4; j++) {
        const side = j % 2 ? 1 : -1;
        positions.push(
          t.x + dx * side,
          t.y + (j < 2 ? t.height : 0),
          t.z + dz * side,
        );
        uv.push(edges.getX(t.flip < 0 ? j ^ 1 : j), edges.getY(j));
        const value = t.light * (j < 2 ? 1 : 0.27);
        colors.push(0.98 * value, 1.06 * value, 0.84 * value);
      }
      indices.push(
        first,
        first + 2,
        first + 1,
        first + 1,
        first + 2,
        first + 3,
      );
    }
  }
  return mesh(positions, indices, uv, materials.grove, colors);
}
async function localTerrain(scene, canopy, volume) {
  const [groveBytes, nearBytes, gardenBytes] = await Promise.all([
    fetch("groves.bin").then((r) => r.arrayBuffer()),
    loadSurvey("near"),
    loadGardens(),
  ]);
  const forest = new DataView(groveBytes),
    groves = new Map();
  for (let i = 0; i < forest.byteLength;) {
    let count = forest.getUint16(i + 4, true);
    if (count)
      groves.set(
        forest.getUint16(i, true) * 1000 + forest.getUint16(i + 2, true),
        new Uint8Array(forest.buffer, i + 6, count * 3),
      );
    i += 6 + count * 3;
  }

  const data = new Uint16Array(nearBytes),
    map = new Map(),
    active = new Map();
  surface = terrainHeight(data, map);
  const gardens = gardenTrees(gardenBytes, surface);
  groundAtBank = bankGround(data, map, soft);
  const shade = (await canopy)?.ground;
  // Equal grid topology across all near-field terrain tiles.
  const step = soft ? 2 : 1,
    cols = 48 / step + 1;
  const reduced = coarse(cols, soft ? 4 : 2);
  const full = (cols - 1) ** 2 * 6;
  const grid = regularGrid(cols, reduced.array);
  let lastA, lastB, selectGardens;
  return function update(x, z) {
    let a = Math.floor(x / 192),
      b = Math.floor(z / 192);
    if (lastA === a && lastB === b) return;
    lastA = a;
    lastB = b;
    selectGardens ??= gardenWindow(gardens, groves, (items) => {
      const trees = woodland([], 0, 0, items);
      trees.geometry.index.setUsage(T.DynamicDrawUsage);
      scene.add(trees);
      return trees;
    });
    selectGardens(a, b);
    for (let [id, g] of active)
      if (
        Math.abs(Math.floor(id / 1000) - a) > 2 ||
        Math.abs((id % 1000) - b) > 2
      ) {
        active.delete(id);
        scene.remove(g);
        g.geometry.dispose();
        for (const c of g.children) c.geometry.dispose();
      }
    for (let u = a - 2; u <= a + 2; u++)
      for (let v = b - 2; v <= b + 2; v++) {
        let id = u * 1000 + v,
          i = map.get(id);
        if (!i || active.has(id)) continue;
        const pos = new Float32Array(cols * cols * 3),
          uv = new Float32Array(cols * cols * 2),
          ambient = new Uint8Array(cols * cols * 3);
        let index = 0;
        for (let row = 0; row < 49; row += step)
          for (let col = 0; col < 49; col += step) {
            const x = u * 192 + col * 4,
              z = v * 192 + row * 4;
            pos[index * 3] = x;
            pos[index * 3 + 1] = data[i + row * 49 + col] / 20;
            pos[index * 3 + 2] = z;
            const cover = (shade?.[i + row * 49 + col] || 0) / 255;
            ambient[index * 3] = 255 - 180 * cover;
            ambient[index * 3 + 1] = 255 - 160 * cover;
            ambient[index * 3 + 2] = 255 - 121 * cover;
            uv[index * 2] = x / 9;
            uv[index * 2 + 1] = z / 9;
            index++;
          }
        const geometry = new T.BufferGeometry();
        geometry.setAttribute("position", new T.BufferAttribute(pos, 3));
        geometry.setAttribute("uv", new T.BufferAttribute(uv, 2));
        geometry.setAttribute("color", new T.BufferAttribute(ambient, 3, true));
        // Share immutable CPU indices, but give each disposable tile its own GPU binding.
        geometry.setIndex(new T.BufferAttribute(grid.subarray(0, full), 1));
        geometry.computeVertexNormals();
        edgeNormals(geometry.attributes.normal, u, v, cols, surface);
        geometry.setIndex(new T.BufferAttribute(grid, 1));
        const closeRange = terrainRange(geometry, geometry.index, 0, full);
        const distantRange = terrainRange(geometry, geometry.index, full, reduced.count);
        const g = new T.Mesh(geometry, grassLOD ?? grass);
        g.receiveShadow = !soft;
        g.onBeforeRender = (_, scene, camera) => {
          const distance = Math.max(
            Math.abs(camera.position.x - (u + 0.5) * 192),
            Math.abs(camera.position.z - (v + 0.5) * 192),
          );
          if (distance > (soft ? 212 : 272))
            distantRange(volume);
          else closeRange(volume);
        };
        g.renderOrder = -3;
        if (groves.has(id)) {
          g.add(woodland(groves.get(id), u * 192, v * 192, gardens.get(id)));
        }
        scene.add(g);
        active.set(id, g);
      }
  };
}
async function mountains(scene, baseMaps, volume) {
  const [ortho, light, raw, cliffs, pasture, wood, crests] = await Promise.all([
    stageTexture("france", soft),
    loadSurvey("relief"),
    loadSurvey("terrain"),
    cragMap(),
    pastureMap(),
    woodMap(),
    soft ? null : loadCrests(),
    baseMaps,
  ]);
  const relief = new T.DataTexture(
    new Uint8Array(light),
    2048,
    1024,
    T.RedFormat,
  );
  relief.magFilter = T.LinearFilter;
  relief.minFilter = T.LinearMipmapLinearFilter;
  relief.generateMipmaps = true;
  relief.needsUpdate = true;
  ortho.colorSpace = T.SRGBColorSpace;
  ortho.anisotropy = soft ? 1 : 4;
  const ridges = createRidges(ortho, soft);
  const valley = createValley(ortho, soft);
  Object.assign(ridges.uniforms, valley.uniforms);
  ridges.valley = valley;
  ridges.uniforms.cloudMap = { value: cloudField() };
  ridges.uniforms.cloudTime = flagClock;
  ridges.uniforms.woodMap = { value: wood };
  ridges.uniforms.pastureMap = { value: pasture };
  ridges.uniforms.cragMap = { value: cliffs };
  ridges.uniforms.reliefMap = { value: relief };
  const distant = soft ? terrainMaterial(ortho, ridges, null, rock) : null;
  if (soft) {
    grassLOD = terrainMaterial(ortho, ridges, grass, rock);
    // Retaining faces can be seen from either lane of a switchback.
    materials.bank = terrainMaterial(ortho, ridges, grass, rock);
    materials.bank.side = T.DoubleSide;
  }
  const aerialShade =
    ridgeShader +
    reliefShader +
    `
    uniform float mountainWeather;
    varying float incline, rockHeight; varying vec3 surveyNormal;
    uniform sampler2D outcrop;
    vec3 shadeTerrain(vec2 uv,vec3 sampleColor,vec4 snow){
      vec2 metres=uv*vec2(57466.88,28733.44);
      // Blend the XY, ZY and XZ projections using the survey normal.
      // Switch to the vertical maps as the orthophoto loses texel density.
      vec3 w=abs(surveyNormal);
      w*=w;
      w/=max(.001,w.x+w.y+w.z);
      float xWall=texture2D(outcrop,vec2(metres.y+.16*rockHeight,rockHeight)/vec2(521.,360.),-.35).g;
      float zWall=texture2D(outcrop,vec2(metres.x-.18*rockHeight,rockHeight)/vec2(443.,314.),-.35).g;
      float field=texture2D(outcrop,mat2(.8,.6,-.6,.8)*metres/625.,-.45).g;
      float fine=dot(w,vec3(xWall,field,zWall));
      float relief=clamp(1.+(fine-.074)*16.,.5,1.85);
      // Keep small-scale fractures visible on the approach to a hairpin.
      // Break up rows of repeating texels on broad grassy slopes. Use
      // the existing coarse sample to perturb the finer projection.
      vec2 strata=mat2(.917,.399,-.399,.917)*metres+rockHeight*vec2(.47,-.63);
      strata+=(field-.074)*vec2(27.,-19.);
      float grain=texture2D(outcrop,strata/31.,-.35).g;
      float pasture=smoothstep(.72,.94,incline)*smoothstep(120.,520.,vFogDepth);
      relief*=clamp(1.+(grain-.074)*mix(18.,5.,pasture),.5,1.72);
      vec3 tone=sampleColor*vec3(1.14,1.16,1.07)+vec3(.006,.008,.012);
      tone=tone/(1.+tone*.96);
      if(mountainWeather>.5)tone*=.66;
      float ridgeDetail=smoothstep(50.,700.,vFogDepth)*(1.-smoothstep(3900.,7400.,vFogDepth));
      tone*=mix(1.,relief,.49+.12*ridgeDetail);
      float cliff=1.-smoothstep(.64,.91,incline+.48*(fine-.078));
      if(mountainWeather<1.5)tone=mix(tone,vec3(.18,.176,.165)*relief,cliff*.43);
      tone*=mix(1.,cliffLight(metres,rockHeight,surveyNormal,field-.074,mountainWeather),smoothstep(28.,185.,vFogDepth));
      tone*=pastureLight(metres,rockHeight,incline,field-.074,vFogDepth,mountainWeather,sampleColor);
      tone*=woodLight(metres,rockHeight,incline,vFogDepth,mountainWeather,sampleColor);
      if(mountainWeather>1.5)tone=mix(tone,snow.rgb*(.94+.06*relief),snow.a);
      vec3 irradiance=alpineLight(uv,mountainWeather);
      tone*=mix(vec3(1.),irradiance,smoothstep(36.,145.,vFogDepth));
      return mountainAir(tone,metres,rockHeight,vFogDepth,mountainWeather);
    }
  `;
  // The sun follows the rider. Fade its 32 m shadow footprint before the
  // texture boundary can cut a sharp moving rectangle into the hillside.
  const bankLights = T.ShaderChunk.lights_fragment_begin.replace(
    "directionalLightShadow.shadowIntensity,",
    "directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),",
  );
  // Georeference the surface colour on the close terrain to the same IGN photo as the peaks.
  for (const material of soft ? [] : [rock, grass]) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, ridges.uniforms, {
        mountainWeather: climate,
      });
      shader.vertexShader =
        "varying float incline, rockHeight; varying vec3 surveyNormal;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n incline=normal.y; rockHeight=position.y; surveyNormal=normal;",
        );
      shader.uniforms.outcrop = { value: rock.map };
      shader.uniforms.aerial = { value: ortho };
      shader.vertexShader =
        "varying vec2 photoUv; varying float altitude;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`,
        );
      shader.fragmentShader =
        "uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;\n" +
        shader.fragmentShader
          .replace("#include <lights_fragment_begin>", bankLights)
          .replace(
            "void main() {",
            aerialShade +
              valleyShader +
              groundCover +
              turfShader +
              bankShader +
              "void main() {",
          )
          .replace(
            "#include <map_fragment>",
            `#include <map_fragment>
      vec3 colour=valleyPhoto(photoUv,ridgePhoto(photoUv,texture2D(aerial,photoUv).rgb));
      vec4 snow=snowLayer(photoUv,altitude,surveyNormal,mountainWeather);
      float stone=smoothstep(1870.,2050.,altitude+95.*(1.-abs(incline))+90.*(colour.r-colour.g));
      diffuseColor.rgb=groundCover(map,outcrop,vMapUv,diffuseColor.rgb,stone,altitude,vFogDepth);
      float mottling=texture2D(map,vMapUv*.137).g;
      float amount=(.12+.68*smoothstep(5.,92.,vFogDepth))*(1.-smoothstep(.65,.9,colour.b));
      diffuseColor.rgb=mix(diffuseColor.rgb,colour*(.68+mottling*2.1),amount);
      diffuseColor.rgb=alpineTurf(diffuseColor.rgb,photoUv*vec2(57466.88,28733.44),altitude,abs(incline),vFogDepth,mountainWeather);
      diffuseColor.rgb=cutFace(outcrop,diffuseColor.rgb,vMapUv,altitude,surveyNormal,vFogDepth,mountainWeather);
      if(mountainWeather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb*.66,snow.rgb*.83,snow.a);
      else if(mountainWeather>.5)diffuseColor.rgb*=.66;
      `,
          )
          .replace(
            "#include <opaque_fragment>",
            `
        outgoingLight=mix(outgoingLight,shadeTerrain(photoUv,colour,snow),smoothstep(15.,78.,vFogDepth));
        #include <opaque_fragment>`,
          );
    };
  }
  const heights = new Int16Array(raw);
  cutMountains(heights, soft);
  const mat = new T.MeshBasicMaterial({
    vertexColors: true,
    map: ortho,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, ridges.uniforms, {
      mountainWeather: climate,
    });
    shader.vertexShader =
      blendShader(true) +
      "varying float incline, rockHeight; varying vec3 surveyNormal;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;",
      );
    shader.uniforms.outcrop = { value: rock.map };
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", terrainFog + aerialShade + "void main() {")
      .replace(
        "#include <fog_fragment>",
        `
      #ifdef USE_FOG
      float density=fogDensity*(mountainWeather<.5?.57:1.);
      float amount=terrainMist(density*vFogDepth,mountainWeather);
      vec3 haze=mountainWeather<.5?mix(vec3(.61,.72,.85),vec3(.88,.89,.89),smoothstep(4500.,10800.,vFogDepth)):fogColor;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,haze,amount);
      #endif`,
      )
      .replace("#include <color_fragment>", "")
      .replace(
        "#include <map_fragment>",
        `
 diffuseColor.rgb=vColor.rgb;
 vec3 ground=ridgePhoto(vMapUv,texture2D(map,vMapUv).rgb);
 float coverage=step(.001,vMapUv.x)*step(vMapUv.x,.999)*step(.001,vMapUv.y)*step(vMapUv.y,.999)*(1.-smoothstep(.72,.91,ground.b));
 diffuseColor.rgb=mix(diffuseColor.rgb,shadeTerrain(vMapUv,ground,snowLayer(vMapUv,rockHeight,surveyNormal,mountainWeather)),coverage);
 `,
      );
  };

  if (!soft) sceneryMotion(mat);
  const { cols, step, elevation, tile } = mountainGrid(heights, soft, at);
  const roadCells = routeCells(stageRoad, step * 28.06);
  for (let z = 128; z <= 896; z += 128)
    for (let x = 384; x <= 2176; x += 128) {
      const { geometry, detailed } = tile(x, z);
      const land = new T.Mesh(geometry, distant ?? mat);
      const far = new T.BufferAttribute(skyline(elevation, cols), 1);
      if (detailed) {
        const mid = new T.BufferAttribute(contour(elevation, cols)(soft ? 28 : 12), 1);
        alignFaces(geometry.index.array, mid.array, cols, x / step, z / step, roadCells);
        const delta = offsets(elevation, cols, mid.array, far.array);
        geometry.setAttribute("ridgeDelta", new T.BufferAttribute(delta, 2));
        if (crests) refineCrests(geometry, crests, x, z);
        const close = terrainRange(geometry, geometry.index);
        const middle = terrainRange(geometry, mid);
        const distantRange = terrainRange(geometry, far);
        const cx = (x + 64) * 28.06, cz = (z + 64) * 28.06;
        land.onBeforeRender = (_, scene, camera) => {
          const d = Math.max(
            Math.abs(cx - camera.position.x),
            Math.abs(cz - camera.position.z),
          );
          if (d < (soft ? middleDistance : crestDistance)) close(volume);
          else if (d < farDistance) middle(volume);
          else distantRange(volume);
        };
      } else {
        // Beyond the camera's reach, only skyline faces need clipping bounds.
        geometry.setIndex(far);
        const distantRange = terrainRange(geometry, far);
        land.onBeforeRender = () => distantRange(volume);
      }
      land.renderOrder = 2;
      scene.add(land);
    }
  return ridges;
}
// Bend both the barriers and the spectator strip around the exact asphalt edge.
// Rigid eight-metre quads can cut across a hairpin.
function* roadside(batch, start, frame, edge) {
  const end = Math.min(start + 160, roadEnd);
  if (!spectatorZone(start) && !spectatorZone(end)) return;
  flags(batch, start, end, frame, edge);
  for (const layer of [0, 1, 2]) {
    // Let the scheduler stop between barrier and spectator layers.
    yield batch;
    const crowd = layer !== 0;
    const pos = [],
      uv = [],
      index = [],
      colors = [];
    const length = crowd ? 8 : 4;
    const fabric = materials[["sponsor", "fans", "supporters"][layer]];
    const spectators =
      crowd &&
      audienceMesh(
        layer - 1,
        fabric,
        fabric.userData.cheerDepth,
        frame,
        edge,
      );
    for (const side of [-1, 1])
      for (let offset = start || -16; offset < end; offset += length) {
        for (let row = 0; row <= (crowd && !soft ? 1 : 0); row++) {
          const s = offset;
          if (s >= 0 && !spectatorZone(s)) continue;
          const key = Math.floor(s / length) + side * 17 + row * 213;
          const noise = 0.5 + 0.5 * Math.sin(key * 107.14);
          const variant = (2 + offset / 8 + row + (side > 0 ? 1 : 0)) % 2;
          if (crowd && layer !== 1 + variant) continue;
          const bend = angle(direction(s + length) - direction(s));
          // Keep the inside line tight against the rail where the camera can see around it.
          const inside =
            side * angle(direction(s + length + 10) - direction(s - 10)) <
            -0.38;
          if (row && inside) continue;
          if (
            crowd &&
            (bend * side < -0.61 ||
              (row && (noise < 0.37 || Math.abs(bend) > 0.32)))
          )
            continue;
          const flip = crowd ? noise > 0.5 : side > 0;
          if (crowd) {
            spectators.add(s, side, row, flip, inside, key);
            continue;
          }
          const bottom = -0.05,
            height = 1.08;
          const tint = new T.Color(white).multiplyScalar(0.86 + 0.14 * noise);
          const brand = (Math.floor(s / 12) + 3) % 3;
          for (let j = 0; j <= length; j++) {
            const station = s + j;
            frame(station);
            const first = pos.length / 3;
            tmp
              .set((edge(station) - 0.24) * side, 0, 0)
              .applyMatrix4(base.matrix);
            for (const top of [0, 1]) {
              pos.push(tmp.x, tmp.y + bottom + top * height, tmp.z);
              const u = flip ? 1 - j / length : j / length;
              uv.push(u, (2 - brand + 0.007 + 0.986 * top) / 3);
              colors.push(tint.r, tint.g, tint.b);
            }
            if (j) {
              const a = first - 2,
                b = first,
                c = first + 1,
                d = first - 1;
              if (side > 0) index.push(a, c, b, a, d, c);
              else index.push(a, b, c, a, c, d);
            }
          }
        }
      }
    if (!crowd && !pos.length) continue;
    fabric.vertexColors = true;
    const panel = crowd
      ? spectators.finish()
      : mesh(pos, index, uv, fabric, colors);
    if (!panel) continue;
    panel.castShadow = !soft;
    panel.receiveShadow = !crowd;
    batch.add(panel);
  }
}
// Yield only between self-contained operations. A render may reuse base,
// part and the other shared transforms between any two steps.
function* segment(n) {
  let batch = new Batch("section"),
    seed = n + 814,
    rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  let start = n * 160;
  const street =
    start < 960
      ? null
      : streets({
          at,
          direction,
          shoulder,
          urban,
          edgeShift,
          homes: places.homes,
          ground: surface,
          shade: shadeWindow.verge,
        });
  yield* buildVillage(
    batch,
    places.homes[n],
    rand,
    surface,
    at,
    materials,
    soft,
    street,
    start,
  );
  yield batch;
  const { frame, edge: edgeAt } = sectionFrames(
    start, base.matrix, roadFrame, shoulder,
  );
  const kerbs = pavement(
    batch,
    start,
    frame,
    edgeAt,
    urban,
    materials.paving,
    shadeWindow.verge,
    street,
    edgeShift,
    delineatorAt,
  );
  cutting(batch, start, frame, edgeAt, materials.cutting, soft);
  yield batch;
  yield* roadside(batch, start, frame, edgeAt);
  yield batch;
  const guard = rails();
  for (const side of [-1, 1]) {
    let joined = false;
    for (let s = start; s < Math.min(start + 160, 65000); s += 4) {
      const id = section(s);
      if (
        spectatorZone(s) ||
        (verge[id + 5] === 1 && !(s >= 460 && s < 904 && side === -1)) ||
        verge[id + (side > 0 ? 3 : 1)] >= -17
      ) {
        joined = false;
        continue;
      }
      for (let k = joined ? 2 : 0; k <= 4; k += 2) {
        guard.add(side, s + k, frame(s + k), edgeAt(s + k), k !== 0);
      }
      joined = true;
    }
  }
  guard.finish(batch);
  const seeds = vergeSeeds(start, soft);
  const plants = understory(start, soft, shadeWindow.verge);
  for (let s = start; s < Math.min(start + 160, 65000); s += 2) {
    if ((s - start) % 16 === 0) yield batch;
    plants.mark();
    const id = section(s);
    if (spectatorZone(s) || roundabout(s)) continue;
    const transform = frame(s);
    const edge = edgeAt(s);
    const town = verge[id + 5] === 1 && (s < 512 || s >= 816);
    for (const side of [-1, 1]) {
      const j = id + (side > 0 ? 2 : 0);
      // On a folded hairpin the verge is narrower than the tuft cards.
      // Leave this short inside patch mown so grass cannot cross the paint.
      const shift = edgeShift.get(side * s);
      if ((shift && !shift.street) || street?.width(s, side) > 1.76) continue;
      // Leave the footpath and drain clear, with occasional gaps at entrances.
      if (
        town &&
        verge[j] < 2 &&
        (Math.cos(s * 0.146 + side) < -0.08 || (s + side * 4) % 26 < 6)
      )
        continue;
      let meadow = !town && s > 910 && verge[j] < 2;
      if (meadow) {
        // Leave both verges clear where two arms of a switchback meet.
        tmp.set(side * (edge + 6), 0, 0).applyMatrix4(transform);
        meadow = clearMeadow(s, tmp.x, tmp.z);
      }
      if (!town && s > 910) seeds.allow(s, side);
      plants.add(
        transform,
        s,
        side,
        edge + (town ? 1.83 : 0),
        town ? Math.max(2, verge[j]) : verge[j],
        verge[j + 1] * 0.01,
        meadow ? groundAtBank : null,
        meadow && transform.elements[13] > 1350 ? clearSlope : null,
      );
    }
  }
  const bank = bankGeometry();
  const shoulders = [];
  for (let side of [0, -1, 1]) {
    yield batch;
    let pos = [],
      uv = [],
      indices = [],
      coordinates = [],
      writing = [],
      shoulderColors = side ? [] : null,
      strip = side ? [3.65, 4.15, 4.82, 5.48, 6.05, 6.57] : roadStrip;
    const begin = start || -32;
    let origin;
    for (let s = begin; s <= Math.min(start + 160, roadEnd); s += 2) {
      frame(s);
      const edge = edgeAt(s);
      // Survey stations stretch on the bends. Keep the scan and dashes
      // in travelled metres across chunk boundaries and the finish runout.
      const metres = side ? 0 : courseMetres(s);
      const roadV = metres / 5;
      if (!side && s === begin) origin = scanOrigin(roadV);
      const marking = side ? 0 : markingAt(markings, metres, kerbs?.[(s - start) / 2]);
      const spread = side && 0.47 + 0.53 * clamp((s - 770) / 120, 0, 1);
      const dip = side && 0.065 * Math.cos(s / 41);
      // Sculpt the existing outer verge rows into a shallow drainage
      // channel and a broken lip. Keep the asphalt and paved kerbs fixed.
      const ditch = side && !kerbs?.[(s - start) / 2] && !urban(s)
        ? 0.11 + 0.045 * Math.sin(s * 0.19 + side) + 0.035 * Math.cos(s * 0.61)
        : 0;
      const ring = side && roundabout(s);
      const vergeShift = side && edgeShift.get(side * s);
      for (let j = 0; j < strip.length; j++) {
        const x = side
            ? (edge + (strip[j] - 3.7) * spread) * side
            : edge * Math.sign(strip[j]),
          i = pos.length / 3;
        let offset = Math.max(0, Math.abs(x) - edge - 0.36);
        let y = side
          ? -0.035 +
            offset * (dip + 0.04 * rand()) -
            offset ** 2 * 0.053
          : 0;
        tmp.set(x, y, 0).applyMatrix4(base.matrix);
        // Carry the asphalt shift through the lip and fade it out
        // before the outer bank.
        const shift = side ? vergeShift : pavementShift(s, Math.sign(x));
        if (shift) {
          const weight = side ? Math.max(0, 1 - offset * 0.5) : 1;
          tmp.x += weight * shift.x;
          tmp.z += weight * shift.z;
        }
        if (s > roadEnd - 8)
          joinTrack(tmp, s, groundAtBank(tmp.x, tmp.z) ?? tmp.y);
        if (side && j >= 3) {
          const ground = groundAtBank(tmp.x, tmp.z) ?? tmp.y - 1;
          const f = (j - 2) / 3;
          // Drop the grass into the slope, then close any steeper cut in stone.
          const delta = clamp(ground - 0.28 - tmp.y, -1.25, 0.18);
          tmp.y += delta * f * f;
          if (ditch && !ring && j < 5) {
            tmp.y += ditch * (j === 3 ? -1 : 0.64);
          }
          if (j === strip.length - 1)
            bank.add(tmp, s === begin, ground, base.matrix.elements);
        }
        // Sink the grass verge under the paved ring, leaving the playable
        // asphalt and its markings at the surveyed elevation.
        if (
          ring &&
          Math.hypot(tmp.x - island.x, tmp.z - island.z) < 20
        )
          tmp.y -= 0.36;
        pos.push(tmp.x, tmp.y, tmp.z);
        // Match the nine-metre terrain projection across the verge seam.
        if (!side) {
          pavementVertex(uv, coordinates, x, edge, roadV, s, marking, origin);
          paintCoordinates(writing, s, x);
        } else {
          uv.push(tmp.x / 9, tmp.z / 9);
          const shade = shadeWindow.verge(s, x);
          const occlusion = j === 3 && !ring ? Math.min(1, shade + 2.9 * ditch) : shade;
          shoulderColors.push(
            1 - 0.52 * occlusion,
            1 - 0.46 * occlusion,
            1 - 0.33 * occlusion,
          );
        }
        if (j && s > begin) {
          let a = i - strip.length;
          indices.push(a - 1, i - 1, i, a - 1, i, a);
        }
      }
    }
    yield batch;
    if (side) {
      const sample = vergeHeight(pos, strip.length, begin);
      shoulders[side > 0 ? 1 : 0] = sample;
      plants.groundRoots(side, sample, {
        pos,
        columns: strip.length,
        begin,
        colors: shoulderColors,
      });
      yield batch;
      seeds.scatter(side, begin, strip.length, pos, shoulderColors);
      batch.grassRows = seeds.rows;
      batch.grassBounds = seeds.bounds;
    }
    const ribbonMesh = mesh(
      pos,
      indices,
      uv,
      side ? (dryGrass ?? grass) : asphalt,
      shoulderColors,
    );
    if (!side) {
      batch.road = ribbonMesh;
      ribbonMesh.geometry.setAttribute(
        "roadPlace",
        new T.Float32BufferAttribute(coordinates, 4),
      );
      ribbonMesh.geometry.setAttribute(
        "chalkPlace",
        new T.Float32BufferAttribute(writing, 3),
      );
      batch.roadY = vergeHeight(
        ribbonMesh.geometry.attributes.position.array,
        strip.length,
        begin,
        ribbonMesh.geometry.attributes.uv.array,
      );
    }
    batch.add(ribbonMesh);
  }
  yield batch;
  bank.finish(batch, soft ? materials.bank : grass);
  yield batch;
  // Low detail shares the verge scan. Keep the high-detail transforms
  // with the prepared segment until it joins the visible terrain.
  base.position.set(0, 0, 0);
  base.rotation.set(0, 0, 0);
  base.updateMatrix();
  const key = soft ? "scan1" : "scree";
  scree(start, groundAtBank, soft, (x, y, z, w, h, d, pitch, yaw, roll, tint) =>
    plants.excludeRock(batch.shape(key, tint, x, y, z, w, h, d, pitch, yaw, roll)),
  );
  if (batch.parts.scree) {
    const rocks = batch.parts.scree;
    batch.scree = rockSource(rocks);
    batch.remove(rocks);
    delete batch.parts.scree;
  }
  const shape = (...a) => batch.shape(...a);
  function rockScan(s, k, c, x, z, w, h, d, pitch, yaw, roll = 0) {
    partPosition.set(x, 0, z);
    partScale.set(w, h, d);
    partRotation.setFromEuler(partEuler.set(pitch, yaw, roll, "XYZ"));
    const world = batch.transform();
    if (!clearRock(world)) return;
    const m = world.elements;
    const y = rockHeight(
      s, m[12], m[14], h, shoulders[x > 0 ? 1 : 0], groundAtBank,
    );
    if (y == null) return;
    m[13] = y;
    plants.excludeRock(world);
    batch.addPart(k, c, world);
  }
  for (let s = start; s < Math.min(start + 160, roadEnd); s += 4) {
    if ((s - start) % 32 === 0) yield batch;
    frame(s);
    const edge = edgeAt(s);
    const id = section(s);
    const town = verge[id + 5] === 1 && (s < 512 || s >= 816);
    const fans = spectatorZone(s);
    for (const side of [-1, 1]) {
      const index = id + (side > 0 ? 2 : 0);
      const cover = verge[index],
        slope = verge[index + 1] * 0.01;
      const x = side * (edge - 0.24);
      if (fans) {
        shape("box", black, x, 0.51, 0, 0.08, 1.04, 0.065);
      } else if (side === 1 && lampAt(s) && kerbs?.[(s - start) / 2]) {
        streetLamp(shape, base.matrix, edge, edgeShift.get(s));
        frame(s);
      } else if (kerbs?.[(s - start) / 2] && delineatorAt(s, side)) {
        delineator(shape, base.matrix, edge, edgeShift.get(side * s), side);
        frame(s);
      } else if (
        (!town || (side === -1 && s >= 460 && s < 904)) &&
        slope < -0.17
      ) {
        shape(
          "box",
          0x868988,
          side * (edge + 0.265),
          0.3,
          -0.065,
          0.099,
          0.93,
          0.128,
        );
        if (s % 12 === 0) {
          shape(
            "box",
            0x282d32,
            side * (edge + 0.113),
            0.731,
            -0.05,
            0.095,
            0.19,
            0.035,
          );
          shape(
            "box",
            side === 1 ? 0xfff5dd : 0xe29142,
            side * (edge + 0.113),
            0.739,
            -0.027,
            0.062,
            0.125,
            0.015,
          );
        }
      } else if (!town && s % 40 === 0 && slope < 0.08) {
        shape("bar", white, x + side * 0.81, 0.43, 0, 0.095, 0.94, 0.095);
        shape("bar", 0xc22514, x + side * 0.81, 0.75, 0, 0.098, 0.15, 0.098);
      }
      // Angle the foliage toward the approach so it never turns edge-on.
      // Stagger short branches in front of taller, recessed foliage.
      // Reuse the roadside tree batches and their existing frustum checks.
      if (side === -1 && s >= 510 && s < 816) {
        const brush = 0.5 + 0.5 * Math.sin(s * 0.073);
        const span = 3.4 + brush * 1.1 + 0.4 * Math.cos(s * 3);
        // Only the crowns on the falling bank rise above road level.
        // Keep the join covered when the camera lifts over a dense pack.
        const depth = 8.2 + 1.7 * Math.cos(s * 0.53);
        // Stagger small stands below the rail. Two intersecting crowns
        // retain volume in rear views without another tree material.
        if (s % 8 === 0) {
          const stand = 0.5 + 0.5 * Math.sin(s * 0.097 + Math.sin(s));
          const rise = 1.3 + stand * stand * 6 + Math.sin(s * 0.51);
          const offset = -edge - 19 - 4 * Math.sin(s * 0.33);
          const width = 9 + 4 * brush;
          const turn = 0.85 + Math.sin(s * 0.26) * 0.45;
          const species = s % 24 ? "leaf3" : "leaf2";
          shape(species, 0xb0c7b7, offset, rise - 7, 0, width, 14, 1, 0, turn);
          shape(species, 0x98adad, offset, rise - 7, 0, width, 14, 1, 0, turn + Math.PI / 2);
        }
        const top = 1.7 + 0.6 * Math.sin(s * 0.23) + 0.5 * Math.cos(s);
        // Interleave full crowns with the darker backdrop, keeping
        // trunk bases below the rail and reusing the near tree batch.
        if (geo.crown3 && s % 40 === 0) {
          const height = 7 + 2 * brush;
          shape(
            "crown3", 0xabbda4, -edge - depth, top + 2.5 - height, -1,
            height * 0.73, height, height * 0.73, 0, s * 0.67,
          );
        } else {
          shape(
            s % 12 ? "leaf3" : "leaf2", 0xb6c8c4, -edge - depth, top - 5, -1,
            8.8 + Math.sin(s), 10, 1, 0, 1.02 + 0.32 * Math.cos(s),
          );
        }
        shape(
          "leaf3", 0xb8c5ae, -edge - 3.2, -1.26 + brush * 0.62, 0,
          span * 1.22, 4.87, 1, 0, 1.15 + 0.28 * Math.sin(s),
        );
        if (geo.crown3 && s % 8 === 0) {
          shape(
            "crown3", 0xbdcdad, -edge - 2.85, -1.68, -1.8,
            span * 0.73, 2.48 + brush + 0.25 * Math.sin(s), span, 0, s,
          );
        } else {
          shape(
            "leaf2", 0xb1bc9e, -edge - 2.3, -1.17, -1.95,
            span * 0.83, 4.45 + brush, 1, 0, 0.99 + 0.24 * Math.sin(s),
          );
        }
      }
      // Continue the tree line below the avenue until the valley opens.
      // Plant on the actual bank so the crowns retain parallax in rear view.
      if (side === -1 && s >= 816 && s < 900 && s % 8 === 0) {
        const offset = -15.7 - 2.4 * Math.sin(s * 0.41);
        const point = tmp.set(offset, 0, 0).applyMatrix4(base.matrix);
        const root = groundAtBank(point.x, point.z);
        if (root != null && clearSlope(point.x, point.z, 5)) {
          const bottom = root - point.y - 0.7;
          const height = 10.8 + 2.3 * Math.sin(s * 0.13);
          const width = height * 0.76;
          if (geo.crown3 && s % (soft ? 48 : 24) === 0) {
            shape("crown3", 0xb2c8b4, offset, bottom, 0, width, height, width, 0, s);
          } else {
            shape("leaf3", 0xacbcb5, offset, bottom + height / 2, 0,
              width, height, 1, 0, 0.89 + 0.37 * Math.sin(s));
          }
        }
      }
      const tree = treeAt(s, side, surface);
      if (tree) {
        const { x, y, z, kind, width, height, turn, flip, light, warmth } =
          tree;
        // Upright trunks follow the terrain rather than the road grade.
        base.position.set(x, y, z);
        base.rotation.set(0, 0, 0);
        base.updateMatrix();
        if (geo["crown" + kind]) {
          color.setRGB(
            light * (0.78 + 0.24 * warmth),
            light,
            light * (0.95 - 0.23 * warmth),
          );
          shape(
            "crown" + kind,
            color.getHex(),
            0,
            0,
            0,
            width,
            height,
            width,
            0,
            turn + (flip < 0 ? Math.PI : 0),
          );
        } else
          for (const angle of [turn, turn + Math.PI / 2]) {
            color.setRGB(
              light * (0.78 + 0.24 * warmth),
              light,
              light * (0.95 - 0.23 * warmth),
            );
            shape(
              "leaf" + kind,
              color.getHex(),
              0,
              height * 0.5,
              0,
              width * flip,
              height,
              1,
              0,
              angle,
            );
          }
        frame(s);
      }
      if (!town && s >= 910) {
        if (slope > 0.19 && !fans && cover < 2 && rand() > 0.15) {
          const size = Math.min(3.8, 0.6 + slope * 5.4);
          // Long exposures of rock alternate with turf and loose scree.
          // Preserve the random stream used by other objects in the chunk.
          const seam = Math.sin(s * 0.097 + side) + 0.65 * Math.sin(s * 0.253);
          const exposure = clamp(
            0.48 + 0.42 * seam + 0.32 * (rand() - 0.5),
            0.1,
            1,
          );
          const kind = Math.floor(rand() * 3);
          const offset = 3.54 + rand() * 0.93;
          const width = 0.83 + rand() * 0.82;
          const length = 1.31 + rand() * 1.54;
          const pitch = 0.52 * (rand() - 0.5);
          const yaw = rand() * 0.84 - 0.42 + (s % 8 ? PI : 0);
          const roll = -side * (0.08 + rand() * 0.23);
          if (exposure > 0.21)
            rockScan(
              s,
              "scan" + kind,
              exposure > 0.65 ? 0xd9e0e6 : 0xbcc5b3,
              side * (edge + offset),
              pitch * 3.8,
              width * (0.58 + 0.42 * exposure),
              Math.min(size * (0.18 + 0.67 * exposure), width * 1.17),
              length * (0.46 + 0.54 * exposure),
              pitch,
              yaw,
              roll,
            );
        }
        if (!fans && rand() < 0.46) {
          const size = 0.18 + rand() * 0.64;
          rockScan(
            s,
            "scan" + Math.floor(rand() * 3),
            0xe4e4d8,
            side * (edge + size + 0.35 + rand() * 1.2),
            rand() * 2,
            size,
            size * 0.78,
            size * 1.24,
            rand() * 0.24,
            rand() * 3,
          );
        }
      }
    }
    if ([15000, 37000, 64000, 65000].includes(s)) {
      const red = s === 64000,
        accent = red ? 0xd21c32 : yellow;
      const w = 2 * edge + 0.4;
      for (const side of [-1, 1]) {
        const x = (side * w) / 2;
        shape("box", black, x, 2.2, 0, 0.56, 4.5, 0.7);
        shape("box", accent, x, 2.35, 0.36, 0.46, 3, 0.04);
        shape(
          "banner",
          white,
          x,
          2.35,
          0.395,
          2.86,
          0.45,
          1,
          0,
          0,
          (side * PI) / 2,
        );
        for (let j = 0; j < 3; j++)
          shape("box", white, x, 0.24 + j * 0.19, 0.37, 0.48, 0.09, 0.025);
      }
      shape("box", black, 0, 4.4, 0, w + 0.58, 1.42, 0.73);
      shape("gate" + s, white, 0, 4.4, 0.38, w + 0.5, 1.31, 1);
      if (s === 65000) {
        for (let i = 0; i < 36; i++) {
          const pitch = (w + 0.5) / 36;
          shape(
            "box",
            i % 2 ? white : black,
            (i - 17.5) * pitch,
            3.66,
            0.33,
            pitch,
            0.15,
            0.1,
          );
        }
        for (const side of [-1, 1]) {
          const x = side * w * 0.5;
          shape("box", black, x, 5.31, 0, 0.42, 0.49, 0.39);
          shape("ball", 0xfb4836, x, 5.34, 0.2, 0.11, 0.11, 0.06);
        }
      }
      if (red) {
        for (let j = 0; j < 10; j++)
          shape(
            "box",
            accent,
            0,
            3.65 - j * 0.088,
            0,
            1 - 0.096 * j,
            0.093,
            0.08,
          );
      } else {
        shape("box", white, 0, 0.015, 0, w - 0.55, 0.021, 0.48);
        shape("box", black, 0, 0.029, 0, w - 0.55, 0.012, 0.06);
      }
    }
    if (
      s % 1000 === 0 &&
      ((s >= 1000 && s < 15000) ||
        (s >= 29000 && s < 37000) ||
        (s >= 49000 && s < 64000))
    ) {
      const summit = s < 15000 ? 15000 : s < 37000 ? 37000 : 65000;
      const elevation = at(s);
      const key = climbBoard(geo, s, summit, elevation, at(s + 1000) - elevation);
      const x = edge + 0.18;
      shape("bar", 0xbdbfb9, x, 1.13, 0, 0.048, 2.38, 0.048);
      shape("box", black, x, 2.31, 0, 0.8, 1.06, 0.085);
      shape(key, white, x, 2.31, 0.05, 0.765, 1.02, 1);
    }
    const remaining = (s < 15000 ? 15000 : s < 37000 ? 37000 : 65000) - s;
    if (
      [5000, 3000, 1000, 500, 300, 200, 100].includes(remaining) &&
      s !== 64000
    ) {
      for (const side of [-1, 1]) {
        if (side === 1 && remaining >= 1000) continue;
        const x = side * (edge - 0.12);
        shape("bar", black, x, 1.23, 0, 0.05, 2.5, 0.05);
        shape("box", black, x, 2.55, 0, 1.05, 0.79, 0.1);
        shape("sign" + remaining, white, x, 2.55, 0.062, 1, 0.75, 1);
      }
    }
  }
  if (start === 0) {
    for (const [i, slot] of frontGrid.entries()) {
      place(slot.s + 0.93, slot.x);
      const ink = i === 0 ? 0xffca22 : 0xe7e3d6;
      shape("box", ink, 0, 0.012, 0, 0.83, 0.006, 0.075);
      for (const side of [-1, 1])
        shape("box", ink, 0.38 * side, 0.012, 0.21, 0.07, 0.006, 0.42);
    }
    place(10.8);
    shape("box", white, 0, 0.014, 0, 6.76, 0.006, 0.18);
  }
  for (const sign of bendSigns.get(start) ?? []) {
    base.position.set(sign.x, sign.y, sign.z);
    base.rotation.set(0, sign.yaw, 0);
    base.updateMatrix();
    chevrons(shape, sign.arrow);
  }
  if (start === 16000) resort(batch, base, asphalt, dryGrass ?? grass, soft);
  yield batch;
  plants.finish(batch, materials.meadow);
  yield batch;
  batch.renderOrder = -2;
  batch.finish();
  batch.updateVisibility = sectionVisibility(batch, start, materials, soft);
  return batch;
}
export async function create(mode = "auto", initial = 0, progress) {
  makeChalk();
  const canvas = document.createElement("canvas");
  const probe = document.createElement("canvas").getContext("webgl2");
  const debug = probe?.getExtension("WEBGL_debug_renderer_info");
  const software =
    debug &&
    /swiftshader|llvmpipe/i.test(
      probe.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );
  soft =
    mode === "performance" ||
    (mode !== "high" && (software || (navigator.deviceMemory || 8) <= 4));
  probe?.getExtension("WEBGL_lose_context")?.loseContext();
  canvas.dataset.quality = soft ? "Performance" : "High detail";
  const ctx = canvas.getContext("webgl2", {
    antialias: !soft,
    alpha: !soft,
    powerPreference: "high-performance",
  });
  if (!ctx) throw new Error("WebGL 2 required");
  const renderer = new T.WebGLRenderer({ canvas, context: ctx });
  renderer.setClearAlpha(1);
  document.body.prepend(renderer.domElement);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(58, 1, 0.09, 13400),
    bikes = new Batch("riders");
  // Bind once for the pose helpers that take drawing callbacks.
  bikes.shape = bikes.shape.bind(bikes);
  bikes.rod = bikes.rod.bind(bikes);
  bikes.ball = bikes.shape.bind(null, "ball");
  bikes.renderOrder = -4;
  scene.fog = new T.FogExp2(0xf0e6d7, fogDensity[0]);
  const baseMaps = Promise.all([
    texture("grass_path_2"),
    texture("rocky_terrain_02"),
    stageTexture("sky", soft),
  ]).then(([turf, stone, clouds]) => {
    grass.map = turf;
    rock.map = stone;
    return clouds;
  });
  const photos = photoStart(scene, soft, initial);
  const landscape = new T.Group();
  const viewVolume = new T.Frustum();
  landscape.renderOrder = 0;
  scene.add(landscape);
  const daylight = new T.HemisphereLight(0xc5deff, 0xffd5b0, 1.58);
  scene.add(daylight, bikes);
  const sun = new T.DirectionalLight(0xffe8c9, 3.74);
  sun.position.set(...sunVector);
  scene.add(sun);

  geo.ball = new T.SphereGeometry(1, soft ? 6 : 10, soft ? 3 : 7);
  geo.bar = new T.CylinderGeometry(1, 1, 1, soft ? 5 : 7, 1, soft);
  if (!soft) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, {
      left: -16,
      right: 16,
      top: 16,
      bottom: -16,
      near: 0.5,
      far: 75,
    });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.radius = 1.35;
    sun.shadow.normalBias = 0.021;
    sun.shadow.bias = -0.00028;
    scene.add(sun.target);
  }
  const shadeData = loadCanopy();
  const stages = [
    localTerrain(landscape, shadeData, viewVolume),
    granite(geo, materials, soft),
    mountains(landscape, baseMaps, viewVolume),
    assets(renderer, geo, asphalt, soft),
    photos.ready,
    shadeData,
  ];
  let ready = 0;
  progress?.(ready, stages.length);
  const [ground, , ridges, , , canopy] = await Promise.all(
    stages.map(async (task) => {
      const result = await task;
      progress?.(++ready, stages.length);
      return result;
    }),
  );
  materials.cutting = cliffMaterial(materials.stone.map, ridges.uniforms.cragMap);
  const cloudShade = { value: 0 };
  const clouds = await baseMaps;
  clouds.wrapS = T.RepeatWrapping;
  const sky = new T.Mesh(
    new T.SphereGeometry(11300, soft ? 32 : 64, soft ? 16 : 32),
    skyMaterial(clouds, !soft),
  );
  sky.renderOrder = 5;
  landscape.add(sky);
  shadeWindow = canopyWindow(
    canopy?.bits,
    renderer.capabilities.maxTextureSize,
  );
  if (soft) {
    for (const m of [
      materials.leaf0,
      materials.wall,
      materials.jersey,
      materials.number,
    ])
      m.map.anisotropy = 1;
    asphalt.map.anisotropy = software ? 1 : 2;
    dryRoad = ribbon(asphalt.map, true, false, shadeWindow.map, cloudShade);
    dryGrass = ribbon(grass.map, false, rock.map, null, cloudShade);
  }
  armKit(geo, materials, soft);
  sleeves(geo, soft);
  raceKit(geo, materials, soft, clouds, climate);
  gelPacket(geo, materials);
  bibPanel(geo, materials, soft, teams, atlas);
  packShoe(geo, materials, soft);
  const legs = legSurface(soft);
  const visibleRiders = [];
  const lightHits = new Uint8Array(176);
  // Refill only the slots considered this frame, before any consumers run.
  const centre = {};
  const poses = new Float64Array(4 * lightHits.length);
  bikes.closeArms = new Float32Array(2 * lightHits.length);
  const riderBounds = new T.Sphere(new V(), 1.9);
  let selectBike, selectDetail;
  const detailRange = soft ? 4.35 : 9;
  const projected = riderProjection();
  const projectionView = new T.Matrix4();
  const arms = armSurface(soft, 2 * (legs.rivals + 1));
  limbFinish(legs.mesh, climate);
  limbFinish(arms.mesh, climate);
  scene.add(legs.mesh, arms.mesh);
  bikes.spokes = spokeLayer(soft, 2);
  scene.add(bikes.spokes.mesh);
  buildBike(geo, materials, soft);
  frameFinish(materials, clouds, climate);
  equipment(geo, materials, soft);
  bunchKit(geo, materials, soft);
  if (!soft) kitDepth(geo);
  // Only the close jerseys get per-fragment sheen. The bunch keeps the
  // cheaper atlas shader it captured before the material was wrapped.
  for (const piece of [materials.jersey, materials.sleeve, materials.bibPanel])
    fabricFinish(piece, climate);
  for (const m of [materials.fans, materials.supporters, materials.railfans])
    if (m) m.userData.cheerDepth = crowdMaterial(m);
  materials.grove = materials.leaf0.clone();
  materials.grove.vertexColors = true;
  groveEdges(materials.grove);
  const trails = snowTracks();
  surfaces(asphalt, grass, rock, materials, clouds, true, trails);
  if (canopy?.bits) bikes.lighting = riderLight(shadeWindow.map, soft);
  bikes.prepareRiderMaterial(legs.mesh.material);
  bikes.prepareRiderMaterial(arms.mesh.material);
  const shadows = soft ? riderShadows(sunVector) : null;
  if (shadows) {
    shadows.receive(dryRoad);
    shadows.receive(asphalt);
  }
  const wet = reflections(soft);
  wet.receive(asphalt);
  if (!soft) {
    for (const m of [
      paint, asphalt, grass, rock, materials.grove, materials.leaf0, materials.crown0,
      materials.meadow, materials.stone, materials.wall, materials.paving,
      materials.slate,
    ]) if (m) sceneryMotion(m);
  }
  const finishFrame = lens(renderer, soft);
  let previousWeather = -1;
  const chunks = new Map(),
    budget = resolutionBudget(soft, software);
  function release(g) {
    for (const m of g.children) {
      if (m.isInstancedMesh) m.dispose();
      else m.geometry.dispose();
    }
  }
  bikes.roadSections = chunks;
  bikes.surface = surfaceContact(courseMetres);
  bikes.rearward = soft ? null : new V(0, 0, 1);
  bikes.spray = spray(scene);
  const falling = precipitation(scene, soft);
  const ahead = roadAhead(segment, release);
  const blades = closeGrass(soft);
  scene.add(blades.mesh);
  // One colour pass and one shadow pass across all four active sections.
  const rails = barrier(roadFrame, shoulder, roadEnd);
  scene.add(rails);
  let rail;
  if (materials.railfans) {
    const fans = railGroup(materials.railfans, roadFrame, shoulder);
    for (let s = -16; s < roadEnd; s += 8) {
      if (s >= 0 && !spectatorZone(s)) continue;
      const turn = angle(direction(s + 18) - direction(s - 10));
      for (const side of [-1, 1]) if (side * turn >= -0.38) fans.add(s, side);
    }
    rail = fans.finish();
    if (rail) {
      rail.castShadow = !soft;
      scene.add(rail);
    }
  }
  // The full-stage terrain test checks the 160-rock section budget.
  const stones = soft ? null : screeLayer(geo.scree, materials.scree, 4 * 160);
  if (stones) scene.add(stones);
  // Streamed terrain and road sections already use world coordinates.
  // Bikes move through instance buffers. Only the light and target, limb
  // origins, sky and opening panorama need per-frame object transforms.
  scene.updateMatrixWorld(true);
  scene.matrixWorldAutoUpdate = false;
  let currentSection = -1;
  const chasePoint = new V();
  // Resizing the drawing buffer clears the canvas. Keep the last frame
  // visible while paused and apply new dimensions on the next draw.
  let viewportWidth, viewportHeight, viewportScale;
  function resize() {
    if (
      viewportWidth === innerWidth &&
      viewportHeight === innerHeight &&
      viewportScale === devicePixelRatio
    )
      return;
    viewportWidth = innerWidth;
    viewportHeight = innerHeight;
    viewportScale = devicePixelRatio;
    cam.aspect = innerWidth / innerHeight;
    cam.updateProjectionMatrix();
    renderer.setDrawingBufferSize(
      innerWidth,
      innerHeight,
      budget.reset(innerWidth, innerHeight, devicePixelRatio),
    );
  }
  const nearbyTraffic = cameraTraffic(projected.gaps);
  const initialFov = cam.fov;
  let track, clearance, steering, followYaw, yaw, bank, close, pressure, wide, checkSide, fov;
  function resetRide() {
    bikes.surface.reset();
    bikes.features = riderFeatures(soft);
    selectBike = bikeSelection();
    selectDetail = detailSelection(legs.rivals, detailRange);
    track = trackingCamera();
    clearance = chaseClearance();
    steering = chaseSteering();
    followYaw = chaseHeading();
    yaw = null;
    bank = close = pressure = wide = checkTurn = steerLean = 0;
    checkSide = 1;
    fov = initialFov;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
  }
  resetRide();
  draw.resetRide = resetRide;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  draw.sampleSnow = trails.update;
  return draw;
  function draw(
    race, dt, adaptive = true, targetId = race.bridgeId,
    team = race.support(), riders = race.group,
  ) {
    resize();
    trails.update(race, riders);
    if (race.weather === 2) trails.flush(renderer);
    passing.value = race.p.s;
    animate.value = reduced.matches ? 0 : 1;
    courseWind.value = race.wind ?? 0;
    if (!reduced.matches) flagClock.value += Math.min(0.1, dt);
    const p = race.p,
      s = p.finishStation ?? p.s,
      n = Math.floor(s / 160);
    const rear = !!race.rear,
      sense = rear ? -1 : 1;
    if (Math.abs(checkTurn) < 0.01) checkSide = p.x < 0 ? -1 : 1;
    checkTurn +=
      ((rear ? checkSide : 0) - checkTurn) * (1 - Math.exp(-dt * 11));
    shadeWindow.update(n);
    bikes.lighting?.update(s, race.weather);
    const { x: roadX, z: roadZ } = pavementCentre(s, centre);
    const slope = roadSlope(s);
    ground(roadX, roadZ);
    // The regional survey and street panorama already cover the grid.
    // Start detailed imagery during the countdown, after the first frame.
    if (!(race.countdown > 2.4 && s < 20 && !race.weather && !rear)) {
      ridges.update(roadX, dt);
      ridges.valley.update(roadX, roadZ, dt);
    }
    const sectionChanged = currentSection !== n;
    if (sectionChanged) {
      currentSection = n;
      for (let [k, g] of chunks)
        if (k < n - 1 || k > n + 2) {
          scene.remove(g);
          chunks.delete(k);
          release(g);
        }
      for (let k = Math.max(n - 1, 0); k <= Math.min(n + 2, 406); k++)
        if (!chunks.has(k)) {
          let g = ahead.take(k);
          scene.add(g);
          chunks.set(k, g);
        }
      ahead.prepare(n + 3 <= 406 ? n + 3 : -1);
    }
    if (stones && sectionChanged) stones.setSections(chunks.values());
    rail?.updateCrowd(s);
    rails.updateRange(s);
    bikes.reset();
    bikes.spokes.reset(race.time);
    bikes.spray.reset(race);
    legs.reset();
    arms.reset();
    const halfView = Math.tan((cam.fov * PI) / 360) * cam.aspect;
    const forward = direction(s + 1.4),
      sin = Math.sin(forward),
      cos = Math.cos(forward);
    const px = roadX + p.x * cos,
      pz = roadZ - p.x * sin;
    const playerSlot = p.id * 4;
    sampleRoadPose(poses, playerSlot, s, p.x, roadX, roadZ);
    const direct = race.direct && race.followId === null &&
      race.bridgeId === null && race.lineTarget === null;
    if (direct) steerLean = 0;
    else {
      const glance = clamp(-(p.crossSpeed || 0) * 0.062, -0.1, 0.1);
      steerLean += (glance - steerLean) * (1 - Math.exp(-dt * 8));
    }
    const smooth = yaw === null ? 1 : 1 - Math.exp(-dt * 5);
    close += ((race.camera === "shoulder" ? 1 : 0) - close) * smooth;
    wide += ((race.camera === "pack" ? 1 : 0) - wide) * smooth;
    // Lower the lens as the bike gathers speed. Widen the view in tandem
    // so the rear tyre stays in frame and the road sweeps past at the edges.
    const portrait = cam.aspect < 1;
    const chase = (race.camera === "track" || rear || reduced.matches)
      ? 0 : 1 - close - wide;
    const traffic = nearbyTraffic(race, riders, chase >= 0.001, close > 0.01);
    // Follow the bike's heading into the corner, with limited lateral swing.
    const turn = steering(p, s, direct, dt, traffic.origin);
    const wanted = poses[playerSlot + 3] + turn.offset;
    const lean = turn.lean;
    // Stronger near-road parallax at normal climbing and bunch speeds.
    const speed = clamp(p.v / (10 + p.v) * 1.4, 0, 1);
    bank +=
      (clamp(lean * 0.04, -0.02, 0.02) - bank) *
      (1 - Math.exp(-dt * 6));
    const rush = chase * clamp(p.v / 7, 0, 1);
    fov +=
      ((portrait ? 70 : 54) + speed * (portrait ? 7 : 12) +
        wide * 4 + rush * (portrait ? 6 : 10) - fov) *
      (1 - Math.exp(-dt * 4));
    if (Math.abs(cam.fov - fov) > 0.04) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    yaw = followYaw(wanted, dt);
    const yawSin = Math.sin(yaw), yawCos = Math.cos(yaw);
    alignRoadPose(base, poses, playerSlot, s, 0, slope);
    const back =
      (portrait ? 3.86 : 3.27) - close * (portrait ? 0.89 : 0.82) + wide * 1.25 -
      speed * (1 - close - wide) * (portrait ? 0.3 : 0.52) -
      rush * (portrait ? 0.38 : 0.49);
    const blocked = traffic.pressure;
    pressure +=
      (blocked - pressure) * (1 - Math.exp(-dt * (blocked > pressure ? 9 : 3)));
    // Keep the rider in view near the outside rail and during a close pass.
    const desired =
      close *
      (1 - 0.78 * pressure) *
      Math.min(portrait ? 0.61 : 1.28, Math.max(0, shoulder(s) - p.x - 0.55));
    const offset = rear || race.camera === "track" ? desired :
      cameraOffset(chunks, s, base.position, yawSin, yawCos, back, desired);
    const look = Math.atan2(offset, back) * (offset < 0 || desired === 0 ? 1 : portrait ? 0.8 : 0.55);
    const height = 1.93 - close * (0.49 - 0.24 * pressure) + wide * 0.86 -
      rush * (portrait ? 0.29 : 0.42) -
      (0.32 - 0.09 * close + 0.22 * (1 - close - wide)) * speed;
    const lift = clearance(traffic.lift, dt, chase) * (2.54 - height);
    // Aim slightly farther up the road when raised, keeping the rear
    // tyre in frame without moving the camera to either side of the rider.
    const pitch = lift ? Math.atan2(lift, back + 0.6) : 0;
    cam.position
      .copy(base.position)
      .add(
        tmp.set(
          yawSin * back + yawCos * offset,
          height + lift - slope * back +
            0.004 * (p.frameLoad ?? p.drive ?? 1) * Math.sin(p.phase * 2),
          yawCos * back - yawSin * offset,
        ),
      );
    cam.rotation.set(
      Math.atan(slope) - pitch -
        (cam.aspect < 1 ? 0.284 : 0.156) +
        0.069 * speed + rush * (portrait ? 0.024 : 0.045) -
        wide * 0.089 -
        close * (portrait ? -0.023 : 0.031) -
        close * pressure * 0.065,
      yaw + look + chaseAim(lean, p.bank + (p.windLean || 0), back),
      bank,
      "YXZ",
    );
    const trackSide = track(cam, race, dt, traffic);
    if (rear) {
      // Cut directly to a leading camera. Keep tracking the forward
      // rig above so releasing the button restores the current line.
      const front = portrait ? 4.25 : 3.18;
      const lateral = cameraOffset(chunks, s, base.position, yawSin, yawCos,
        -front, -checkSide * (portrait ? 0.81 : 1.43));
      cam.position
        .copy(base.position)
        .add(
          tmp.set(
            -yawSin * front + yawCos * lateral,
            1.69 + slope * front,
            -yawCos * front - yawSin * lateral,
          ),
        );
      cam.rotation.set(
        -Math.atan(slope) - (portrait ? 0.187 : 0.132),
        yaw + PI - Math.atan2(lateral, front) * 0.62,
        -bank,
        "YXZ",
      );
    }
    if (!soft) {
      sun.target.position.copy(base.position);
      sun.position.copy(base.position).add(tmp.set(...sunVector));
    }
    cam.updateMatrixWorld();
    viewVolume.setFromProjectionMatrix(
      projectionView.multiplyMatrices(
        cam.projectionMatrix,
        cam.matrixWorldInverse,
      ),
    );
    blades.update(chunks, s, rear, viewVolume);
    let lightVolume = null;
    if (!soft) {
      sun.updateMatrixWorld();
      sun.target.updateMatrixWorld();
      sun.shadow.updateMatrices(sun);
      lightVolume = sun.shadow.getFrustum();
    }
    const weather = race.weather || 0;
    const backdrop = photos(weather ? 901 : s, cam, rear || !!trackSide);
    for (const g of chunks.values()) {
      g.updateVisibility(s, rear, backdrop, viewVolume, lightVolume);
      if (soft && (sectionChanged || weather !== previousWeather)) {
        g.road.material = weather ? asphalt : dryRoad;
        if (g.apron) g.apron.material = g.road.material;
      }
    }
    if (stones?.visible) stones.selectRocks(viewVolume, lightVolume);
    const exchange = handoff(race, team);
    // A rolling start or legacy checkpoint can arrive in bib order.
    // Reserve the nearest helper's model before the crowd uses the leg pool.
    let marked = null;
    visibleRiders.length = 0;
    bikes.closeArms.fill(0);
    if (exchange) {
      const helper = exchange.helper;
      pavementCentre(helper.s, centre);
      sampleRoadPose(poses, helper.id * 4, helper.s, helper.x, centre.x, centre.z);
      visibleRiders.push(helper);
      traffic.measure(helper);
      projected.bike[helper.id] = 0;
      lightHits[helper.id] = 1;
    }
    for (let i = riders.length - 1; i >= 0; i--) {
      const index = rear ? riders.length - 1 - i : i;
      const rider = riders[index];
      let r = rider;
      if (r === exchange?.helper) continue;
      if (r.finish && r !== p) {
        if (rear || s < 64830) continue;
        r = coastFinisher(r, p.finish || race.time);
        if (!r) continue;
      }
      const gap = sense * (r.s - s);
      // Keep distant section ranges in stations. Only nearby wheels
      // need physical gaps for clipping, close passes and model detail.
      if (gap < (trackSide ? -10 : -2 * chaseRearLimit) || gap >= (rear ? 155 : 170)) continue;
      const nearGap = r === p ? 0 : sense * traffic.measure(r, rider.finish ? -1 : index);
      if (r !== p) closePass(bikes.closeArms, p, r, Math.abs(nearGap));
      if (
        (trackSide || nearGap >= (rear ? -0.25 : -chaseRearLimit)) &&
        r.s >= (rear ? -29 : 0) &&
        riderInRange(visibleRiders, r, p, sense)
      ) {
        const slot = r.id * 4;
        if (r.s > 65000) {
          finishRoad(base, r.s - 65000, r.x);
          base.position.toArray(poses, slot);
          poses[slot + 3] = base.rotation.y;
        } else if (r !== p) {
          const { x: rx, z: rz } = pavementCentre(r.s, centre);
          if (!trackSide || gap > 12) {
            const dx = rx + r.x * cos - px,
              dz = rz - r.x * sin - pz;
            const depth = 4 - sense * (dx * sin + dz * cos);
            if (
              depth < -1 ||
              Math.abs(dx * cos - dz * sin) > 2 + depth * (halfView + 0.16)
            )
              continue;
          }
          sampleRoadPose(poses, slot, r.s, r.x, rx, rz);
        }
        riderBounds.center.fromArray(poses, slot);
        riderBounds.center.y += 0.8;
        lightHits[r.id] = lightVolume?.intersectsSphere(riderBounds) ? 1 : 0;
        if (
          (gap > 16 || (trackSide && gap < -chaseRearLimit)) &&
          !lightHits[r.id] &&
          !viewVolume.intersectsSphere(riderBounds)
        )
          continue;
        if (r !== p && nearGap < detailRange + 0.65)
          projected.project(
            r.id,
            riderBounds.center,
            projectionView,
            cam.projectionMatrix,
          );
        insertRider(visibleRiders, r, p, sense, exchange?.helper);
      }
    }
    const cameraSide = rear ? -checkSide : trackSide || (race.camera === "shoulder" ? 1 : 0);
    const selected = selectDetail(
      visibleRiders,
      p,
      exchange?.helper,
      cameraSide,
      cam.aspect,
      sense,
      projected,
    );
    bikes.closeBike = selectBike(
      visibleRiders,
      p,
      sense,
      cameraSide,
      selected,
      projected,
    );
    bikes.mirror = race.weather === 1 ? wet.batch : null;
    bikes.mirror?.reset(cam);
    if (shadows) shadows.batch.reset(px, poses[playerSlot + 1], pz);
    bikes.impact = 0;
    for (const r of visibleRiders) {
      if (r.id === targetId && r !== exchange?.helper) marked = r;
      bikes.inSun = lightHits[r.id];
      const cast = shadows && Math.abs(traffic.gaps[r.id]) < 16 ? shadows.batch : null;
      rider(bikes, r, race, legs, arms, exchange, selected[r.id], cast, turn, poses, direct, traffic);
    }
    draw.impact = bikes.impact;
    if (shadows) shadows.render(renderer);
    if (bikes.mirror) wet.render(renderer, cam);
    bikes.finish();
    bikes.spokes.finish();
    legs.finish();
    arms.finish();
    if (weather !== previousWeather) {
      previousWeather = climate.value = weather;
      sun.color.set(weather ? 0xe8f5ff : 0xffe8c9);
      sun.intensity = [3.74, 1.48, 1.96][weather];
      scene.fog.density = fogDensity[weather];
      scene.fog.color.set(weather ? mistColor : 0xf0e6d7);
      asphalt.specular.set(weather ? 0x989da0 : 0x34302e);
      asphalt.shininess = weather ? 52 : 11;
    }
    const cover = weather ? 0 : cloudCover(
      ridges.uniforms.cloudMap.value, roadX, poses[playerSlot + 1], roadZ, flagClock.value,
    );
    cloudShade.value = cover;
    if (!weather) sun.intensity = 3.74 * (1 - 0.59 * cover);
    daylight.intensity = 1.58 + 0.24 * cover;
    bikes.spray.finish();
    // The blended panoramas need the landscape as their underlay.
    landscape.renderOrder = !rear && !weather && s < 900 ? -7 : 0;
    sky.position.copy(cam.position);
    sky.updateMatrixWorld();
    legs.mesh.updateMatrixWorld();
    arms.mesh.updateMatrixWorld();
    const next = adaptive && budget.sample(dt);
    if (next) renderer.setDrawingBufferSize(innerWidth, innerHeight, next);
    falling(race, cam, renderer.domElement.height, poses[playerSlot + 1], reduced.matches);
    renderer.render(scene, cam);
    finishFrame(speed, projectionView, bikes.rearward);
    // Use the final banked camera so the pursuit marker follows the same
    // rider through camera changes and adaptive render resolution.
    if (marked) {
      alignRoadPose(base, poses, marked.id * 4, marked.s);
      chasePoint.copy(base.position);
      chasePoint.y += 1.86;
      chasePoint.project(cam);
      if (
        Math.abs(chasePoint.z) < 1 &&
        Math.abs(chasePoint.x) < 0.93 &&
        Math.abs(chasePoint.y) < 0.85
      )
        return chasePoint;
    }
  }
}
