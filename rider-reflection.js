import * as T from "three";
import { bikeSegments } from "./rider-shadow.js";

const stride = 10,
  capacity = 65 * 54;
const flip = new T.Vector3(1, -1, 1);
const dark = new T.Color(0x19202a);
export function mirrorBatch() {
  const data = new T.InstancedInterleavedBuffer(
    new Float32Array(capacity * stride),
    stride,
  );
  data.setUsage(T.DynamicDrawUsage);
  const view = new T.Matrix4(),
    local = new T.Matrix4(),
    mirror = new T.Matrix4();
  const tint = new T.Color(),
    skin = new T.Color();
  let count = 0,
    roll = 0,
    shadow = null,
    fade = 1;
  function reset(camera) {
    count = 0;
    view.copy(camera.matrixWorldInverse);
  }
  function select(angle, kit, complexion, distance, cast) {
    roll = angle;
    fade = 1 - T.MathUtils.smoothstep(distance, 9, 15);
    tint.set(kit);
    skin.set(complexion);
    shadow = cast;
  }
  function segment(x, y, z, u, v, w, r, jersey) {
    const m = local.elements,
      a = data.array;
    const az = m[2] * x + m[6] * y + m[10] * z + m[14],
      bz = m[2] * u + m[6] * v + m[10] * w + m[14];
    if (az > -0.25 || bz > -0.25 || count >= capacity) return;
    let i = count++ * stride;
    a[i++] = m[0] * x + m[4] * y + m[8] * z + m[12];
    a[i++] = m[1] * x + m[5] * y + m[9] * z + m[13];
    a[i++] = az;
    a[i++] = m[0] * u + m[4] * v + m[8] * w + m[12];
    a[i++] = m[1] * u + m[5] * v + m[9] * w + m[13];
    a[i++] = bz;
    const color = jersey === true ? tint : jersey === skin ? skin : dark;
    a[i++] = r * fade;
    a[i++] = color.r;
    a[i++] = color.g;
    a[i] = color.b;
  }
  function bike(matrix, steer, body) {
    shadow?.bike(matrix, steer, body);
    // Undo roll, invert the road normal, then reapply the mirrored lean.
    // Multiply in double precision before uploading camera-relative positions.
    mirror.makeRotationZ(-2 * roll).scale(flip);
    local.multiplyMatrices(view, matrix).multiply(mirror);
    bikeSegments(segment, steer, body);
  }
  function limb(a, b, r, exposed = false) {
    shadow?.limb(a, b, r);
    segment(a.x, a.y, a.z, b.x, b.y, b.z, r, exposed ? skin : false);
  }
  return {
    reset,
    select,
    bike,
    limb,
    data,
    get count() {
      return count;
    },
  };
}

export function reflections(soft) {
  const batch = mirrorBatch();
  const scene = new T.Scene();
  const target = new T.WebGLRenderTarget(soft ? 320 : 512, soft ? 192 : 320);
  const geometry = new T.InstancedBufferGeometry();
  geometry.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  for (const [key, n, offset] of [
    ["startPoint", 3, 0],
    ["endPoint", 3, 3],
    ["radius", 1, 6],
    ["albedo", 3, 7],
  ])
    geometry.setAttribute(
      key,
      new T.InterleavedBufferAttribute(batch.data, n, offset),
    );
  const material = new T.ShaderMaterial({
    vertexShader: `
   attribute vec3 startPoint,endPoint,albedo;
   attribute float radius;
   varying vec3 tone;
   varying vec2 local;
   varying float halfLen;
   void main(){
    vec2 a=startPoint.xy/-startPoint.z,b=endPoint.xy/-endPoint.z;
    float len=length(b-a);
    vec2 t=len>.00001?(b-a)/len:vec2(1.,0.);
    float z=mix(startPoint.z,endPoint.z,position.x*.5+.5);
    float width=radius/-z;
    vec2 p=position.xy*vec2(len*.5+width,width);
    halfLen=len*.5/max(width,.000001);
    local=p/max(width,.000001);
    vec2 xy=(a+b)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
    gl_Position=projectionMatrix*vec4(xy*-z,z,1.);
    tone=albedo;
   }`,
    fragmentShader: `
   varying vec3 tone;
   varying vec2 local;
   varying float halfLen;
   void main(){
    vec2 d=vec2(max(abs(local.x)-halfLen,0.),local.y);
    if(dot(d,d)>1.)discard;
    gl_FragColor=vec4(tone*(.38-.13*dot(d,d)),1.);
   }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  function render(renderer, cam) {
    if (cam.aspect < 1 !== target.width < target.height)
      target.setSize(target.height, target.width);
    geometry.instanceCount = batch.count;
    batch.data.clearUpdateRanges();
    if (batch.count) batch.data.addUpdateRange(0, batch.count * stride);
    batch.data.needsUpdate = true;
    const last = renderer.getRenderTarget(),
      alpha = renderer.getClearAlpha();
    renderer.setRenderTarget(target);
    renderer.setClearAlpha(0);
    renderer.render(scene, cam);
    renderer.setRenderTarget(last);
    renderer.setClearAlpha(alpha);
  }
  function receive(road) {
    const previous = road.onBeforeCompile;
    road.onBeforeCompile = function (shader, renderer) {
      previous.call(this, shader, renderer);
      shader.uniforms.wetRiders = { value: target.texture };
      shader.vertexShader =
        "varying vec4 reflectionClip;\n" +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          "#include <project_vertex>\nreflectionClip=gl_Position;",
        );
      shader.fragmentShader =
        "uniform sampler2D wetRiders; varying vec4 reflectionClip;\n" +
        shader.fragmentShader;
    };
  }
  return { batch, render, receive };
}
