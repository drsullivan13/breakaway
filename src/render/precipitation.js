import * as T from "three";
import { windSpeed } from "../stage/road-profiles.js";

// Repeating 20 m cube in world space. Fade before a particle wraps on
// any axis. The camera can turn or look back through the same shower.
const span = 20;
const vertexShader = `
  attribute vec4 seed;
  uniform vec3 offset, velocity;
  uniform float focal, snow, flutter;
  varying vec2 local;
  varying float opacity;
  void main(){
    vec3 cell=seed.xyz+offset;
    if(snow>.5){
      float phase=flutter+seed.w*6.2831853;
      cell.xz+=.012*vec2(sin(phase),cos(phase+seed.x*6.28));
    }
    vec3 point=(fract(cell)-.5)*${span}.;
    vec3 eye=mat3(viewMatrix)*point;
    float depth=-eye.z;
    float r2=dot(point,point);
    if(depth<.65 || r2>=100.){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    // Perspective motion on the sensor includes the oncoming rush as
    // the camera overtakes a flake. Limit streak length near the lens.
    vec2 flow=velocity.xy+eye.xy*(velocity.z/depth);
    float speed=length(flow);
    vec2 axis=speed>.001 ? flow/speed : vec2(0.,1.);
    float metres=depth/focal;
    float radius=mix(.0035,.010,snow)*(.62+.76*seed.w);
    float width=max(.9*metres,radius);
    float trail=min(speed*mix(.007,.0014,snow),metres*13.);
    vec2 size=vec2(width,width+trail);
    local=position.xy;
    eye.xy+=mat2(axis.y,-axis.x,axis.x,axis.y)*(local*size);
    gl_Position=projectionMatrix*vec4(eye,1.);
    float fade=smoothstep(.65,1.8,depth)*(1.-smoothstep(40.,100.,r2));
    opacity=fade*mix(.43,.88,snow)*min(1.,radius/width)*(.65+.35*seed.w);
  }
`;
const fragmentShader = `
  varying vec2 local;
  varying float opacity;
  void main(){
    float mask=1.-smoothstep(.04,1.,dot(local,local));
    gl_FragColor=vec4(.91,.96,1.,opacity*mask);
  }
`;

function shower(soft) {
  const geo = new T.InstancedBufferGeometry();
  geo.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  );
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.instanceCount = soft ? 3072 : 6144;
  // Eight static bytes per particle. No particle simulation on the CPU.
  let state = 127;
  const seeds = new Uint16Array(geo.instanceCount * 4);
  for (let i = 0; i < seeds.length; i++) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    seeds[i] = state >>> 16;
  }
  geo.setAttribute("seed", new T.InstancedBufferAttribute(seeds, 4, true));
  const material = new T.ShaderMaterial({
    uniforms: {
      offset: { value: new T.Vector3() },
      velocity: { value: new T.Vector3() },
      snow: { value: 0 },
      focal: { value: 0 },
      flutter: { value: 0 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new T.Mesh(geo, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  return mesh;
}

export function precipitation(scene, soft) {
  let mesh,
    last,
    drift = 0;
  const previous = new T.Vector3(),
    motion = new T.Vector3();
  const rotation = new T.Matrix3();
  return function update(race, camera, height, altitude, reduced) {
    if (!race.weather || reduced) {
      if (mesh) mesh.visible = false;
      last = undefined;
      return;
    }
    if (!mesh) {
      mesh = shower(soft);
      scene.add(mesh);
    }
    mesh.visible = true;
    const u = mesh.material.uniforms;
    const time = race.time,
      dt = time - last;
    const snow = race.weather === 2;
    const fall = snow ? 1.35 : 7.8;
    const wind = (race.wind || 0) * windSpeed(altitude);
    const eye = camera.position;
    const velocity = u.velocity.value;
    // Ignore camera cuts. Use race seconds so pauses freeze the field.
    if (dt > 0 && dt <= 1) {
      drift = (drift + wind * dt) % span;
      motion.subVectors(previous, eye).multiplyScalar(1 / dt);
      if (motion.lengthSq() > 45 * 45) motion.set(0, 0, 0);
    } else if (dt !== 0 || !previous.equals(eye)) motion.set(0, 0, 0);
    previous.copy(eye);
    last = time;
    velocity.copy(motion);
    velocity.x += wind;
    velocity.y -= fall;
    velocity.applyMatrix3(rotation.setFromMatrix4(camera.matrixWorldInverse));
    // Reduce in double precision before uploading the camera-relative phase.
    u.offset.value
      .set((drift - eye.x) % span, (-time * fall - eye.y) % span, -eye.z % span)
      .multiplyScalar(1 / span);
    u.snow.value = +snow;
    u.flutter.value = (time * 2.4) % (2 * Math.PI);
    u.focal.value = height * 0.5 * camera.projectionMatrix.elements[5];
  };
}
